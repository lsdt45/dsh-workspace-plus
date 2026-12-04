/**
 * Pure projections behind the search overlay: candidate rows, local
 * title/workspace matches, and the merge with the Host's full-text content page.
 *
 * No React and no platform handles (tests/architecture.test.ts enforces it): the
 * overlay component feeds snapshots in and renders what these functions return.
 */

import type { SessionListLike } from './view.ts'

/** One content hit as the Host search page returns it. */
export interface SearchContentItem {
  /** Session the matching event belongs to. */
  sessionId: string
  /** Plain-text excerpt around the strongest match, when the backend supplies it. */
  snippet?: string
  /** Event sequence of the matching message, when the backend reports one. */
  seq?: number
  /** Event timestamp of the matching message. */
  time?: number
  /** Which side of the conversation matched. */
  role?: 'user' | 'assistant'
}

/** One row the overlay renders. */
export interface SearchResultRow {
  id: string
  title: string
  workspace: string
  updatedAt: number
  /** Host content excerpt; only rows that matched history text carry one. */
  snippet?: string
}

/** One session eligible for search (already filtered by blank/archive rules). */
export interface SearchCandidate {
  id: string
  title: string
  workspace: string
  updatedAt: number
}

/** Whitespace-trimmed query; every matcher below treats '' as "no query". */
export const normalizeQuery = (text: unknown): string => String(text ?? '').trim()

/** Build candidates from the session snapshot, in the caller's visibility order. */
export function searchCandidates(list: SessionListLike | null | undefined, workspaceLabelOf: (id: string) => string): SearchCandidate[] {
  const ids: string[] = Array.isArray(list && list.ids) ? (list!.ids as string[]) : Object.keys((list && list.byId) || {})
  const byId: Record<string, any> = (list && list.byId) || {}
  const out: SearchCandidate[] = []
  for (const id of ids) {
    const summary = byId[id]
    if (!summary || summary.blank === true) continue
    out.push({
      id: String(id),
      title: String(summary.displayTitle || summary.title || '') || String(id),
      workspace: workspaceLabelOf(String(id)),
      updatedAt: Number(summary.updatedAt) || 0,
    })
  }
  return out
}

/** Title and workspace-label substring matches, newest first ('' query matches none). */
export function localSearch(candidates: ReadonlyArray<SearchCandidate>, query: string): SearchCandidate[] {
  const needle = normalizeQuery(query).toLowerCase()
  if (needle === '') return []
  return candidates
    .filter(candidate => candidate.title.toLowerCase().includes(needle) || candidate.workspace.toLowerCase().includes(needle))
    .slice()
    .sort((a, b) => b.updatedAt - a.updatedAt)
}

/** Newest-first candidates, for the overlay's initial (empty-query) list. */
export function recentSearchRows(candidates: ReadonlyArray<SearchCandidate>, limit: number): SearchCandidate[] {
  const max = Math.max(0, Math.trunc(limit))
  return candidates.slice().sort((a, b) => b.updatedAt - a.updatedAt).slice(0, max)
}

/**
 * Merge local matches (leading, newest first) with the Host's ranked content
 * page (backend order, deduplicated by session). A session present in both keeps
 * its local position and receives the content snippet in place.
 */
export function mergeSearchResults(
  local: ReadonlyArray<SearchCandidate>,
  content: ReadonlyArray<SearchContentItem> | null | undefined,
  byId: (id: string) => SearchCandidate | undefined,
  limit: number,
): { items: SearchResultRow[]; hasMore: boolean } {
  const max = Math.max(0, Math.trunc(limit))
  const items: SearchResultRow[] = []
  const indexOf = new Map<string, number>()
  const include = (row: SearchCandidate, snippet?: string): void => {
    const existing = indexOf.get(row.id)
    if (existing !== undefined) {
      if (snippet && items[existing].snippet === undefined) items[existing].snippet = snippet
      return
    }
    indexOf.set(row.id, items.length)
    items.push(snippet === undefined ? { ...row } : { ...row, snippet })
  }
  for (const row of local) include(row)
  for (const hit of content || []) {
    if (!hit || typeof hit.sessionId !== 'string') continue
    const row = byId(hit.sessionId)
    if (row) include(row, typeof hit.snippet === 'string' && hit.snippet !== '' ? hit.snippet : undefined)
  }
  const hasMore = items.length > max
  return { items: items.slice(0, max), hasMore }
}


/* ------------------- per-message hits: grouping for the panel --------------- */

/** FTS5 snippet delimiters: \u0001 opens a marked run, \u0002 closes it. */
const MARK_OPEN = '\u0001'
const MARK_CLOSE = '\u0002'

/** One run of snippet text, marked when it matched the query. */
export interface SearchSnippetPart {
  text: string
  mark?: boolean
}

/** Split a marked FTS5 snippet into plain / highlighted runs. */
export function snippetParts(snippet: string): SearchSnippetPart[] {
  const parts: SearchSnippetPart[] = []
  let rest = String(snippet ?? '')
  while (rest !== '') {
    const open = rest.indexOf(MARK_OPEN)
    if (open < 0) { if (rest !== '') parts.push({ text: rest }); break }
    if (open > 0) parts.push({ text: rest.slice(0, open) })
    const close = rest.indexOf(MARK_CLOSE, open + 1)
    const text = close < 0 ? rest.slice(open + 1) : rest.slice(open + 1, close)
    if (text !== '') parts.push({ text, mark: true })
    rest = close < 0 ? '' : rest.slice(close + 1)
  }
  return parts
}

/** One message-level hit, ready to render. */
export interface SearchHit {
  /** Stable row identity: the same message can only match once per page. */
  id: string
  sessionId: string
  seq: number
  time: number
  role: 'user' | 'assistant'
  snippet: string
  parts: SearchSnippetPart[]
}

/** One session with its matching messages (the "content" layer of the panel). */
export interface SearchSessionGroup {
  session: SearchCandidate
  hits: SearchHit[]
}

/**
 * Group message hits under their session, in the backend's ranking order.
 *
 * The backend already caps passages per session; this function adds the two
 * rules the panel needs: unknown / archived-out sessions are dropped (their
 * title is not on screen, so a hit would open a row the tree does not show),
 * and at most `limit` sessions are returned so the group headers stay usable.
 * Hits inside one session are ordered by seq, which is reading order.
 */
export function groupContentHits(
  content: ReadonlyArray<SearchContentItem> | null | undefined,
  byId: (id: string) => SearchCandidate | undefined,
  limit: number,
): { groups: SearchSessionGroup[]; hasMore: boolean } {
  const max = Math.max(0, Math.trunc(limit))
  const groups: SearchSessionGroup[] = []
  const indexOf = new Map<string, number>()
  const seenHits = new Set<string>()
  let hasMore = false
  for (const item of content || []) {
    if (!item || typeof item.sessionId !== 'string') continue
    const session = byId(item.sessionId)
    if (!session) continue
    let index = indexOf.get(item.sessionId)
    if (index === undefined) {
      if (groups.length >= max) { hasMore = true; continue }
      index = groups.length
      indexOf.set(item.sessionId, index)
      groups.push({ session, hits: [] })
    }
    const group = groups[index]
    const seq = Number(item.seq) || 0
    const id = item.sessionId + ':' + String(seq) + ':' + String(item.role || '')
    if (seenHits.has(id)) continue
    seenHits.add(id)
    const snippet = typeof item.snippet === 'string' ? item.snippet : ''
    group.hits.push({
      id,
      sessionId: item.sessionId,
      seq,
      time: Number(item.time) || 0,
      role: item.role === 'user' ? 'user' : 'assistant',
      snippet,
      parts: snippetParts(snippet),
    })
  }
  for (const group of groups) group.hits.sort((a, b) => a.seq - b.seq || a.time - b.time)
  return { groups, hasMore }
}

/** One searchable command offered by the settings/actions section. */
export interface SearchCommand {
  id: string
  label: string
  /** Optional right-aligned hint (current value, shortcut, …). */
  hint?: string
  /** Extra match text (keywords the label does not contain). */
  keywords?: string
  run: () => void
}

/** Commands whose label or keywords contain the query ('' matches none). */
export function matchCommands(
  commands: ReadonlyArray<SearchCommand> | null | undefined,
  query: string,
  limit: number,
): SearchCommand[] {
  const needle = normalizeQuery(query).toLowerCase()
  if (needle === '') return []
  const max = Math.max(0, Math.trunc(limit))
  const out: SearchCommand[] = []
  for (const command of commands || []) {
    const haystack = (command.label + ' ' + (command.keywords || '')).toLowerCase()
    if (!haystack.includes(needle)) continue
    out.push(command)
    if (out.length >= max) break
  }
  return out
}


/* ---------------------- content-search gates and helpers ------------------- */

/** Minimum code points a query needs before the Host content index is asked. */
export const CONTENT_QUERY_MIN_CODE_POINTS = 2

/**
 * True when a query is long enough for a content search. One letter or one CJK
 * character matches too much and would cost a Host round trip per keystroke, so
 * the panel keeps those to local title matches.
 */
export function isContentQueryReady(query: string): boolean {
  const normalized = normalizeQuery(query)
  if (normalized === '') return false
  return Array.from(normalized).length >= CONTENT_QUERY_MIN_CODE_POINTS
}

/** One cached Host content page. */
export interface SearchPage {
  items: SearchContentItem[]
  hasMore: boolean
}

/** Small LRU + TTL cache for Host content pages (backspace/repeat are free). */
export interface SearchPageCache {
  get(query: string): SearchPage | undefined
  set(query: string, page: SearchPage): void
  clear(): void
  readonly size: number
}

/** Cache knobs; the clock is injected so tests can advance it. */
export interface SearchPageCacheOptions {
  max?: number
  ttlMs?: number
  now?: () => number
}

/** Build an LRU cache; a non-positive TTL disables caching entirely. */
export function createSearchPageCache(options: SearchPageCacheOptions = {}): SearchPageCache {
  const max = Math.max(1, Math.trunc(options.max ?? 32))
  const ttlMs = Math.trunc(options.ttlMs ?? 60_000)
  const now = options.now ?? Date.now
  const entries = new Map<string, { page: SearchPage; at: number }>()
  const keyOf = (query: string): string => normalizeQuery(query)
  return {
    get(query: string): SearchPage | undefined {
      if (ttlMs <= 0) return undefined
      const key = keyOf(query)
      if (key === '') return undefined
      const entry = entries.get(key)
      if (!entry) return undefined
      if (now() - entry.at > ttlMs) {
        entries.delete(key)
        return undefined
      }
      // Touch: Map insertion order is the LRU order.
      entries.delete(key)
      entries.set(key, entry)
      return entry.page
    },
    set(query: string, page: SearchPage): void {
      if (ttlMs <= 0) return
      const key = keyOf(query)
      if (key === '') return
      entries.delete(key)
      entries.set(key, { page, at: now() })
      while (entries.size > max) {
        const oldest = entries.keys().next()
        if (oldest.done === true) break
        entries.delete(oldest.value)
      }
    },
    clear(): void {
      entries.clear()
    },
    get size(): number {
      return entries.size
    },
  }
}

/** Markers the Host uses when the session index is switched off / not mounted. */
const CONTENT_UNAVAILABLE = /SESSION_QUERY_SEARCH_DISABLED|session search is disabled|session search is unavailable/i

/**
 * True when a Host search rejection means "no content index in this
 * deployment" (as opposed to a transient failure). The panel then stops asking
 * for the rest of the open instead of failing once per keystroke.
 */
export function isContentSearchUnavailable(reason: unknown): boolean {
  if (reason === null || reason === undefined) return false
  const code = (reason as { code?: unknown }).code
  if (typeof code === 'string' && CONTENT_UNAVAILABLE.test(code)) return true
  const message = reason instanceof Error
    ? reason.message
    : typeof reason === 'string'
      ? reason
      : typeof (reason as { message?: unknown }).message === 'string'
        ? String((reason as { message?: string }).message)
        : ''
  return CONTENT_UNAVAILABLE.test(message)
}

/** The Host failure envelope the browser service returns for a rejected search. */
interface SearchFailureEnvelope {
  error?: string | { code?: string; message?: string }
  message?: string
  [key: string]: unknown
}

/**
 * Turn the Host failure envelope into an Error that keeps the stable code, so
 * the overlay can tell "index disabled" from a transient error.
 */
export function searchFailure(result: unknown): Error {
  const envelope = (result || {}) as SearchFailureEnvelope
  const error = envelope.error
  const message = (typeof error === 'object' && error !== null && typeof error.message === 'string' && error.message !== '' ? error.message : undefined)
    || (typeof error === 'string' && error !== '' ? error : undefined)
    || (typeof envelope.message === 'string' && envelope.message !== '' ? envelope.message : undefined)
    || 'session search failed'
  const failure = new Error(message) as Error & { code?: string }
  if (typeof error === 'object' && error !== null && typeof error.code === 'string' && error.code !== '') failure.code = error.code
  return failure
}
