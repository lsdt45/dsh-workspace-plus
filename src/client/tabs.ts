/**
 * Browser-style session tabs.
 *
 * The tab list is the ordered set of sessions kept open in the main panel; the
 * active tab is simply the shell's current session, so it needs no state of its
 * own. The rules are pure and the list lives in its own tiny persisted store:
 * the seat that hosts the strip is not guaranteed to receive the shell's view
 * store, so tabs must not depend on it.
 */

/** How many sessions stay open at once; opening one more drops the oldest unpinned one. */
export const MAX_TABS = 50

/** localStorage key, versioned like the view store. */
const STORAGE_KEY = 'dsh.betterWorkspace.tabs.v1'

/** Ids arrive from the host as strings or numbers; tabs always compare as strings. */
const tabIdOf = (value: unknown): string => (value === undefined || value === null ? '' : String(value))

/** Coerce persisted or host values into a unique, bounded list of tab ids. */
export function normalizeTabs(value: unknown): string[] {
  const list: string[] = []
  const seen = new Set<string>()
  for (const entry of Array.isArray(value) ? value : []) {
    const id = tabIdOf(entry)
    if (!id || seen.has(id)) continue
    seen.add(id)
    list.push(id)
    if (list.length >= MAX_TABS) break
  }
  return list
}

/* --------------------------- workspace switch --------------------------- */

/**
 * How long a recorded switch intent stays valid, in ms.
 *
 * The host creates the target Session before it navigates, so the strip normally
 * sees the switch within a frame or two; the bound is sized for a slow first
 * creation (a cold host may take seconds). It only keeps a superseded switch
 * (one whose navigation was aborted) from taking over a much later navigation,
 * and "new session" revokes the intent outright (see workspace-switch.ts).
 */
const SWITCH_INTENT_TTL_MS = 10000

let switchIntentAt = 0

/**
 * Record that the next main-view navigation is an explicit Workspace switch.
 *
 * Recorded by the navigation hook in workspace-switch.ts, because a switch is
 * invisible afterwards: the shell opens a blank Session of the target Workspace,
 * which is exactly the shape of "new session".
 */
export function markWorkspaceSwitch(): void {
  switchIntentAt = Date.now()
}

/**
 * Read and clear the recorded intent.
 *
 * One-shot on purpose: only the first navigation the caller judges to be the
 * switch's own landing can consume it, and a stale intent reads as false so it
 * can never take over a tab it does not belong to. A caller that asks too early
 * (the session list moved but navigation has not) leaves the intent in place and
 * simply gets false.
 * @returns whether a live intent was consumed by this landing.
 */
export function takeWorkspaceSwitch(): boolean {
  const at = switchIntentAt
  if (at === 0) return false
  switchIntentAt = 0
  return Date.now() - at <= SWITCH_INTENT_TTL_MS
}

/**
 * Drop a recorded intent without consuming it.
 *
 * "New session" reaches the same navigation call the switch does, so that
 * gesture has to revoke the intent instead of leaving it for the reconcile that
 * its own navigation will trigger.
 */
export function clearWorkspaceSwitch(): void {
  switchIntentAt = 0
}

/* --------------------------- on-screen page ---------------------------- */

/**
 * The session the tab sync last saw on screen.
 *
 * Module state rather than a component ref: a Workspace switch navigates the
 * main view to a freshly created session of the target Workspace, which
 * remounts the conversation header — and with it the strip that runs the sync.
 * A ref restarts at null there, so the landing reported "no previous page" and
 * appended a tab instead of taking the current one over: exactly the extra chip
 * the switch intent exists to prevent. The tab list and the active id already
 * live here for the same reason (they outlive the seat's mounts).
 */
let syncedSession: string | null = null

/**
 * Record the session now on screen and report the one that was there before.
 *
 * The caller uses the pair to decide how the landing joins the strip, so the
 * previous id must survive a remount: see {@link syncedSession}.
 * @param value - the session id the shell's main view is showing.
 * @returns the previous id, or null when no session was reported yet.
 */
export function reportSyncedSession(value: unknown): string | null {
  const previous = syncedSession
  const next = tabIdOf(value) || null
  if (next !== null) syncedSession = next
  return previous
}

/**
 * Open a session in its own tab.
 *
 * A session already open keeps its position (the tab is selected, never
 * duplicated); a new one appends, and the oldest tab drops once the strip is
 * full so the list stays bounded.
 */
export function openTab(tabs: unknown, sessionId: unknown): string[] {
  const id = tabIdOf(sessionId)
  const list = normalizeTabs(tabs)
  if (!id || list.includes(id)) return list
  list.push(id)
  return trimToCap(list)
}

/**
 * Drop the oldest UNPINNED tabs until the list fits the cap.
 *
 * A pinned tab is the user's explicit "keep this one"; evicting it because the
 * strip happened to be full would silently undo that. Only when every tab is
 * pinned does the oldest one go.
 */
function trimToCap(list: string[]): string[] {
  if (list.length <= MAX_TABS) return list
  let extra = list.length - MAX_TABS
  for (let at = 0; at < list.length && extra > 0;) {
    if (isTabPinned(list[at])) { at += 1; continue }
    list.splice(at, 1)
    extra -= 1
  }
  return extra > 0 ? list.slice(list.length - MAX_TABS) : list
}

/**
 * Replace the session inside one tab, in place.
 *
 * The strip grows nothing: the current tab switches to the clicked session.
 * This is the opt-in gesture (Shift+click, or the "open in a new tab" setting
 * turned off). When the clicked session is already open elsewhere, the previous
 * tab is dropped so a session never occupies two tabs.
 */
export function replaceTab(tabs: unknown, previousId: unknown, nextId: unknown): string[] {
  const prev = tabIdOf(previousId)
  const next = tabIdOf(nextId)
  const list = normalizeTabs(tabs)
  if (!next) return list
  if (!list.length) return [next]
  // A pinned tab is never replaced. Replace gestures (Shift+click, the
  // "replace in place" preference, a workspace switch, a fork landing) would
  // otherwise swap the pinned page out of its slot and saveTabs would then
  // prune the pin — the promise the pin exists for. Open the new session in a
  // tab of its own instead.
  if (prev && isTabPinned(prev)) return openTab(list, next)
  const at = prev ? list.indexOf(prev) : -1
  if (at < 0) return list.includes(next) ? list : openTab(list, next)
  if (list.includes(next)) return list.filter((id) => id !== prev)
  const copy = list.slice()
  copy[at] = next
  return copy
}

/** How a sidebar click should open a session. */
export interface ClickTabOptions {
  /**
   * Whether a plain click opens the session in a new tab.
   *
   * Defaults to true: clicking through the sidebar must never cost you the page
   * you had open, which is the browser behaviour people expect from a tab strip.
   * The plugin setting restores the original replace-in-place gesture.
   */
  newTabOnClick?: boolean
  /** Shift inverts the configured gesture (the tab strip's long-standing shortcut). */
  shift?: boolean
}

/**
 * The tab list a session click produces.
 *
 * One rule covers all four combinations of the setting and the Shift modifier,
 * because Shift means "the other gesture" either way: with the default setting
 * a plain click opens a tab and Shift replaces, and with the setting off a plain
 * click replaces while Shift opens a tab. A session that is already open keeps
 * its chip either way (openTab and replaceTab both refuse to duplicate it).
 */
export function tabsForClick(tabs: unknown, activeId: unknown, clickedId: unknown, options: ClickTabOptions = {}): string[] {
  const opensTab = (options.newTabOnClick !== false) !== (options.shift === true)
  if (!opensTab) return replaceTab(tabs, activeId, clickedId)
  // A fresh browser (or cleared storage) starts with an empty list while a
  // session is already on screen. Seeding it first keeps that page reachable as
  // a chip and makes the clicked session land at the end, like every other open.
  const list = normalizeTabs(tabs)
  const active = tabIdOf(activeId)
  return openTab(list.length === 0 && active ? [active] : list, clickedId)
}

/** Predicates the tab reconciliation consults to keep the strip reachable. */
export interface ReconcileOptions {
  /**
   * Whether the id is a provisional New Session (blank, never engaged).
   *
   * Blank is not a reason to prune a tab: the shell only hides a blank session
   * from the sidebar, the host keeps the session, and its chip still navigates
   * back to it. The predicate instead tells the reconciliation that the screen
   * the shell is leaving holds a page the user just created, so the next
   * navigation opens a tab rather than swapping the previous one.
   */
  isBlank?: (id: string) => boolean
  /** Whether the id is archived (the shell refuses to show it, so its chip is dead). */
  isArchived?: (id: string) => boolean
  /**
   * Whether the navigation was an explicit Workspace switch (see
   * {@link markWorkspaceSwitch}).
   *
   * A switch is the one navigation that must take over the tab in front of the
   * user: the shell opens a blank Session of the target Workspace, so without
   * this signal the strip cannot tell it from "new session" and every switch
   * grows a new tab. Blank-page preservation does not apply here — the page on
   * screen is exactly what the user asked to change.
   */
  workspaceSwitch?: boolean
}

/**
 * Reconcile the tab list with the session the shell just put on screen.
 *
 * Navigation does not always start from a session row — "new session" (+ or the
 * shortcut), fork, the command palette and the tab strip itself all move the
 * shell's main view directly — so the strip syncs on the view change rather than
 * on the click that caused it. Rules:
 *
 *  - an explicit Workspace switch (see {@link markWorkspaceSwitch}) takes over
 *    the previous tab; without that signal the blank Session the shell opens in
 *    the target Workspace would read as "new session" and add a page every time;
 *  - a provisional New Session (blank, never engaged) opens a tab of its own, so
 *    "new session" reads as a new page instead of replacing the page you were on;
 *  - a blank tab survives the shell moving to another session: the shell only
 *    hides a blank session from the sidebar (the host keeps the session, and
 *    the chip still reopens it), so dropping the chip would silently close the
 *    page the user had just created. For the same reason the previous tab is
 *    not swapped while it is blank: the new session opens a tab of its own;
 *  - any other not-yet-open session swaps the session inside the previous tab,
 *    so navigation the plugin does not own (the command palette, a host entry
 *    point) never grows the strip; the plugin's own session clicks write the
 *    list themselves before navigating (see tabsForClick);
 *  - archived sessions are dropped: the shell refuses to show them, so such a
 *    chip could never be reached again.
 *
 * Ids the caller knows nothing about stay untouched (a partial session snapshot
 * must never lose a tab), and the list stays bounded through openTab.
 */
export function reconcileTabs(
  tabs: unknown,
  currentId: unknown,
  previousId: unknown,
  options: ReconcileOptions = {},
): string[] {
  const current = tabIdOf(currentId)
  if (!current) return normalizeTabs(tabs)
  const isBlank = typeof options.isBlank === 'function' ? options.isBlank : () => false
  const isArchived = typeof options.isArchived === 'function' ? options.isArchived : () => false
  // Archived is the only unreachable case: a blank tab is kept on purpose (see
  // the rules above).
  const kept = normalizeTabs(tabs).filter((id) => !isArchived(id))
  if (kept.includes(current)) return kept
  const previous = tabIdOf(previousId)
  // An explicit Workspace switch takes the page over, blank or not: switching
  // workspaces is not "new page", and leaving it as a separate chip is the
  // "one more tab on every switch" behaviour this signal exists to stop.
  if (options.workspaceSwitch === true) return replaceTab(kept, previous, current)
  // Leaving a blank page is a page switch in browser terms, so the new session
  // opens a tab: replacing would close the blank chip that was just kept.
  if (isBlank(current) || (previous !== '' && isBlank(previous))) return openTab(kept, current)
  return replaceTab(kept, previous, current)
}

/**
 * Move one tab to another tab's place (drag reordering).
 *
 * Dropping tab A on tab B inserts A where B was, keeping the rest of the strip
 * in order; an unknown id or a same-slot move leaves the list untouched.
 */
export function moveTab(tabs: unknown, fromId: unknown, toId: unknown): string[] {
  const from = tabIdOf(fromId)
  const to = tabIdOf(toId)
  const list = normalizeTabs(tabs)
  const at = list.indexOf(from)
  const target = list.indexOf(to)
  if (at < 0 || target < 0 || at === target) return list
  const copy = list.slice()
  const [moved] = copy.splice(at, 1)
  // The target's ORIGINAL index is the slot the dragged tab takes; using its
  // post-removal index made an adjacent move a no-op (tab 1 could never pass
  // tab 2).
  copy.splice(Math.min(target, copy.length), 0, moved)
  return copy
}

/** One horizontal rectangle, in viewport coordinates (getBoundingClientRect shape). */
export interface Span {
  left: number
  right: number
}

/**
 * How far to add to a scroll container's scrollLeft to bring an item fully
 * into view.
 *
 * `pad` keeps a sliver of the neighbouring chip visible, so an edge chip does
 * not sit flush against the fade. Returns 0 when the item is already visible;
 * negative values scroll left, positive right. Pure numbers: the strip feeds it
 * two rects and applies the result, which keeps the reveal rule testable
 * without a DOM.
 */
export function scrollDeltaFor(container: Span, item: Span, pad = 6): number {
  const left = Number(container.left)
  const right = Number(container.right)
  const itemLeft = Number(item.left)
  const itemRight = Number(item.right)
  // A detached/hidden node measures NaN: writing that into scrollLeft would be
  // silently ignored (or worse, reset the row), so missing geometry scrolls nothing.
  if (!Number.isFinite(left) || !Number.isFinite(right) || !Number.isFinite(itemLeft) || !Number.isFinite(itemRight)) return 0
  if (itemLeft < left + pad) return itemLeft - left - pad
  if (itemRight > right - pad) return itemRight - right + pad
  return 0
}

/**
 * Width the strip should take so the chips fill the header instead of stopping
 * after the last chip and leaving dead space.
 *
 * `limitLeft` is the left edge of the first control to the right of the strip
 * (the header utilities cluster), `barLeft` the strip's own left edge. The row
 * ends a small gap before that control; a measurement that collapses the strip
 * (no control found, or one sitting right next to the chips) is rejected with 0,
 * which leaves the CSS fallback in charge. `headerWidth` caps the result so a
 * stray full-width node can never push the row across the header.
 */
export function stripFillWidth(limitLeft: number, barLeft: number, headerWidth: number, minimum = 220, reserve = 40): number {
  const limit = Number(limitLeft)
  const left = Number(barLeft)
  const header = Number(headerWidth)
  if (!Number.isFinite(limit) || !Number.isFinite(left) || limit <= left) return 0
  // The limit already sits inside the header (left of the right-hand controls),
  // so it is normally the binding constraint. `reserve` additionally guarantees
  // the host's own right-hand controls some room: clamping the row here means the
  // strip can never squeeze those controls out of the header.
  const cap = Number.isFinite(header) && header > 0 ? header - Math.max(40, reserve) : limit - left
  const width = Math.round(Math.min(limit - left - 12, cap))
  return width >= minimum ? width : 0
}


/** Remaining tabs plus the neighbour that should take over when the closed tab was active. */
export interface CloseTabResult {
  tabs: string[]
  next: string | null
}

/**
 * Close one tab.
 */
export function closeTab(tabs: unknown, sessionId: unknown, activeSessionId?: unknown): CloseTabResult {
  const id = tabIdOf(sessionId)
  const list = normalizeTabs(tabs)
  const at = list.indexOf(id)
  // A pinned tab is closed through its menu, never by a stray x / middle click:
  // the chip hides the close control, and this guard covers every other caller.
  if (at < 0 || isTabPinned(id)) return { tabs: list, next: null }
  const rest = list.filter((entry) => entry !== id)
  const wasActive = tabIdOf(activeSessionId) === id
  const next = wasActive ? rest[Math.min(at, rest.length - 1)] || null : null
  return { tabs: rest, next }
}


/**
 * Close every tab except one, keeping pinned tabs.
 *
 * The pinned set is what makes this different from "close all": a tab the user
 * pinned survives no matter which tab the menu was opened on.
 */
export function closeOtherTabs(tabs: unknown, keepId: unknown): string[] {
  const keep = tabIdOf(keepId)
  return normalizeTabs(tabs).filter((id) => id === keep || isTabPinned(id))
}

/**
 * Close the tabs opened BEFORE the active one ("history"), keeping pinned tabs
 * and everything at or after the active tab.
 */
export function closeHistoryTabs(tabs: unknown, activeId: unknown): string[] {
  const list = normalizeTabs(tabs)
  const at = list.indexOf(tabIdOf(activeId))
  if (at <= 0) return list
  return list.filter((id, index) => index >= at || isTabPinned(id))
}

/**
 * Drop a tab because its Session is gone (deleted in the host or the plugin).
 *
 * Unlike {@link closeTab} this ignores the pin: a pinned tab whose Session no
 * longer exists could never navigate anywhere. Its pin entry goes with it.
 */
export function forgetTab(sessionId: unknown): CloseTabResult {
  const id = tabIdOf(sessionId)
  const list = normalizeTabs(tabList)
  if (!id) return { tabs: list, next: null }
  if (pinnedList.includes(id)) {
    pinnedList = pinnedList.filter((entry) => entry !== id)
    persistPinned()
  }
  const at = list.indexOf(id)
  if (at < 0) return { tabs: list, next: null }
  const rest = list.filter((entry) => entry !== id)
  const wasActive = tabIdOf(activeTab) === id
  const next = wasActive ? rest[Math.min(at, rest.length - 1)] || null : null
  // The deleted Session cannot stay the active chip: the next sidebar click
  // would otherwise seed an empty tab list with this dead id (tabsForClick's
  // "first sync" branch) and write it back to storage as an unreachable tab.
  if (wasActive) setActiveTab(next)
  return { tabs: rest, next }
}


/* ---------------------------- persisted list ---------------------------- */

/** Read the persisted list; a browser without storage (tests, SSR) starts empty. */
function loadTabs(): string[] {
  try {
    const raw = globalThis.localStorage ? globalThis.localStorage.getItem(STORAGE_KEY) : null
    return raw ? normalizeTabs(JSON.parse(raw)) : []
  } catch {
    return []
  }
}

const PINNED_KEY = 'dsh.betterWorkspace.tabs.pinned.v1'

/** Read the persisted pinned ids; a browser without storage starts empty. */
function loadPinned(): string[] {
  try {
    const raw = globalThis.localStorage ? globalThis.localStorage.getItem(PINNED_KEY) : null
    return raw ? normalizeTabs(JSON.parse(raw)) : []
  } catch {
    return []
  }
}

function persistPinned(): void {
  try {
    if (globalThis.localStorage) globalThis.localStorage.setItem(PINNED_KEY, JSON.stringify(pinnedList))
  } catch {}
}

let tabList: string[] = loadTabs()
/** Pinned tabs: kept by "close others", by cap eviction and by history pruning. */
let pinnedList: string[] = loadPinned()
/** The session the shell is showing; written by the sidebar, read by the strip. */
let activeTab: string | null = null
const listeners = new Set<() => void>()

/** The current tab list (a fresh array, safe to render). */
export function tabsSnapshot(): string[] {
  return tabList.slice()
}

/** The active tab id (the session on screen), or null before the first report. */
export function tabsActive(): string | null {
  return activeTab
}

/** Wake every subscriber; a listener that throws must not stop the others. */
function notify(): void {
  for (const listener of [...listeners]) {
    try { listener() } catch {}
  }
}

/** Record the session on screen; notifies only on change. */
export function setActiveTab(value: unknown): string | null {
  const next = tabIdOf(value) || null
  if (next === activeTab) return activeTab
  activeTab = next
  notify()
  return activeTab
}

/** Whether the tab is pinned (pinned tabs survive "close others" and cap eviction). */
export function isTabPinned(value: unknown): boolean {
  const id = tabIdOf(value)
  return id !== '' && pinnedList.includes(id)
}

/** Pinned tab ids in pin order (a fresh array, safe to render). */
export function pinnedTabsSnapshot(): string[] {
  return pinnedList.slice()
}

/** Pin or unpin one tab; notifies subscribers only when the state changed. */
export function setTabPinned(value: unknown, pinned: boolean): string[] {
  const id = tabIdOf(value)
  if (!id) return pinnedList.slice()
  if (pinned === pinnedList.includes(id)) return pinnedList.slice()
  pinnedList = pinned ? [...pinnedList, id] : pinnedList.filter((entry) => entry !== id)
  persistPinned()
  notify()
  return pinnedList.slice()
}

/** Flip one tab's pin state; returns the new state. */
export function toggleTabPin(value: unknown): boolean {
  const next = !isTabPinned(value)
  setTabPinned(value, next)
  return next
}

/** Replace the whole list, persist it and wake every subscriber. */
export function saveTabs(value: unknown): string[] {
  const next = normalizeTabs(value)
  const same = next.length === tabList.length && next.every((id, index) => id === tabList[index])
  tabList = next
  if (!same) {
    try {
      if (globalThis.localStorage) globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {}
    // A closed tab cannot stay pinned: prune the pin list with the tab list so
    // a later reopen does not inherit a pin the user never set again.
    const alive = new Set(next)
    if (pinnedList.some((id) => !alive.has(id))) {
      pinnedList = pinnedList.filter((id) => alive.has(id))
      persistPinned()
    }
    notify()
  }
  return tabList.slice()
}

/** Subscribe to list changes; returns the unsubscribe function. */
export function subscribeTabs(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}
