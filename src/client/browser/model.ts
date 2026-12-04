/**
 * Derived sidebar model: a pure projection of the host snapshots plus the view
 * preferences. No React, no setters — every value is a function of the input
 * object, so it can be re-derived on each render and unit-tested on its own.
 * The component destructures the result back into the names its render body
 * already uses.
 */
import { sessionVisible, orderRows, pendingKindOf, statusPendingKindOf, sessionTitleOf, hasActiveScheduleOf, currentSessionIdOf, failedTurnOf } from '../core/view.ts'
import type { ArchivedFilter, SessionListLike, SessionSummaryLike, SortOrder, ViewMode } from '../core/view.ts'
import { buildSessionTree, buildTree, buildWorkspaceList, compressTree, materializeChain } from '../core/tree.ts'
import type { SessionTreeNode, WorkspaceInput, WorkspaceRow } from '../core/tree.ts'
import { emptyCounts, mergeCounts, pulseRank, relayStateOf, sessionStateOf, tallyState } from '../rows.ts'
import type { SessionRowNode, SessionState, SessionStatusFields, StatusCounts } from '../rows.ts'
import type { Translate } from '../core/time.ts'

/** A session summary as the sidebar reads it (the list snapshot plus derived fields). */
export interface BrowserSessionSummary extends SessionSummaryLike {
  cwd?: string
  completed?: boolean
}

/** The session-list snapshot plus the ordered id list the sidebar walks. */
export interface BrowserSessionList extends SessionListLike {
  ids?: string[]
  byId?: Record<string, BrowserSessionSummary | undefined>
}

/** Drag state the sidebar reads: the dragged kind plus the row hovered right now. */
export interface BrowserDrag {
  kind: string
  over?: { kind: string; target: string } | null
}

/** A custom workspace group (only the fields the sidebar reads). */
export interface BrowserWorkspaceGroup {
  id: string
  name: string
}

/** One session row as the tree renders it (the row node plus the sidebar's own flags). */
export interface BrowserSessionRow extends SessionRowNode {
  cwd: string
  blank: boolean
  archived: boolean
  running: boolean
  completed: boolean
  /** Last turn failed and still waits for a manual continue. */
  failed: boolean
  hasActiveSchedule: boolean
  pending?: string
  /** Project badge carried by tray and timeline rows. */
  workspaceTag?: string
}

/**
 * A tree node as the sidebar renders it: a plain folder node, a compressed
 * chain or the folder-tree root. `workspace` is only set on a compressed
 * workspace chain, where it is the materialised row.
 */
export interface BrowserTreeNode {
  path: string
  name?: string
  kind?: 'ws' | 'folder'
  folders: BrowserTreeNode[]
  workspaces: WorkspaceRow[]
  updatedAt?: number
  workspace?: WorkspaceRow
}

/** Inputs are host snapshots, view preferences and two injected predicates. */
export interface BrowserModelInput {
  items?: ReadonlyArray<WorkspaceInput> | null
  list?: BrowserSessionList | null
  archivedSet: ReadonlySet<string>
  archivedFilter: ArchivedFilter
  subCounts: ReadonlyMap<string, number>
  pending?: any
  statuses?: any
  t: Translate
  sessionSectionOf: (id: string) => string | null
  drag: BrowserDrag | null
  sortOrder: SortOrder
  viewMode: ViewMode
  storeFolders?: ReadonlyArray<string | null | undefined> | null
  compactChains: boolean
  workspaceGroupOf: (workspaceId: string) => string
  statusPulse: boolean
  /** Show only sessions in this state; null shows every state. */
  stateFilter?: SessionState | null
  /** List archived sessions in the needs-you block (default: leave them out). */
  pendingArchived?: boolean
  expandedMap?: Record<string, boolean | undefined> | null
  sessionsExpandedMap?: Record<string, boolean | undefined> | null
  sessionGroupsMap?: Record<string, boolean | undefined> | null
  /** Session ids whose title the user renamed: only these split on "/". */
  userTitleIds?: ReadonlySet<string>
  /** Last real title per Session, used when a cold list omits the title. */
  titleMemory?: Record<string, string> | null
  /**
   * The archive filter that applies to one workspace (its override, else the
   * global one). Absent means every workspace follows the global filter.
   */
  resolveArchived?: (workspaceId: string | null | undefined) => ArchivedFilter
  /**
   * Whether a workspace has its own archive-filter override (even one that
   * currently hides every row). Such a workspace stays visible even when its
   * override matches nothing: the row carries the only way back to "follow
   * global", so hiding it would lock the choice in.
   */
  hasArchivedOverride?: (workspaceId: string) => boolean
  /** Workspace pins, most recent first: these rows leave the tree. */
  pinnedWorkspaces?: ReadonlyArray<string | null | undefined> | null
}

export function createBrowserModel(input: BrowserModelInput) {
  const {
    items, list, archivedSet, archivedFilter, subCounts, pending, statuses, t,
    sessionSectionOf, drag, sortOrder, viewMode, storeFolders, compactChains,
    workspaceGroupOf, statusPulse, expandedMap, sessionsExpandedMap, sessionGroupsMap,
    userTitleIds, titleMemory, stateFilter, pendingArchived,
  } = input
// Per-workspace archive override: the model asks this resolver for the filter
// that applies to the workspace a session lives in, so one workspace can show
// its archive while the rest of the tree hides it.
const filterOf = (workspaceId: string | null | undefined): ArchivedFilter =>
  typeof input.resolveArchived === 'function' ? input.resolveArchived(workspaceId) : archivedFilter
const pinnedWorkspaceSet = new Set<string>(
  (Array.isArray(input.pinnedWorkspaces) ? input.pinnedWorkspaces : []).map(id => String(id)),
)
// The shell marks the session on screen with a mainView retention, not with a
// list-level `current` field; deriving it once per render keeps blank-session
// visibility (only the current blank shows) and the read-already relay correct.
const currentSessionId = currentSessionIdOf(list)
const accounted = new Set<string>()
const workspaceIndexOf = new Map<string, string>()
for (const workspace of items || []) for (const id of workspace.sessionIds || []) { accounted.add(id); workspaceIndexOf.set(id, workspace.workspaceId) }
/** One session's live status record, when the profile serves the status store. */
const statusOf = (id: string) => (statuses && typeof statuses.get === 'function' ? statuses.get(id) : undefined)
/** Build one row from its summary; visibility is the caller's business. */
const buildRow = (id: string, summary: BrowserSessionSummary): BrowserSessionRow => {
  const status = statusOf(id)
  const workspace = (items || []).find(item => item.workspaceId === workspaceIndexOf.get(id))
  // A cold list block can omit the title of a Session that has one; the last
  // real title this browser saw keeps the row labelled instead of unnamed.
  const listed = sessionTitleOf(summary, t)
  const remembered = titleMemory && typeof titleMemory[id] === 'string' ? titleMemory[id] : ''
  const title = listed !== '' || summary.blank || remembered === '' ? listed : remembered
  return {
    id,
    cwd: summary.cwd || (workspace && workspace.path) || '',
    title,
    leaf: title,
    blank: !!summary.blank,
    archived: archivedSet.has(id),
    // The status store wins when present; the list snapshot only carries the
    // older fields (and no live running flag at all).
    running: status && status.running !== undefined ? status.running === true : !!summary.running,
    completed: status ? status.completionUnread === true : summary.completed === true,
    // The host exposes no failure flag on the status store; the list summary's
    // own continuation projection is the one durable "this turn failed" fact.
    failed: failedTurnOf(summary),
    hasActiveSchedule: hasActiveScheduleOf(summary),
    subagents: subCounts.get(id) || 0,
    updatedAt: summary.updatedAt || 0,
    pending: pendingKindOf(pending, id) || statusPendingKindOf(status),
  }
}
/** Visibility only: the row every view would draw for this session. */
const rowOf = (id: string): BrowserSessionRow | null => {
  const summary = list && list.byId ? list.byId[id] : undefined
  if (!summary || !sessionVisible(summary, currentSessionId, archivedSet, filterOf(workspaceIndexOf.get(id)))) return null
  return buildRow(id, summary)
}
/**
 * The needs-you list reads the archive rule from its own switch, not from the
 * tree's filter: "archived" means the user already put that conversation away,
 * so it must not come back as something that needs them — not even while the
 * tree is showing archived rows. Subagents and empty sessions never block on
 * a human, so they are out regardless.
 */
const pendingRowOf = (id: string): BrowserSessionRow | null => {
  const summary = list && list.byId ? list.byId[id] : undefined
  if (!summary || summary.origin === 'subagent' || summary.blank) return null
  const row = buildRow(id, summary)
  if (row.archived && !pendingArchived) return null
  return row
}
/** One row's state, with the on-screen session counted as read. */
const stateOfRow = (row: BrowserSessionRow | null | undefined): SessionState | null =>
  row ? sessionStateOf(row, currentSessionId !== null && currentSessionId === String(row.id)) : null
// The chips count what the sidebar can show, computed BEFORE the chip filter
// narrows the tree — a chip must keep its own number while it is active.
const stateCounts: StatusCounts = emptyCounts()
if (list && Array.isArray(list.ids)) {
  for (const id of list.ids) {
    const row = rowOf(id)
    if (row) tallyState(stateCounts, stateOfRow(row))
  }
}
/** The state filter the tree renders under: one state, or every row. */
const sessionRowOf = (id: string): BrowserSessionRow | null => {
  const row = rowOf(id)
  if (row === null) return null
  if (stateFilter && stateOfRow(row) !== stateFilter) return null
  return row
}
const ungrouped: BrowserSessionRow[] = []
if (list && Array.isArray(list.ids)) {
  for (const id of list.ids) {
    if (accounted.has(id)) continue
    const row = sessionRowOf(id)
    if (row) ungrouped.push(row)
  }
  // Host has no display order for unassigned sessions; recency-desc
  // stays the shipped baseline for every mode (buckets re-sort their
  // own members in the time views).
  ungrouped.sort((a, b) => b.updatedAt - a.updatedAt)
}
const sectionedSessions = ((list && list.ids) || []).filter(id => sessionSectionOf(id) !== null).map(sessionRowOf).filter(Boolean) as BrowserSessionRow[]

// While a workspace drag is active, single-child chains render UNCOMPRESSED:
// a merged "group/workspace" row hides every folder level of the chain inside
// its label, and those levels are exactly the drop targets for "move into
// this group". Suspending the merge for the drag's duration re-exposes each
// level as a real folder row (folder expansion defaults apply); when the
// drag ends, the chains merge back. Session drags keep the merged view —
// their drop targets live inside workspace rows, which compression merges.
const draggingWorkspace = drag !== null && drag.kind === 'workspace'
const workspaceRecency = new Map<string, number>()
const workspaceRowsOf = (workspace: WorkspaceInput): BrowserSessionRow[] => {
  const rows = (workspace.sessionIds || []).filter(id => sessionSectionOf(id) === null).map(sessionRowOf).filter(Boolean) as BrowserSessionRow[]
  workspaceRecency.set(workspace.workspaceId, rows.reduce((latest, row) => Math.max(latest, row.updatedAt), 0))
  return rows
}
// Pinned workspaces leave the folder tree and render in their own section at
// the top, in pin order (most recent first); they keep their session tree and
// expansion state, so a pinned workspace behaves exactly like the row it
// replaced.
const pinnedWorkspaceRows = (() => {
  const ids = Array.from(pinnedWorkspaceSet)
  if (ids.length === 0) return []
  const byId = new Map((items || []).map(workspace => [String(workspace.workspaceId), workspace]))
  const chosen = ids.map(id => byId.get(id)).filter(Boolean) as WorkspaceInput[]
  return buildWorkspaceList(chosen, undefined).workspaces
})()
const visibleItems = (items || []).filter(workspace => {
  if (pinnedWorkspaceSet.has(String(workspace.workspaceId))) return false
  const rows = workspaceRowsOf(workspace)
  const filter = filterOf(workspace.workspaceId)
  // A state chip hides a workspace only when nothing inside it matches, so the
  // tree thins down to the sessions the chip names instead of empty branches.
  if (stateFilter && rows.length === 0) return false
  // Empty workspaces stay visible under 'hide' / 'show' (the old behaviour:
  // only 'archived only' hides a branch with nothing archived in it). A
  // workspace whose OWN override is 'only' also stays visible when it has no
  // archived rows: this row is the only place to switch the override back, so
  // hiding it would be a one-way door. A global 'only' may still hide it.
  if (filter !== 'only' || rows.length > 0) return true
  return typeof input.hasArchivedOverride === 'function' && input.hasArchivedOverride(workspace.workspaceId)
})
const recency = sortOrder === 'latest' ? workspaceRecency : undefined
const projectItems = visibleItems.filter(workspace => !workspaceGroupOf(workspace.workspaceId))
const tree: BrowserTreeNode = (() => {
  if (viewMode === 'workspaces') return buildWorkspaceList(projectItems, recency)
  const built = buildTree(projectItems, archivedFilter === 'only' ? [] : storeFolders, recency)
  if (!compactChains || draggingWorkspace) return built
  return { ...built, folders: built.folders.map((f) => materializeChain(compressTree(f))), workspaces: built.workspaces }
})()

const sessionsOf = (workspace: WorkspaceInput, includeSectioned = false): BrowserSessionRow[] => {
  const rows: BrowserSessionRow[] = []
  for (const id of workspace.sessionIds || []) {
    if (!includeSectioned && sessionSectionOf(id) !== null) continue
    const row = sessionRowOf(id)
    if (row) rows.push(row)
  }
  return orderRows(rows, sortOrder)
}

// A title splits into "/" levels only when the user renamed it: an automatic
// title is one sentence, and its slashes are punctuation. No gate at all (an
// older caller) keeps the shipped behaviour and splits everything.
const isUserTitle = (row: Record<string, any>): boolean =>
  userTitleIds === undefined || userTitleIds.has(String(row.id))

// The session on screen is read by definition, so a collapse relay must not
// bubble its completion reminder either (the row suppresses it on its own).
const viewedSessionId = currentSessionId
const nodePulseOf = (sessionNode: SessionTreeNode): SessionState | null => {
  let best: SessionState | null = null
  for (const group of sessionNode.groups || []) {
    const s = nodePulseOf(group)
    if (pulseRank(s) > pulseRank(best)) best = s
  }
  for (const row of sessionNode.sessions || []) {
    const s = relayStateOf(row as SessionStatusFields, viewedSessionId !== null && String(row.id) === viewedSessionId)
    if (pulseRank(s) > pulseRank(best)) best = s
  }
  return best
}
// A COLLAPSED workspace row relays its whole session tree; an open row
// shows the real dots (deeper collapsed groups relay on their own rows).
const wsPulseOf = (workspace: WorkspaceRow): SessionState | null => (!statusPulse || sessionsOpenOf(workspace.workspaceId))
  ? null
  : nodePulseOf(buildSessionTree(sessionsOf(workspace)))
// A collapsed FOLDER hides everything below — including open workspaces —
// so its aggregation ignores inner expansion states entirely.
const wsAllPulseOf = (workspace: WorkspaceRow): SessionState | null => !statusPulse
  ? null
  : nodePulseOf(buildSessionTree(sessionsOf(workspace)))
const folderPulseOf = (node: BrowserTreeNode): SessionState | null => {
  if (node.kind === 'ws') return wsAllPulseOf(node.workspace!)
  let best: SessionState | null = null
  for (const child of node.folders) {
    const s = folderPulseOf(child)
    if (pulseRank(s) > pulseRank(best)) best = s
  }
  for (const w of node.workspaces) {
    const s = wsAllPulseOf(w)
    if (pulseRank(s) > pulseRank(best)) best = s
  }
  return best
}

// ---- state counts -----------------------------------------------------------
// The breathing light says "something happened in this collapsed container";
// these totals say what. They are computed from the same rows the dots read, so
// a pill can never disagree with the dots inside it. `wsAllCountsOf` ignores
// expansion (a parent folder's total must include an open child workspace's
// sessions); the row props use the "collapsed only" variants below.
const rowsCounts = (rows: ReadonlyArray<BrowserSessionRow>): StatusCounts => {
  const counts = emptyCounts()
  for (const row of rows) tallyState(counts, stateOfRow(row))
  return counts
}
const nodeCountsOf = (sessionNode: SessionTreeNode): StatusCounts => {
  const counts = emptyCounts()
  for (const group of sessionNode.groups || []) mergeCounts(counts, nodeCountsOf(group))
  for (const row of sessionNode.sessions || []) tallyState(counts, stateOfRow(row as BrowserSessionRow))
  return counts
}
const wsAllCountsOf = (workspace: WorkspaceInput): StatusCounts => nodeCountsOf(buildSessionTree(sessionsOf(workspace)))
const wsCountsOf = (workspace: WorkspaceInput): StatusCounts | null =>
  sessionsOpenOf(workspace.workspaceId) ? null : wsAllCountsOf(workspace)
const folderCountsOf = (node: BrowserTreeNode): StatusCounts => {
  if (node.kind === 'ws') return wsAllCountsOf(node.workspace!)
  const counts = emptyCounts()
  for (const child of node.folders) mergeCounts(counts, folderCountsOf(child))
  for (const workspace of node.workspaces) mergeCounts(counts, wsAllCountsOf(workspace))
  return counts
}
const folderCountsShown = (node: BrowserTreeNode): StatusCounts | null => folderExpanded(node.path) ? null : folderCountsOf(node)
const nodeCountsShown = (key: string, node: SessionTreeNode): StatusCounts | null => sessionGroupOpen(key) ? null : nodeCountsOf(node)

// ---- pending overview -------------------------------------------------------
// What still needs the user: an interaction awaiting an answer, or a failed
// turn awaiting a manual continue. Waiting ranks above failed (it blocks the
// agent right now), then recency decides. The state chip narrows this list too,
// so the two controls never disagree about what is on screen.
const pendingRows: BrowserSessionRow[] = []
if (list && Array.isArray(list.ids)) {
  for (const id of list.ids) {
    const row = pendingRowOf(id)
    if (!row) continue
    const state = stateOfRow(row)
    if (state !== 'warning' && state !== 'failed') continue
    if (stateFilter && state !== stateFilter) continue
    pendingRows.push(row)
  }
  pendingRows.sort((a, b) => {
    const rank = (row: BrowserSessionRow) => (stateOfRow(row) === 'warning' ? 0 : 1)
    return rank(a) - rank(b) || b.updatedAt - a.updatedAt
  })
}

const folderExpanded = (path: string) => (expandedMap ? expandedMap[path] !== false : true)
const sessionsOpenOf = (workspaceId: string) => (sessionsExpandedMap ? sessionsExpandedMap[workspaceId] !== false : true)
const sessionGroupOpen = (key: string) => (sessionGroupsMap ? sessionGroupsMap[key] !== false : true)

  /* --------------------- status breathing relay -------------------- */

  return {
    accounted, workspaceIndexOf, sessionRowOf, stateOfRow, stateCounts, pendingRows, rowsCounts, isUserTitle, ungrouped,
    sectionedSessions, visibleItems, pinnedWorkspaceRows, workspaceRecency, recency, projectItems, tree,
    sessionsOf, nodePulseOf, wsPulseOf, wsAllPulseOf, nodeCountsOf, wsAllCountsOf, wsCountsOf,
    folderPulseOf, folderCountsOf, folderCountsShown, nodeCountsShown,
    folderExpanded, sessionsOpenOf, sessionGroupOpen,
  }
}
