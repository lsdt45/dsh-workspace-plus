/** Host-half calls made from the browser: the plugin-owned delete route, git branch lookup, directory open, clipboard. */

/** The host delete route's success envelope. */
export interface DeleteSessionResult {
  ok: true
  removed: true
  detached: boolean
  warnings: string[]
  [key: string]: unknown
}

/** The host route's error envelope (the client lifts `detail`/`phase` into messages). */
interface HostErrorEnvelope {
  error?: string
  detail?: string
  phase?: string | null
  [key: string]: unknown
}

export const messageOf = (reason: unknown): string => (reason instanceof Error ? reason.message : String(reason))

    // DSH exposes archive, but no permanent-delete RPC: this plugin's own host
    // half owns the delete route (stop the agent, detach the live session, then
    // remove only a verified session directory). No third-party plugin needed.
export const SESSION_DELETE_ROUTE = '/dsh-workspace-plus/delete-session'

export const checkSessionDelete = async (): Promise<boolean> => {
  const response = await fetch(SESSION_DELETE_ROUTE, { method: 'GET' })
  if (response.status !== 405) return false
  const result = await response.json() as HostErrorEnvelope
  return result.error === 'method-not-allowed'
}

export const deleteSessionRecord = async (sessionId: string): Promise<DeleteSessionResult> => {
  const response = await fetch(SESSION_DELETE_ROUTE, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  })
  // The host reports the failing step (phase) and the reason (detail);
  // surface those instead of a bare status code.
  const result = await response.json().catch(() => null) as (HostErrorEnvelope & Partial<DeleteSessionResult>) | null
  if (!response.ok) {
    throw new Error((result && (result.detail || result.error)) || ('HTTP ' + response.status))
  }
  if (!result || result.ok !== true || result.removed !== true) {
    throw new Error((result && (result.detail || result.error)) || 'not-confirmed')
  }
  return result as DeleteSessionResult
}

export const writeClipboardText = async (
  text: string,
  writeClipboard?: ((value: string) => unknown) | null,
): Promise<unknown> => {
  // ui.writeClipboard is injected (the host primitives are entry-owned), so a
  // profile without it still falls back to the browser clipboard API.
  if (typeof writeClipboard === 'function') return writeClipboard(text)
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    await navigator.clipboard.writeText(text)
    return true
  }
  return false
}

/* ------------------------------- git branch ------------------------------ */

/** Exact route the host half serves per-directory git branch names on. */
export const GIT_BRANCH_ROUTE = '/dsh-workspace-plus/git-branch'

/**
 * The route is not mounted at all — an older host half, or one whose own
 * webServer injection failed. Kept distinct from a failed lookup because the
 * branch cache must stop asking: a route that is absent cannot appear later in
 * the same page session.
 */
export class GitBranchRouteUnavailable extends Error {
  constructor(detail: string) {
    super(detail)
    this.name = 'GitBranchRouteUnavailable'
  }
}

/**
 * Fetch the current git branch of each directory (absolute paths).
 *
 * The host answers `{ ok: true, branches: { [path]: branch } }`; a directory
 * that is not inside a git work tree simply has no entry. 404/405 and a
 * non-JSON body mean the route is absent (a stale host half, a proxy, another
 * dev server), so those raise {@link GitBranchRouteUnavailable} and the cache
 * stops asking.
 */
export const requestGitBranches = async (paths: string[]): Promise<Record<string, string>> => {
  let response: Response
  try {
    response = await fetch(GIT_BRANCH_ROUTE, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ paths }),
    })
  } catch (reason) {
    // A transport error says nothing about the route existing: the cache
    // retries after its cooldown.
    throw new Error('git-branch request failed: ' + messageOf(reason))
  }
  if (response.status === 404 || response.status === 405) {
    throw new GitBranchRouteUnavailable('git-branch route missing (HTTP ' + response.status + ')')
  }
  const payload = await response.json().catch(() => null) as { ok?: boolean; branches?: unknown } | null
  // A mounted exact route always answers JSON; an HTML error page or a body
  // that is not our envelope is some other server answering for this path.
  if (!payload || typeof payload !== 'object') {
    throw new GitBranchRouteUnavailable('git-branch route answered non-JSON (HTTP ' + response.status + ')')
  }
  if (!response.ok || payload.ok !== true) {
    throw new Error('git-branch request failed (HTTP ' + response.status + ')')
  }
  const branches = payload.branches
  return branches && typeof branches === 'object' ? branches as Record<string, string> : {}
}

/** Platform file-manager app ids exposed by DSH 0.4+ `dsh-host-open-in-app`. */
const FILE_MANAGER_APP_IDS = ['finder', 'explorer', 'filemanager'] as const

const openLegacyWorkspacePath = async (path: string): Promise<void> => {
  const response = await fetch('/api/session/openWorkspacePath', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ type: 'client-request', rpcId: crypto.randomUUID(), method: 'session/openWorkspacePath', payload: { args: { request: { path } } } }),
  })
  if (!response.ok) throw new Error('Open directory failed (HTTP ' + response.status + ')')
  const envelope = await response.json() as { result?: { ok?: boolean; value?: { opened?: boolean }; error?: { message?: string } | string } }
  const result = envelope.result
  if (!result || result.ok !== true || !result.value || result.value.opened !== true) {
    throw new Error(result && result.error ? ((typeof result.error === 'object' ? result.error.message : result.error) || messageOf(result.error)) : 'Open directory was not confirmed')
  }
}

export const openSessionDirectory = async (path: string): Promise<void> => {
  // DSH 0.4+ removed /api/session/openWorkspacePath in favor of dsh-host-open-in-app.
  // Probe installed apps first and fall back to the legacy RPC on older hosts (0.2–0.3).
  const appsResponse = await fetch('/open-in-app/apps', { method: 'GET' })
  if (appsResponse.status === 404 || appsResponse.status === 405) {
    return openLegacyWorkspacePath(path)
  }
  const appsPayload = await appsResponse.json().catch(() => null) as { apps?: unknown } | null
  if (!appsPayload || !Array.isArray(appsPayload.apps)) {
    // Non-JSON response (e.g. SPA fallback on an older host without the route).
    return openLegacyWorkspacePath(path)
  }
  if (!appsResponse.ok) {
    throw new Error('Open directory failed (HTTP ' + appsResponse.status + ')')
  }
  const available = new Set(appsPayload.apps.filter((id): id is string => typeof id === 'string'))
  const fileManager = FILE_MANAGER_APP_IDS.find((id) => available.has(id))
  if (!fileManager) {
    throw new Error('No system file manager available')
  }
  const openResponse = await fetch('/open-in-app/open', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ app: fileManager, path }),
  })
  const openPayload = await openResponse.json().catch(() => null) as { ok?: boolean; message?: string; code?: string } | null
  if (!openResponse.ok || openPayload?.ok !== true) {
    throw new Error((openPayload && (openPayload.message || openPayload.code)) || ('Open directory failed (HTTP ' + openResponse.status + ')'))
  }
}

/* ---------------------------- title sources ---------------------------- */

/** Exact route the host half serves the folded title source on. */
export const TITLE_SOURCES_ROUTE = '/dsh-workspace-plus/title-sources'

/**
 * Ask which titles the user renamed explicitly. Only Sessions whose title
 * contains "/" are ever asked about, so the common case costs no request.
 *
 * @param sessionIds - Sessions whose title source is unknown (the host route
 *   answers at most 200 per call, so callers chunk).
 * @returns a map of session id to 'user' / 'auto' for the ids the host
 *   answered, or null when the route is not mounted (an older host half).
 *   A mounted route may legitimately answer nothing, so the two cases must not
 *   be conflated: only null degrades the caller to the shipped behaviour.
 */
export const requestTitleSources = async (sessionIds: string[]): Promise<Record<string, string> | null> => {
  const response = await fetch(TITLE_SOURCES_ROUTE, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ sessionIds }),
  })
  // 404/405 = the host half predates this route. Not an error worth reporting.
  if (response.status === 404 || response.status === 405) return null
  if (!response.ok) throw new Error('title-source request failed (HTTP ' + response.status + ')')
  const payload = await response.json().catch(() => null) as { ok?: boolean; sources?: Record<string, string> } | null
  if (!payload || payload.ok !== true || !payload.sources || typeof payload.sources !== 'object') {
    throw new Error('title-source request answered an unexpected body')
  }
  return payload.sources
}
