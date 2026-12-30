/**
 * dsh-workspace-plus — browser half, bundle entry.
 *
 * SOURCE, NOT THE SHIPPED ARTIFACT: `dist/client.js` (and its sourcemap) is
 * generated from this file and its siblings under `src/client/` by
 * `scripts/build.ts` (esbuild). Never edit the artifact; run `npm run build`
 * after editing here. The DSH
 * platform accepts exactly one client bundle per package
 * (`exports["./client"]`, flat module graph — see
 * @deepseek-ai/dsh-client-modules), which is why the sources are bundled instead
 * of being served as separate files.
 *
 * Four registrations:
 *  1. `sidebar.workspaces` (priority -1): replaces the shipped workspace
 *     browser with a hierarchy tree derived from "/" inside workspace titles.
 *  2. `conversation.header.leading`: the browser-style session tab strip in
 *     the conversation header (the free root-scoped leading seat).
 *  3. `plugins.bundle.config`: this bundle's configuration page under
 *     Settings → Plugins (`key: '@lsdt45-dal/dsh-workspace-plus'`).
 *  4. `shell.overlay`: the floating search panel (root-scoped, so the sidebar
 *     container cannot clip it).
 *
 * The two directory-flow holes (`sidebar.workspaces.directoryFlow`,
 * `conversation.hero.workspace.directoryFlow`) are deliberately NOT occupied:
 * the shipped browser owns the child declaration (this plugin's region
 * registration tried to declare the same children, lost that race and fell
 * back to a registration without children), so this seat has no `renderSlot`
 * face for the hole. The add-workspace flow therefore renders the shipped
 * occupant off the slot ledger instead of carrying a copy (see
 * `createOfficialFlowReader`). The empty-state picker keeps running the host's
 * own flow untouched, and this plugin's own sidebar delegates the pick the
 * same way.
 *
 * The single `hostRequire` below is the loader's factory `require`: every
 * request is a dsh client baseline module (see
 * @deepseek-ai/dsh-client-web seed.ts): react, @deepseek-ai/dsh-client-store,
 * @deepseek-ai/dsh-client-ui-primitives. The name avoids esbuild's CommonJS
 * `require` handling during bundling.
 */
import { installPlatform, React, E, ui, NS, storeKit } from './platform.ts'
import { zh } from './i18n/zh.ts'
import { en } from './i18n/en.ts'
import { cls, basename, splitPlainSegs, splitTitleSegs, normPath } from './core/text.ts'
import { bucketOf, BUCKET_ORDER, timeLabel } from './core/time.ts'
import { VIEW_MODES, ARCHIVED_FILTERS, viewStateOf, sessionVisible, orderRows, pendingKindOf, sessionTitleOf, hasActiveScheduleOf, subagentRunningCounts, archivedFilterOf, densityOf, currentSessionIdOf } from './core/view.ts'
import { buildSessionTree, countSessionTree, collectSessionRows, findSessionGroup, buildTree, buildWorkspaceList, countWorkspaces, materializeChain, compressTree, folderPaths } from './core/tree.ts'
import { messageOf, SESSION_DELETE_ROUTE, checkSessionDelete, deleteSessionRecord, writeClipboardText, openSessionDirectory, requestTitleSources } from './host.ts'
import { mergeTitleSources, pendingTitleSourceIds, staleTitleIds, titleTextOf, userTitleIdsOf } from './core/title-source.ts'
import type { TitleSourceAnswer } from './core/title-source.ts'
import type { ArchivedFilter } from './core/view.ts'
import { shortcutHintOf } from './core/shortcuts.ts'
import { installShortcutDispatch } from './shortcut-dispatch.ts'
import { createViewStore } from './store.ts'
import { icon, iconExport, resolveIcon, PinIcon16, lucideSvg, ListTreeIcon16, ListIcon16, CalendarDaysIcon16 } from './icons.ts'
import { BTN, TextDialog, ConfirmDialog, createQuietBoundary, PickerList, renderWsTag, StyleNode } from './ui/base.ts'
import { SearchOverlaySeat } from './ui/search-overlay.ts'
import { locateAndFlash } from './ui/search-jump.ts'
import { searchHost } from './ui/search-host.ts'
import { sessionMenuBridge } from './menu-host.ts'
import { registerSessionMenu } from './session-menu.ts'
import { searchCandidates, searchFailure } from './core/search.ts'
import type { SearchCandidate, SearchCommand, SearchHit, SearchPaletteItem } from './core/search.ts'
import { createOfficialFlowReader } from './core/picker.ts'
import { createBrowserModel } from './browser/model.ts'
import { createDnd } from './browser/dnd.ts'
import { createActions } from './browser/actions.ts'
import { createTreeView } from './browser/tree-view.ts'
import { TabsStrip, tabsHost } from './tabs-strip.ts'
import { installWorkspaceSwitchHook } from './workspace-switch.ts'
import { createMenu } from './browser/menu.ts'
import { createLayout } from './browser/layout.ts'
import { iconOf, colorToRgb, rgbToHex, FolderRow, WorkspaceGroupRow, WorkspaceRow, sessionStateOf, PULSE_RANK, PULSE_COLORS, pulseRank, PulseGlow, relayStateOf, SessionRow, SessionGroupRow } from './rows.ts'
import { SWATCHES, GLOW_MAX, ICON_CHOICES, CustomizeDialog } from './customize.ts'
import { BetterWorkspaceBundleConfig } from './settings.ts'

/**
 * Props the shell injects into the sidebar browser seat. Host services are
 * untyped at this boundary; selectors stay opaque so the component's own
 * helpers can be typed.
 */
interface BetterBrowserProps {
  wide?: boolean
  expandSidebar?: (...args: any[]) => any
  useSessions?: (selector: (state: any) => any) => any
  useSessionStatus?: (selector: (state: any) => any) => any
  useSessionPendingInteraction?: (selector: (state: any) => any) => any
  useWorkspaces?: (selector: (state: any) => any) => any
  useStore?: (selector: (state: any) => any) => any
  actions: any
  startSession?: (workspaceId?: string) => any
  open?: (sessionId: string) => any
  renameSession: (sessionId: string, title: string) => any
  forkSession?: (sessionId: string) => any
  renameWorkspace?: (workspaceId: string, title: string) => any
  deleteWorkspace?: (workspaceId: string) => any
  archiveSession?: (sessionId: string) => any
  unarchiveSession?: (sessionId: string) => any
  createWorkspace?: (input: any) => any
  pickDirectory?: () => any
  /** Browse-primitive fallback when the Host serves the in-app directory picker. */
  listDirectory?: (path?: string, signal?: any) => any
  createDirectory?: (path: string, name: string) => any
  /** The shipped directory-flow occupant (OS chooser or in-app dialog), read live off the slot ledger. */
  readOfficialFlow?: () => { component: any; face: Record<string, unknown> } | null
  /** Host pin toggle of a session (the shipped pin); absent on hosts without it. */
  pinSession?: (sessionId: string) => Promise<unknown>
  unpinSession?: (sessionId: string) => Promise<unknown>
  /**
   * Opens the shipped context menu for one session at a viewport point.
   * False when this host has no shared context-menu registry (older shells):
   * the sidebar then keeps its own panel.
   */
  openSessionMenu?: (sessionId: string, displayTitle: string, point: { x: number; y: number }) => boolean
  /**
   * Live shortcut catalog (standard hook from the plugin's `hooks` injection).
   * Absent on a host whose shortcut service is missing: the buttons then show
   * plain labels and the dispatcher is not installed.
   */
  useShortcuts?: (selector: (state: any) => any) => any
  /** Host full-text search over session history (absent before 0.2.1). */
  searchSessions?: (query: string, signal?: any) => Promise<{ items: Array<{ sessionId: string; snippet?: string }>; hasMore?: boolean }>
  searchResultLimit?: number
  insertWorkspaceBefore?: (workspaceId: string, beforeWorkspaceId: string) => any
  insertSessionBefore?: (workspaceId: string, sessionId: string, beforeSessionId: string) => any
  deleteSession?: (sessionId: string) => any
  checkSessionDelete?: () => any
  openDirectory?: (path: string) => any
  refreshSessions?: () => any
  refreshPage?: () => any
  /**
   * Official child-slot renderer handed to the occupant of a slot whose
   * registration declares children (see the `renderSlot` prop contract).
   * Absent on older hosts and when the declaration was rejected.
   */
  renderSlot?: (name: string, props: Record<string, any>) => any
  t: (key: string, params?: Record<string, string | number>) => string
}

window.__ModuleLoader__.load({
  // The loader id is the package name: client-modules serves
  // /plugins/<package>/client.js and matches the boot graph row by it.
  id: '@lsdt45-dal/dsh-workspace-plus',
  factory: (hostRequire) => {
    installPlatform(hostRequire)
    // Defined after the install: a class heritage expression evaluates when the
    // class is defined, so a module-level boundary class would see a null React.
    const QuietBoundary = createQuietBoundary()

    /* ============================== styles ============================ */

    /* ========================== view store =========================== */

    /* ============================ flow dialog ========================= */

    /* ============================== rows ============================== */

    /* ============================= browser ============================ */

    let statusStoreWarned = false

    // Title-ownership answers, process-wide: only Sessions whose title contains
    // "/" are ever asked about, and the answer cannot change without a rename,
    // so one request per Session is enough. When the host half has no route,
    // every title keeps the shipped split-everything behaviour.
    const titleSourceCache = new Map<string, TitleSourceAnswer>()
    // How many authoritative snapshots in a row a remembered Session has been
    // absent (see the title-memory effect): one absence can be a partial list.
    const missingTitleIds = new Map<string, number>()
    const titleSourceInflight = new Set<string>()
    let titleSourceRouteUnavailable = false

    // The shortcut catalog & optional host context as the plugin sees them,
    // kept outside the component so the key dispatcher, tooltips, and palette
    // entity lookups work even on hosts without every optional service.
    let liveShortcutCatalog: any = null
    let liveShortcutsService: any = null
    let liveHostCtx: any = null
    let liveSlotsService: any = null
    let liveSessionsService: any = null

    function BetterBrowser(props: BetterBrowserProps) {
      const {
        wide, expandSidebar,
        useSessions, useSessionStatus, useSessionPendingInteraction, useWorkspaces,
        useStore, actions,
        startSession, open, renameSession, forkSession, renameWorkspace, deleteWorkspace,
        archiveSession, unarchiveSession, createWorkspace, pickDirectory, listDirectory, createDirectory, readOfficialFlow,
        searchSessions, searchResultLimit, insertWorkspaceBefore, insertSessionBefore,
        deleteSession, checkSessionDelete: checkDelete, openDirectory, refreshSessions, refreshPage,
        pinSession, unpinSession, openSessionMenu, useShortcuts,
        renderSlot,
        t,
      } = props

      if (typeof useWorkspaces !== 'function' || typeof useSessions !== 'function') {
        console.error('[dsh-workspace-plus] standard snapshot hooks missing; browser renders nothing')
        return null
      }

      const items = useWorkspaces(s => s.items)
      const phase = useWorkspaces(s => s.phase)
      const archivedSessionIds = useWorkspaces(s => s.archivedSessionIds) || []
      const list = useSessions(s => s)
      // Live session status lives in the host's own store: running,
      // completion-unread and the pending interaction are NOT on the session
      // list snapshot. Older hosts expose neither hook, so every read below
      // falls back to the list fields.
      const statuses = typeof useSessionStatus === 'function' ? useSessionStatus(s => s) : null
      if (statuses === null && !statusStoreWarned) {
        statusStoreWarned = true
        console.warn('[dsh-workspace-plus] host status store missing; session status dots fall back to the session list snapshot')
      }
      const pending = useSessionPendingInteraction ? useSessionPendingInteraction(s => s) : null
      const storeTabs = useStore ? (useStore(s => s.tabs) || []) : []
      const storeFolders = folderPaths(useStore?.(s => s.folders))
      const workspaceGroups = useStore ? (useStore(s => s.workspaceGroups) || []) : []
      const workspaceGroupById = useStore ? (useStore(s => s.workspaceGroupById) || {}) : {}
      const sessionSectionById = useStore ? (useStore(s => s.sessionSectionById) || {}) : {}
      const workspaceGroupIds = new Set<string>(workspaceGroups.map((group: any) => String(group.id)))
      const workspaceGroupOf = (id: string) => workspaceGroupIds.has(workspaceGroupById[id]) ? workspaceGroupById[id] : ''
      // null follows the host workspace; '' explicitly lives under Projects.
      const sessionSectionOf = (id: string) => {
        if (!Object.prototype.hasOwnProperty.call(sessionSectionById, id)) return null
        const groupId = sessionSectionById[id]
        if (groupId === '' || workspaceGroupIds.has(groupId)) return groupId
        return null
      }
      const expandedMap = useStore ? (useStore(s => s.expanded) || {}) : {}
      const sessionsExpandedMap = useStore ? (useStore(s => s.sessionsExpanded) || {}) : {}
      const sessionGroupsMap = useStore ? (useStore(s => s.sessionGroups) || {}) : {}
      const prefsMap = useStore ? (useStore(s => s.prefs) || {}) : {}
      const stylingMap = useStore ? (useStore(s => s.styling) || {}) : {}
      const storedTitles = useStore ? (useStore(s => s.titles) || {}) : {}
      const storedUserTitles = useStore ? (useStore(s => s.userTitles) || {}) : {}
      // Live shortcut catalog (the shipped commands' accepted keycaps): the
      // buttons print them and the dispatcher matches them, so a rebind in
      // Settings → Shortcuts keeps working after the region replacement.
      const shortcutCatalog = typeof useShortcuts === 'function'
        ? useShortcuts(s => s)
        : (liveShortcutCatalog && typeof liveShortcutCatalog.getSnapshot === 'function' ? liveShortcutCatalog.getSnapshot() : null)
      const shortcutCatalogRef = React.useRef(null)
      shortcutCatalogRef.current = shortcutCatalog
      const compactChains = prefsMap.compactChains !== false
      const enhancedSearch = prefsMap.enhancedSearch !== false
      // Content search is on unless the user turned it off in the panel.
      const searchContent = prefsMap.searchContent !== false
      const { mode: viewMode, dir: timeDirection, sortOrder, archivedFilter } = viewStateOf(prefsMap)
      const timeSorted = viewMode === 'time'
      const automaticSort = timeSorted || sortOrder === 'latest'
      const groupedView = viewMode === 'projects' || viewMode === 'workspaces'
      // Pins are the HOST's (the shipped pin button, menu contribution and
      // "pinned" snapshot all own one list). The plugin used to keep its own
      // list; that one is now only the migration source: it is written into the
      // host pin on mount and cleared, and until that completes its ids still
      // render in the tray so a failed migration never drops a pin.
      const hostPinnedIds = useWorkspaces ? (useWorkspaces((s: any) => s.pinnedSessionIds) || []) : []
      const legacyPinnedIds = useStore ? (useStore((s: any) => s.pinned) || []) : []
      const pinnedList = React.useMemo(() => {
        const merged: string[] = []
        const seen = new Set<string>()
        for (const source of [hostPinnedIds, legacyPinnedIds] as unknown[][]) {
          for (const raw of (Array.isArray(source) ? source : [])) {
            const id = String(raw)
            if (seen.has(id)) continue
            seen.add(id)
            merged.push(id)
          }
        }
        return merged
      }, [hostPinnedIds, legacyPinnedIds])
      const statusPulse = prefsMap.statusPulse !== false
      // "Enable status dots" off: rows fall back to the host's native status
      // lights, and the tab strip drops its dots (see rows.js / tabs-strip.js).
      const statusDots = prefsMap.statusDots !== false
      // "Open sessions in a new tab" is the default: a sidebar click must not
      // cost the reader the page they had open. Turning it off restores the
      // original replace-in-place gesture; Shift always means the other one.
      const newTabOnClick = prefsMap.newTabOnClick !== false
      // "Waiting for you" overview: on by default, collapsible, and switchable
      // off for good (the × hides it, the view menu brings it back).
      const pendingOverview = prefsMap.pendingOverview !== false
      const pendingOpen = prefsMap.pendingOpen !== false
      // Archived means "put away"; the needs-you list leaves those out unless
      // the user asks for them. Independent from the tree's archive filter.
      const pendingArchived = prefsMap.pendingArchived === true
      // ---- appearance / density / badges / new-item colour (B10) ----
      const density = densityOf(prefsMap)
      // Corner marks are decoration: a dense, quiet sidebar can switch them off
      // without losing the rows themselves.
      const badges = prefsMap.badges !== false
      const autoColor = prefsMap.autoColor === true
      // Per-workspace archive filters; a workspace without an entry follows the
      // global filter chosen in the view menu / settings.
      const workspaceArchivedMap = useStore ? (useStore((s: any) => s.workspaceArchived) || {}) : {}
      const resolveArchived = (workspaceId: string | null | undefined) => archivedFilterOf(archivedFilter, workspaceArchivedMap, workspaceId)
      const workspaceArchivedOf = (workspaceId: string): ArchivedFilter | null => {
        const value = workspaceArchivedMap[workspaceId]
        return (ARCHIVED_FILTERS as readonly string[]).includes(String(value)) ? value as ArchivedFilter : null
      }
      const pinnedWorkspaceIds = useStore ? (useStore((s: any) => s.pinnedWorkspaces) || []) : []
      const pinnedWorkspaceSet = new Set<string>((pinnedWorkspaceIds as unknown[]).map(String))
      // ---- session budget (B11) ----
      // 0 means "all". The pref is the default tier for every workspace that
      // has not grown its own budget yet.
      const sessionLimitPref = Number(prefsMap.sessionLimit)
      const sessionLimitDefault = Number.isFinite(sessionLimitPref) && sessionLimitPref >= 0 ? Math.trunc(sessionLimitPref) : 5
      const sessionLimitsMap = useStore ? (useStore((s: any) => s.sessionLimits) || {}) : {}
      const sessionLimitOf = (workspaceId: string): number => {
        // "All" is an absolute choice: a workspace that once grew its own
        // budget must not keep paginating when the user asks for everything.
        if (sessionLimitDefault <= 0) return 0
        const stored = Number(sessionLimitsMap[workspaceId])
        if (Number.isFinite(stored) && stored > 0) return stored
        return sessionLimitDefault
      }
      const loadMoreSessions = (workspaceId: string, shown: number): void => {
        if (!actions || typeof actions.setSessionLimit !== 'function') return
        const step = sessionLimitDefault > 0 ? sessionLimitDefault : 5
        actions.setSessionLimit(String(workspaceId), Math.max(1, Math.trunc(shown)) + step)
      }
      const toggleWorkspacePin = (workspaceId: string): void => {
        if (actions && typeof actions.toggleWorkspacePin === 'function') actions.toggleWorkspacePin(String(workspaceId))
      }
      const archivedSet = new Set<string>(archivedSessionIds || [])
      // Same shape as the official row: the status store wins when it reports a
      // running flag, and the list snapshot covers the sessions the store has
      // not seeded yet (a subagent child is not in list.ids).
      const runningOf = (id: string) => {
        const status = statuses && typeof statuses.get === 'function' ? statuses.get(id) : undefined
        if (status && status.running !== undefined) return status.running === true
        const summary = list && list.byId ? list.byId[id] : undefined
        return !!(summary && summary.running === true)
      }
      const subCounts = React.useMemo(
        () => subagentRunningCounts(list ? list.byId : {}, statuses ? runningOf : null),
        [list ? list.byId : null, statuses],
      )
      // Pinned membership set + workspace lookup for the global pinned tray.
      const pinnedSet = new Set<string>((pinnedList as unknown[]).map(String).filter((id: string) => !archivedSet.has(id)))
      const workspaceTitleOf = (workspaceId: string) => {
        const workspace = (items || []).find((w: any) => w.workspaceId === workspaceId)
        if (!workspace) return ''
        const segs = splitTitleSegs(workspace.title)
        return segs.length > 0 ? segs[segs.length - 1] : (workspace.leaf || '')
      }

      // The status chip is a transient view of one sitting, not a preference:
      // it resets on reload instead of hiding half the tree on the next launch.
      const [stateFilter, setStateFilter] = React.useState(null)
      const [flowOpen, setFlowOpen] = React.useState(false)
      const [flowParent, setFlowParent] = React.useState('') // parent path prefill for the add-workspace flow (context menu entry)
      const [dialog, setDialog] = React.useState(null) // { kind, ... }
      const [ctx, setCtx] = React.useState(null) // context menu { kind, payload, x, y }
      const [ctxSubmenu, setCtxSubmenu] = React.useState(null)
      const [customize, setCustomize] = React.useState(null) // { kind, entryKey, name }
      const [errorText, setErrorText] = React.useState(null)
      const [drag, setDrag] = React.useState(null) // { kind: 'workspace'|'session', source, over } | null
      const [deleteAvailable, setDeleteAvailable] = React.useState(typeof deleteSession === 'function' && !checkDelete)
      const [deleting, setDeleting] = React.useState(false)
      const deletingRef = React.useRef(false)
      const [notice, setNotice] = React.useState(null)
      const ownMenuRoot = React.useRef(null)
      React.useEffect(() => {
        // The installed context-menu plugin listens at document capture. Mark
        // our rows handled at window capture, then let React open their menu.
        const ownContextMenu = (event: any) => {
          if (!event.target || typeof event.target.closest !== 'function') return
          const row = event.target.closest('[data-bw-context]')
          if (row && ownMenuRoot.current && ownMenuRoot.current.contains(row)) event.preventDefault()
        }
        window.addEventListener('contextmenu', ownContextMenu, true)
        return () => window.removeEventListener('contextmenu', ownContextMenu, true)
      }, [])
      React.useEffect(() => {
        if (!ctx || ctx.kind !== 'session' || typeof checkDelete !== 'function') return
        let alive = true
        Promise.resolve().then(checkDelete).then(available => { if (alive) setDeleteAvailable(available === true) }).catch(() => { if (alive) setDeleteAvailable(false) })
        return () => { alive = false }
      }, [ctx, checkDelete])
      React.useEffect(() => {
        if (!notice) return
        const timer = setTimeout(() => setNotice(null), 2500)
        return () => clearTimeout(timer)
      }, [notice])
      // Workspace drags arm their state one frame LATE (see workspaceDragEvents):
      // arming synchronously re-renders during the dragstart dispatch, the chain
      // expansion inserts rows above the drag source, the cursor leaves the
      // source element, and Chromium cancels the whole gesture. dragEnd clears
      // the timer so a same-tick cancel never leaves a ghost drag behind.
      const wsDragArmTimer = React.useRef(null)
      // User-driven renames funnel through here. The title's OWNER is what
      // decides whether its "/" reads as a hierarchy: an automatic title is
      // one sentence, so recording the rename keeps that row splittable even
      // before the host route answers (and after a restart).
      const renameByUser = (sessionId: string, title: string) => {
        const result = renameSession(sessionId, title)
        if (actions && typeof actions.rememberUserTitle === 'function') actions.rememberUserTitle(String(sessionId), title)
        if (actions && typeof actions.rememberTitle === 'function') actions.rememberTitle(String(sessionId), title)
        return result
      }

      /**
       * One-time pin migration: the plugin used to keep its own pin list (the
       * tray was plugin-only). Pins are the shipped feature now — the row
       * button, the menu contribution and the pinned snapshot all read the
       * host list — so every legacy pin is written into the host once and its
       * store entry removed. A pin the host refuses stays in the store and is
       * retried on the next mount; a pin whose session no longer exists is
       * simply dropped. Runs only after the first authoritative snapshot.
       */
      const pinMigratedRef = React.useRef(false)
      React.useEffect(() => {
        if (pinMigratedRef.current) return
        if (typeof pinSession !== 'function') { pinMigratedRef.current = true; return }
        if (!list || !list.byId || phase === 'pending') return
        pinMigratedRef.current = true
        const legacy = (Array.isArray(legacyPinnedIds) ? legacyPinnedIds : []).map(String)
        if (legacy.length === 0) return
        const known = new Set((Array.isArray(hostPinnedIds) ? hostPinnedIds : []).map(String))
        void (async () => {
          for (const id of legacy) {
            if (known.has(id) || !list.byId[id]) { actions.togglePin(id); continue }
            try {
              await pinSession(id)
              actions.togglePin(id)
            } catch {
              // Keep it: the tray still shows it and the next mount retries.
            }
          }
        })()
      }, [list, phase, legacyPinnedIds, hostPinnedIds, pinSession, actions])
      const now = Date.now()
      React.useEffect(() => {
        if (wsDragArmTimer.current !== null) { clearTimeout(wsDragArmTimer.current); wsDragArmTimer.current = null }
        setDrag(null)
        return () => { if (wsDragArmTimer.current !== null) clearTimeout(wsDragArmTimer.current) }
      }, [viewMode, sortOrder, archivedFilter])

      const fail = (text: any) => { setFlowOpen(false); setDialog(null); setNotice(null); setErrorText(String(text || 'unknown error')) }

      // Pins are the HOST's (see the migration above): every pin toggle —
      // row button, fallback menu entry — writes the host pin, so the tray,
      // the shipped pin button (where it renders) and the shipped menu
      // contribution all read one state.
      const hostPinToggle = typeof pinSession === 'function' && typeof unpinSession === 'function'
        ? (id: string) => {
          const key = String(id)
          Promise.resolve(pinnedSet.has(key) ? unpinSession(key) : pinSession(key))
            .catch((error: unknown) => fail(messageOf(error)))
        }
        : undefined

      const styleEntry = (key: string) => stylingMap[key] || null
      const rowStyleOf = (key: string) => {
        const entry = styleEntry(key)
        if (!entry) return null
        const stroke = entry.stroke === true
        const color = entry.color || ''
        const glow = Number(entry.glow) || 0
        const weight = Number(entry.weight) || 0
        const shadow = entry.shadow === true
        const shadows = []
        if (glow > 0 && color !== '') shadows.push('0 0 ' + glow + 'px ' + color)
        if (shadow) shadows.push('1px 1px 2px rgba(0,0,0,.85)')
        // Stroke alone is a legitimate style (legibility over a bright
        // wallpaper), so the row keeps a style object even without a colour.
        if (color === '' && !stroke && weight === 0 && shadows.length === 0) return null
        return {
          color: color !== '' ? color : undefined,
          fontWeight: weight > 0 ? weight : undefined,
          textShadow: shadows.length > 0 ? shadows.join(',') : undefined,
          WebkitTextStroke: stroke ? '0.7px rgba(0,0,0,.85)' : undefined,
          paintOrder: stroke ? 'stroke fill' : undefined,
        }
      }
      const keyOf = (kind: string, payload: any) => {
        if (kind === 'folder') return 'folder:' + payload.path
        if (kind === 'workspace') return 'workspace:' + payload.workspaceId
        if (kind === 'session') return 'session:' + payload.id
        if (kind === 'sgroup') return 'sgroup:' + payload.workspaceId + '|' + payload.path
        return String(kind)
      }

      // accounted: ids bound to some workspace (host membership); their
      // workspace id doubles as tray provenance. All rows build through
      // sessionRowOf so visibility, translations, and derived flags stay
      // identical across the tree, the ungrouped area, and the pinned tray.
      // Derived once per render; the destructuring keeps every downstream name
      // ---- title ownership: only a user rename defines "/" levels ----
      //
      // The list snapshot carries the title text but not its owner, so the
      // plugin remembers the renames it performs and asks the host half about
      // the rest (the persisted session/title record knows every owner,
      // including renames made through the shipped menu or another window).
      const titleRows = React.useMemo(() => {
        const out: Array<{ id: string; title?: string; displayTitle?: string }> = []
        const byId = (list && list.byId) || {}
        for (const id of Object.keys(byId)) {
          const summary = byId[id]
          // A blank row's label is localized, not a stored title: it owns no
          // hierarchy and must not be remembered as one.
          if (!summary || summary.blank) continue
          out.push({ id, title: summary.title, displayTitle: summary.displayTitle })
        }
        return out
      }, [list])
      const [titleTick, setTitleTick] = React.useState(0)
      React.useEffect(() => {
        if (titleSourceRouteUnavailable) return
        const pending = pendingTitleSourceIds(titleSourceCache, titleRows)
          .filter(id => !titleSourceInflight.has(id))
        if (pending.length === 0) return
        // The answer describes the title that was on screen when the request
        // left; the cache keeps that pairing so a later rename asks again.
        const askedTitles = new Map<string, string>()
        for (const row of titleRows) if (row.id) askedTitles.set(row.id, titleTextOf(row))
        // The host route answers at most 200 ids per call; send the rest in
        // their own requests instead of dropping them.
        const chunks: string[][] = []
        for (let index = 0; index < pending.length; index += 200) chunks.push(pending.slice(index, index + 200))
        for (const id of pending) titleSourceInflight.add(id)
        const settle = (): void => { for (const id of pending) titleSourceInflight.delete(id) }
        let cancelled = false
        void Promise.all(chunks.map(chunk => requestTitleSources(chunk)))
          .then((answers) => {
            settle()
            if (cancelled) return
            // null = the route is not mounted (older host half): keep the
            // shipped split-everything behaviour. A mounted route answering
            // nothing is an ordinary 'unknown', not a reason to degrade.
            if (answers.some(answer => answer === null)) { titleSourceRouteUnavailable = true; return }
            let changed = false
            for (let index = 0; index < answers.length; index += 1) {
              const answer = answers[index]
              if (answer === null || answer === undefined) continue
              if (mergeTitleSources(titleSourceCache, answer, chunks[index], id => askedTitles.get(id) || '')) changed = true
            }
            if (changed) setTitleTick((tick: number) => tick + 1)
          })
          .catch(() => { settle(); /* the shipped behaviour stays; a later mount retries */ })
        return () => { cancelled = true }
      }, [titleRows])
      // Title memory: the last real title survives a restart, so a cold row
      // whose block omitted the title keeps its label instead of going unnamed.
      React.useEffect(() => {
        if (!actions || typeof actions.rememberTitle !== 'function') return
        for (const row of titleRows) {
          const title = titleTextOf(row)
          if (title === '' || storedTitles[row.id] === title) continue
          actions.rememberTitle(row.id, title)
        }
        // Sessions removed since the last run stop being remembered. The id
        // must be missing from TWO consecutive authoritative snapshots: a list
        // that briefly reloads partial must not wipe a cold row's only label.
        if (phase !== 'ready' || !list || !Array.isArray(list.ids) || list.ids.length === 0) return
        if (typeof actions.forgetTitles !== 'function') return
        const stale = staleTitleIds(storedTitles, titleRows)
        const live = new Set((titleRows as Array<{ id: string }>).map(row => row.id))
        for (const id of Array.from(missingTitleIds.keys())) if (live.has(id)) missingTitleIds.delete(id)
        const gone: string[] = []
        for (const id of stale) {
          const seen = (missingTitleIds.get(id) || 0) + 1
          if (seen >= 2) gone.push(id)
          else missingTitleIds.set(id, seen)
        }
        if (gone.length === 0) return
        for (const id of gone) missingTitleIds.delete(id)
        actions.forgetTitles(gone)
      }, [titleRows, storedTitles, actions, phase, list])
      // A remembered rename wins over a stale host answer; an unanswered row
      // stays permissive, so nothing flickers flat while the request is out.
      const userTitleIds = userTitleIdsOf(storedUserTitles, titleRows)
      for (const row of titleRows) {
        if (userTitleIds.has(row.id)) continue
        if (titleSourceCache.get(row.id)?.kind !== 'auto') userTitleIds.add(row.id)
      }
      void titleTick
      // Open this plugin's search overlay (dismissing any foreign search modal
      // such as dsh-claude-style so two overlays never stack), or forward to
      // an external search trigger when the user turned off enhancedSearch.
      const openOwnSearch = React.useCallback(() => {
        if (typeof document !== 'undefined') {
          try {
            const foreignClose = document.querySelector<HTMLElement>('.dsh-claude-search-close')
            if (foreignClose) foreignClose.click()
          } catch { /* ignore */ }
        }
        searchHost.show()
      }, [])
      const openExternalSearch = React.useCallback(() => {
        if (typeof document !== 'undefined') {
          try {
            const claudeBtn = document.querySelector('.dsh-claude-search-trigger-icon')?.closest('button') as HTMLElement | null
            if (claudeBtn) { claudeBtn.click(); return }
          } catch { /* ignore */ }
        }
        setNotice(t('settings.enhancedSearch.disabledNotice'))
      }, [t])
      const openSearchAction = enhancedSearch ? openOwnSearch : openExternalSearch

      React.useEffect(() => {
        if (!enhancedSearch) searchHost.hide()
      }, [enhancedSearch])

      // The three shipped commands (⌘K search / ⌘O add workspace / ⌘N new
      // session) are registered against the browser this plugin replaces, so
      // their requests land in a store nothing reads. Dispatch them here — in
      // the capture phase, so the shipped handler does not also fire (⌘N would
      // otherwise open two Sessions) — and match the LIVE binding, so a rebind
      // in Settings → Shortcuts keeps working. When `enhancedSearch` is off,
      // omit `search` so ⌘K / Ctrl+K passes through to the host or another plugin.
      React.useEffect(() => installShortcutDispatch(() => (
        liveShortcutCatalog && typeof liveShortcutCatalog.getSnapshot === 'function'
          ? liveShortcutCatalog.getSnapshot()
          : shortcutCatalogRef.current
      ), {
        ...(enhancedSearch ? { search: openOwnSearch } : {}),
        add: () => { setFlowParent(''); setFlowOpen(true) },
        newSession: () => { if (typeof startSession === 'function') startSession() },
      }, {
        // The host's own modal selector, so a dialog/menu blocks the command
        // exactly as it does for the shipped browser.
        modalSelector: ui && typeof ui.modalSelector === 'string' ? ui.modalSelector : undefined,
        // Native gestures are replayed per accepted revision; a rebind must not
        // leave the old key live.
        readRevision: () => {
          const config = liveShortcutsService && liveShortcutsService.config
          const snapshot = config && typeof config.getSnapshot === 'function' ? config.getSnapshot() : undefined
          return snapshot && typeof snapshot.revision === 'string' ? snapshot.revision : undefined
        },
      }), [startSession, enhancedSearch, openOwnSearch])
      const shortcutHint = (id: string): string => shortcutHintOf(shortcutCatalog, id)

      // unchanged, so the rest of this component reads as before.
      const {
        accounted, workspaceIndexOf, sessionRowOf, stateOfRow, stateCounts, pendingRows, rowsCounts, ungrouped,
        sectionedSessions, visibleItems, pinnedWorkspaceRows, workspaceRecency, recency, projectItems, tree,
        sessionsOf, nodePulseOf, wsPulseOf, wsAllPulseOf, nodeCountsOf, wsAllCountsOf, wsCountsOf,
        folderPulseOf, folderCountsOf, folderCountsShown, nodeCountsShown,
        folderExpanded, sessionsOpenOf, sessionGroupOpen,
      } = createBrowserModel({
        items, list, archivedSet, archivedFilter, subCounts, pending, statuses, t,
        sessionSectionOf, drag, sortOrder, viewMode, storeFolders, compactChains,
        workspaceGroupOf, statusPulse, stateFilter, pendingArchived, expandedMap, sessionsExpandedMap, sessionGroupsMap,
        userTitleIds: titleSourceRouteUnavailable ? undefined : userTitleIds,
        titleMemory: storedTitles,
        resolveArchived,
        hasArchivedOverride: (workspaceId: string) => Object.prototype.hasOwnProperty.call(workspaceArchivedMap, workspaceId),
        pinnedWorkspaces: pinnedWorkspaceIds,
      })


      // Search overlay candidates: every visible session with its workspace
      // label, shared by the local title matches and the content-hit merge.
      const searchLimit = Number(searchResultLimit) > 0 ? Number(searchResultLimit) : 20
      const searchRows: SearchCandidate[] = React.useMemo(() => {
        // The label resolver lives inside the memo so the row list only rebuilds
        // when a source snapshot changes (workspace titles arrive with items).
        const workspaceLabelOf = (id: string): string => {
          const workspaceId = workspaceIndexOf.get(id)
          return workspaceId !== undefined ? workspaceTitleOf(workspaceId) : ''
        }
        const workspaceFullOf = (id: string): string => {
          const workspaceId = workspaceIndexOf.get(id)
          if (workspaceId === undefined) return ''
          const workspace = (items || []).find((w: any) => w.workspaceId === workspaceId)
          return workspace && typeof workspace.title === 'string' ? workspace.title : ''
        }
        const currentId = currentSessionIdOf(list)
        return searchCandidates(list, workspaceLabelOf).filter((row) => {
          const archived = archivedSet.has(row.id)
          // Search follows each session's effective archive filter (a
          // workspace may override the global one): 'only' keeps archived
          // rows, 'show' keeps both, 'hide' drops archived.
          const filter = resolveArchived(workspaceIndexOf.get(row.id))
          if (filter === 'only') return archived
          if (filter === 'show') return true
          return !archived
        }).map((row) => {
          const full = workspaceFullOf(row.id)
          const archived = archivedSet.has(row.id)
          const isCurrent = currentId !== null && row.id === currentId
          const sRow = sessionRowOf(row.id)
          const status = !archived && sRow ? stateOfRow(sRow) : null
          if (!archived && !isCurrent && !status && (full === '' || full === row.workspace)) return row
          return {
            ...row,
            ...(archived ? { archived: true } : {}),
            ...(isCurrent ? { isCurrent: true } : {}),
            ...(status ? { status } : {}),
            ...(full !== '' && full !== row.workspace ? { workspaceFull: full } : {}),
          }
        })
      }, [list, items, archivedSessionIds, archivedFilter, workspaceArchivedMap, statuses, pending])

      // The panel's content switch writes the same store preference the rest of
      // the sidebar uses; the memo keeps one identity for the bridge publish.
      const setSearchContent = React.useMemo(() => (next: boolean) => {
        if (actions && typeof actions.setPref === 'function') actions.setPref('searchContent', next)
      }, [actions])

      // Search also offers the plugin's own settings and quick actions: the
      // same verbs live in menus and the settings page, and a user who types
      // "density" should land on it instead of a session title. Labels come
      // from the dictionary so both locales match the surfaces above.
      const commands: SearchCommand[] = React.useMemo(() => {
        const setPrefSafe = (key: string, value: unknown): void => {
          if (actions && typeof actions.setPref === 'function') actions.setPref(key, value)
        }
        const stateHint = (on: boolean): string => (on ? t('settings.on') : t('settings.off'))
        const list: SearchCommand[] = VIEW_MODES.map(mode => ({
          id: 'view-' + mode,
          label: t('view.' + mode),
          hint: viewMode === mode ? t('settings.on') : undefined,
          keywords: 'view group layout 视图 分组 布局 排列',
          run: () => { if (actions && typeof actions.setViewMode === 'function') actions.setViewMode(mode) },
        }))
        list.push(
          {
            id: 'sort-manual', label: t('view.sort.manual'), hint: sortOrder === 'manual' ? t('settings.on') : undefined,
            keywords: 'sort order manual 排序 手动',
            run: () => { if (actions && typeof actions.setSortOrder === 'function') actions.setSortOrder('manual') },
          },
          {
            id: 'sort-latest', label: t('view.sort.latest'), hint: sortOrder === 'latest' ? t('settings.on') : undefined,
            keywords: 'sort order latest recent 排序 最近 更新',
            run: () => { if (actions && typeof actions.setSortOrder === 'function') actions.setSortOrder('latest') },
          },
        )
        if (viewMode === 'time') {
          list.push(
            { id: 'time-latest', label: t('view.time.latest'), hint: timeDirection === 'latest' ? t('settings.on') : undefined, keywords: 'time 时间 最新', run: () => { if (actions && typeof actions.setTimeDirection === 'function') actions.setTimeDirection('latest') } },
            { id: 'time-oldest', label: t('view.time.oldest'), hint: timeDirection === 'oldest' ? t('settings.on') : undefined, keywords: 'time 时间 最旧', run: () => { if (actions && typeof actions.setTimeDirection === 'function') actions.setTimeDirection('oldest') } },
          )
        }
        for (const filter of ARCHIVED_FILTERS) {
          list.push({
            id: 'filter-' + filter,
            label: t('view.filter.' + filter),
            hint: archivedFilter === filter ? t('settings.on') : undefined,
            keywords: 'archive filter 归档 筛选',
            run: () => { if (actions && typeof actions.setArchivedFilter === 'function') actions.setArchivedFilter(filter) },
          })
        }
        list.push(
          {
            id: 'toggle-pending', label: t('view.pending'), hint: stateHint(pendingOverview),
            keywords: 'pending needs you 待处理 概览',
            run: () => setPrefSafe('pendingOverview', !pendingOverview),
          },
        )
        for (const mode of ['comfortable', 'compact', 'dense'] as const) {
          list.push({
            id: 'density-' + mode,
            label: t('settings.density') + ' · ' + t('settings.density.' + mode),
            hint: density === mode ? t('settings.on') : undefined,
            keywords: 'density row height 密度 行高 紧凑 外观 appearance',
            run: () => setPrefSafe('density', mode),
          })
        }
        list.push(
          { id: 'toggle-enhanced-search', label: t('settings.enhancedSearch'), hint: stateHint(enhancedSearch), keywords: 'search claude-style conflict 搜索 面板 冲突 关闭', run: () => setPrefSafe('enhancedSearch', !enhancedSearch) },
          { id: 'toggle-badges', label: t('settings.badges'), hint: stateHint(badges), keywords: 'badge mark 角标 标记', run: () => setPrefSafe('badges', !badges) },
          { id: 'toggle-autocolor', label: t('settings.autoColor'), hint: stateHint(autoColor), keywords: 'color auto colour 配色 颜色 新增', run: () => setPrefSafe('autoColor', !autoColor) },
          { id: 'add-workspace', label: t('add'), keywords: 'add workspace 添加 工作区', run: () => { setFlowParent(''); setFlowOpen(true) } },
          { id: 'new-session', label: t('session.new'), keywords: 'new chat session 新建 会话', run: () => { if (typeof startSession === 'function') startSession() } },
        )
        if (typeof refreshPage === 'function') list.push({ id: 'refresh-page', label: t('menu.refresh'), keywords: 'reload refresh 刷新 重载', run: () => refreshPage() })
        return list
      }, [actions, t, viewMode, sortOrder, timeDirection, archivedFilter, pendingOverview, density, enhancedSearch, badges, autoColor, startSession, refreshPage])

      // Reveal the opened session row in the sidebar (#43): expand ancestor
      // folders & workspace, raise the workspace's session cap if needed, and
      // scroll the mounted row into view once rendered.
      const pendingRevealRef = React.useRef(null as string | null)
      const [revealTick, setRevealTick] = React.useState(0)
      const revealSidebarSession = React.useCallback((sessionId: string) => {
        const sid = String(sessionId)
        const workspaceId = workspaceIndexOf.get(sid)
        if (workspaceId !== undefined && actions) {
          const workspace = (items || []).find((w: any) => w.workspaceId === workspaceId)
          if (workspace && typeof workspace.title === 'string' && typeof actions.setExpanded === 'function') {
            const segs = splitTitleSegs(workspace.title)
            for (let i = 1; i < segs.length; i += 1) {
              actions.setExpanded(segs.slice(0, i).join('/'), true)
            }
          }
          if (typeof actions.setSessionsExpanded === 'function') {
            actions.setSessionsExpanded(String(workspaceId), true)
          }
          if (workspace && sessionLimitDefault > 0 && typeof actions.setSessionLimit === 'function') {
            const listInWs = sessionsOf(workspace)
            const idx = listInWs.findIndex((row: any) => String(row.id) === sid)
            const currentCap = sessionLimitOf(workspaceId)
            if (idx >= 0 && currentCap > 0 && idx >= currentCap) {
              actions.setSessionLimit(String(workspaceId), idx + 1)
            }
          }
        }
        pendingRevealRef.current = sid
        setRevealTick((tick: number) => tick + 1)
      }, [workspaceIndexOf, items, actions, sessionLimitDefault, sessionsOf, sessionLimitOf])

      React.useEffect(() => {
        const sid = pendingRevealRef.current
        if (!sid || typeof document === 'undefined') return undefined
        let cancelled = false
        const timer = setTimeout(() => {
          if (cancelled || pendingRevealRef.current !== sid) return
          const rows = Array.from(document.querySelectorAll('[data-bw-session-id]'))
          const target = rows.find((el) => el.getAttribute('data-bw-session-id') === sid)
          if (target && typeof (target as HTMLElement).scrollIntoView === 'function') {
            try { (target as HTMLElement).scrollIntoView({ block: 'nearest', behavior: 'smooth' }) } catch { /* ignore */ }
          }
          pendingRevealRef.current = null
        }, 60)
        return () => { cancelled = true; clearTimeout(timer) }
      }, [revealTick])

      const onSearchOpen = React.useCallback((sessionId: string) => {
        revealSidebarSession(sessionId)
        if (typeof open === 'function') open(sessionId)
      }, [open, revealSidebarSession])

      // Jump to a matched passage: the panel closes itself; the sidebar opens
      // the session and, once the conversation is on screen, tries to locate
      // the passage in the rendered transcript (see ui/search-jump). A miss is
      // reported instead of silently pretending the jump worked.
      const pendingJumpRef = React.useRef(null as { sessionId: string; needle: string; seq: number } | null)
      // A jump to the session already on screen does not change the list, so
      // the effect below needs its own tick to fire for it.
      const [jumpTick, setJumpTick] = React.useState(0)
      const onJump = React.useCallback((sessionId: string, hit: SearchHit, query: string) => {
        pendingJumpRef.current = { sessionId: String(sessionId), needle: String(query || hit.snippet || ''), seq: Number(hit.seq) || 0 }
        setJumpTick((tick: number) => tick + 1)
        revealSidebarSession(sessionId)
        if (typeof open === 'function') open(sessionId)
      }, [open, revealSidebarSession])
      React.useEffect(() => {
        const target = pendingJumpRef.current
        if (target === null) return undefined
        if (currentSessionIdOf(list) !== target.sessionId) return undefined
        let cancelled = false
        const timer = setTimeout(() => {
          locateAndFlash(target.needle, { seq: target.seq }).then((found) => {
            if (cancelled) return
            pendingJumpRef.current = null
            if (!found) setNotice(t('search.jumpMissed'))
          }).catch(() => { if (!cancelled) pendingJumpRef.current = null })
        }, 320)
        return () => { cancelled = true; clearTimeout(timer) }
      }, [list, t, jumpTick])

      const onSearchArchivedNotice = React.useCallback(() => {
        setNotice(t('search.archivedNotOpenable'))
      }, [t])
      const onSearchUnarchive = React.useMemo(() => (
        typeof unarchiveSession === 'function'
          ? (sessionId: string) => unarchiveSession(sessionId)
          : null
      ), [unarchiveSession])

      // Multi-entity command palette items (projects, shortcuts, plugins, skills)
      // and quick actions for the empty-query state, probing optional DSH host
      // services gracefully so older/minimal hosts degrade without errors.
      const [asyncPalette, setAsyncPalette] = React.useState([] as SearchPaletteItem[])
      const slotStoreOf = (slotName: string, id?: string): any => {
        if (!liveSlotsService || typeof liveSlotsService.entries !== 'function') return null
        try {
          const entries = liveSlotsService.entries(slotName) || []
          for (const entry of entries) {
            if (id !== undefined && entry?.options?.id !== id) continue
            if (entry && entry.store && typeof entry.store.create === 'function') return entry.store.create()
          }
        } catch { /* optional slot */ }
        return null
      }
      const openShortcutsOverlay = (queryText: string): void => {
        const store = slotStoreOf('shell.overlay', 'shortcuts')
        if (!store || !store.actions) return
        if (typeof store.actions.open === 'function') store.actions.open()
        if (queryText && typeof store.actions.search === 'function') store.actions.search(queryText)
      }
      const shortcutKeysOf = (id: string): readonly string[] | undefined => {
        const rows = liveShortcutCatalog && typeof liveShortcutCatalog.getSnapshot === 'function'
          ? liveShortcutCatalog.getSnapshot()
          : shortcutCatalogRef.current
        if (!Array.isArray(rows)) return undefined
        for (const row of rows) {
          if (row && row.id === id && Array.isArray(row.keys) && row.keys.length > 0) return row.keys
        }
        return undefined
      }

      // Refresh async plugins & skills once each time the search panel opens.
      const paletteOpenRef = React.useRef(false)
      React.useEffect(() => searchHost.subscribe(() => {
        const isOpen = searchHost.state().open
        if (!isOpen) { paletteOpenRef.current = false; return }
        if (paletteOpenRef.current || !liveHostCtx) return
        paletteOpenRef.current = true
        let cancelled = false
        const next: SearchPaletteItem[] = []
        const tasks: Array<Promise<void>> = []

        // Resolve a Typert Remote namespace from Cordis: DSH registers services as
        // `remote:<namespace>` (colon) and mirrors them onto `ctx.remote.<namespace>`.
        // Keep the legacy dot-key probe as a fallback for older/custom shims.
        const remoteOf = (namespace: string): any => {
          const keyed = liveHostCtx.get('remote:' + namespace)
          if (keyed) return keyed
          const root = liveHostCtx.get('remote')
          if (root && root[namespace]) return root[namespace]
          return liveHostCtx.get('remote.' + namespace)
        }

        // Plugins: DSH exposes `pluginNavigation`, `remote:pluginInventory`, and `remote:pluginManager`.
        try {
          const nav = liveHostCtx.get('pluginNavigation')
          const inv = remoteOf('pluginInventory')
          const pm = remoteOf('pluginManager') || liveHostCtx.get('pluginManager')
          if (nav && typeof nav.openBundle === 'function' && pm && typeof pm.listBundles === 'function') {
            const localeSvc = liveHostCtx.get('locale')
            const resolveText = (value: unknown): string => {
              if (typeof value === 'string') return value
              if (localeSvc && typeof localeSvc.resolveText === 'function') {
                const resolved = localeSvc.resolveText(value)
                if (typeof resolved === 'string') return resolved
              }
              return ''
            }
            const loadBundles = inv && typeof inv.list === 'function'
              ? Promise.resolve(inv.list()).then((invRes: any) => {
                if (!invRes?.ok || invRes?.value?.managementAvailable !== true) return []
                return Promise.resolve(pm.listBundles({})).then((res: any) => (res?.ok && Array.isArray(res.value) ? res.value : []))
              })
              : Promise.resolve(pm.listBundles({})).then((res: any) => (res?.ok && Array.isArray(res.value) ? res.value : Array.isArray(res) ? res : []))
            tasks.push(loadBundles.then((bundles: any[]) => {
              if (cancelled || !Array.isArray(bundles)) return
              const sorted = bundles
                .filter((b: any) => b && typeof b.name === 'string' && b.error === undefined)
                .slice()
                .sort((a: any, b: any) => {
                  const sa = a.name.includes('/') ? a.name.slice(a.name.lastIndexOf('/') + 1) : a.name
                  const sb = b.name.includes('/') ? b.name.slice(b.name.lastIndexOf('/') + 1) : b.name
                  return sa.localeCompare(sb)
                })
              for (const b of sorted) {
                const shortName = b.name.includes('/') ? b.name.slice(b.name.lastIndexOf('/') + 1) : b.name
                const title = (b.meta && resolveText(b.meta.title)) || shortName
                const detail = (b.meta && resolveText(b.meta.description)) || (typeof b.description === 'string' ? b.description : '')
                next.push({
                  id: 'plugin:' + b.name,
                  category: 'plugin',
                  title,
                  detail,
                  keywords: b.name,
                  run: () => { nav.openBundle(b.name) },
                })
              }
            }).catch(() => { /* ignore */ }))
          }
        } catch { /* optional service */ }

        // Skills for current open session: DSH exposes `remote:skills`.
        try {
          const curId = currentSessionIdOf(list)
          const remoteSkills = remoteOf('skills') || liveHostCtx.get('remoteSkills') || liveHostCtx.get('skills')
          if (curId && remoteSkills && typeof remoteSkills.list === 'function') {
            tasks.push(Promise.resolve(remoteSkills.list({ sessionId: curId })).then((res: any) => {
              if (cancelled) return
              const skills = Array.isArray(res?.value?.skills) ? res.value.skills : Array.isArray(res?.skills) ? res.skills : []
              for (const skill of skills) {
                if (!skill || typeof skill.name !== 'string') continue
                next.push({
                  id: 'skill:' + skill.name,
                  category: 'skill',
                  title: '/' + skill.name,
                  detail: typeof skill.description === 'string' ? skill.description : '',
                  keywords: skill.name,
                  run: () => {
                    try {
                      const binding = liveSessionsService && typeof liveSessionsService.binding === 'function' ? liveSessionsService.binding(curId) : null
                      const conv = binding && binding.ctx && typeof binding.ctx.get === 'function' ? binding.ctx.get('conversation') : liveHostCtx.get('conversation')
                      const input = conv && conv.input && typeof conv.input.for === 'function' && binding ? conv.input.for(binding.ctx) : null
                      if (input && typeof input.setDraft === 'function') {
                        const draft = input.state && typeof input.state.getSnapshot === 'function' ? String(input.state.getSnapshot().draft || '') : ''
                        input.setDraft('/' + skill.name + ' ' + draft.replace(/^\s+/, ''))
                        if (typeof input.focus === 'function') input.focus()
                      }
                    } catch { /* best effort */ }
                  },
                })
              }
            }).catch(() => { /* ignore */ }))
          }
        } catch { /* optional service */ }

        if (tasks.length > 0) {
          Promise.all(tasks).then(() => { if (!cancelled) setAsyncPalette(next) })
        }
        return () => { cancelled = true }
      }), [list])

      const paletteItems: SearchPaletteItem[] = React.useMemo(() => {
        const out: SearchPaletteItem[] = []
        // Projects
        for (const ws of (items || []) as Array<{ workspaceId?: string; title?: string; path?: string }>) {
          if (!ws || !ws.workspaceId) continue
          const wsId = String(ws.workspaceId)
          out.push({
            id: 'project:' + wsId,
            category: 'project',
            title: String(ws.title || wsId),
            detail: typeof ws.path === 'string' ? ws.path : '',
            keywords: typeof ws.path === 'string' ? ws.path : '',
            run: () => { if (typeof startSession === 'function') startSession(wsId) },
          })
        }
        // Async plugins & skills
        for (const item of asyncPalette) out.push(item)
        // Shortcuts
        const seenShortcuts = new Set<string>()
        const collectShortcuts = (rows: any): void => {
          if (!Array.isArray(rows)) return
          for (const row of rows) {
            if (!row || typeof row.id !== 'string' || seenShortcuts.has(row.id)) continue
            const label = typeof row.label === 'string' ? row.label : ''
            if (label === '') continue
            seenShortcuts.add(row.id)
            out.push({
              id: 'shortcut:' + row.id,
              category: 'shortcut',
              title: label,
              keys: Array.isArray(row.keys) ? row.keys : undefined,
              keywords: Array.isArray(row.aliases) ? row.aliases.join(' ') : row.id,
              run: () => openShortcutsOverlay(label),
            })
          }
        }
        if (liveShortcutsService) {
          collectShortcuts(liveShortcutsService.catalog && typeof liveShortcutsService.catalog.getSnapshot === 'function' ? liveShortcutsService.catalog.getSnapshot() : null)
          collectShortcuts(liveShortcutsService.fixedCatalog && typeof liveShortcutsService.fixedCatalog.getSnapshot === 'function' ? liveShortcutsService.fixedCatalog.getSnapshot() : null)
        }
        return out
      }, [items, asyncPalette, startSession, shortcutCatalog])

      const quickActions: SearchCommand[] = React.useMemo(() => {
        const listOut: SearchCommand[] = []
        if (typeof startSession === 'function') {
          listOut.push({
            id: 'quick-new-session',
            label: t('session.new'),
            keys: shortcutKeysOf('session.new'),
            run: () => startSession(),
          })
        }
        listOut.push({
          id: 'quick-add-workspace',
          label: t('add'),
          keys: shortcutKeysOf('workspace.add'),
          run: () => { setFlowParent(''); setFlowOpen(true) },
        })
        const layoutSvc = liveHostCtx && typeof liveHostCtx.get === 'function' ? liveHostCtx.get('layout') : null
        if (layoutSvc && typeof layoutSvc.selectPanel === 'function') {
          listOut.push({
            id: 'quick-plugins',
            label: t('search.action.plugins'),
            run: () => layoutSvc.selectPanel('plugins'),
          })
        }
        if (slotStoreOf('sidebar.settings') !== null) {
          listOut.push({
            id: 'quick-settings',
            label: t('search.action.settings'),
            keys: shortcutKeysOf('settings.open'),
            run: () => { slotStoreOf('sidebar.settings')?.actions?.open?.() },
          })
        }
        if (slotStoreOf('shell.overlay', 'shortcuts') !== null) {
          listOut.push({
            id: 'quick-shortcuts',
            label: t('search.action.shortcuts'),
            keys: shortcutKeysOf('shortcuts.open'),
            run: () => openShortcutsOverlay(''),
          })
        }
        return listOut
      }, [startSession, t, shortcutCatalog])

      // Publish into the bridge the shell.overlay seat reads: the panel lives
      // outside the sidebar's fixed-position container, so it cannot hold the
      // sidebar's React state directly.
      React.useEffect(() => {
        searchHost.publish({
          candidates: searchRows,
          limit: searchLimit,
          searchSessions: typeof searchSessions === 'function' ? searchSessions : null,
          contentEnabled: searchContent,
          setContentEnabled: setSearchContent,
          openSession: onSearchOpen,
          commands,
          paletteItems,
          quickActions,
          onJump,
          onUnarchive: onSearchUnarchive,
          canUnarchive: onSearchUnarchive === null ? null : () => true,
          onArchivedNotice: onSearchArchivedNotice,
          t,
        })
      }, [searchRows, searchLimit, searchSessions, searchContent, setSearchContent, onSearchOpen, commands, paletteItems, quickActions, onJump, onSearchUnarchive, onSearchArchivedNotice, t])

      // Highest-priority status across a whole session subtree (groups + rows).

      // The tab strip lives in the conversation header but must open the very
      // same session menu the sidebar rows do, so the opener is published here.
      // (The strip itself keeps the tab list in sync with the session on screen:
      // the shell records it as a mainView retention, which the header sees
      // through its own session-store hook, so this seat only bridges the menu.)
      React.useEffect(() => {
        if (!tabsHost) return undefined
        const host = tabsHost as { openSessionMenu: ((sessionId: string, event: any) => void) | null }
        host.openSessionMenu = (sessionId: string, event: any) => {
          const summary = list && list.byId ? list.byId[sessionId] : undefined
          if (!summary) return
          openCtx('session', summary, event)
        }
        return () => { host.openSessionMenu = null }
      }, [list])

      const openCtx = (kind: string, payload: any, e: any) => {
        if (e) e.preventDefault()
        // Session rows hand their menu to the shipped popup: it is the one
        // surface that renders the shipped actions, every other plugin's
        // contributions, and the legacy `sidebar.workspaces.session.menu.item`
        // entries. This plugin's own Session actions are a contribution there
        // (session-menu.ts), so nothing moves out of reach.
        if (kind === 'session' && typeof openSessionMenu === 'function' && payload) {
          const displayTitle = String(payload.leaf || payload.title || '')
          if (openSessionMenu(String(payload.id), displayTitle, { x: e.clientX, y: e.clientY })) {
            setCtxSubmenu(null)
            setCtx(null)
            return
          }
        }
        setCtxSubmenu(null)
        setCtx({ kind, payload, x: e.clientX, y: e.clientY })
      }

      const {
        assignSessionSection, assignWorkspaceGroup, copySessionText, findTreeNode, submitFolderDelete, submitFolderNew, submitFolderRename, submitSessionDelete, submitSessionGroupRename, submitSessionRename, submitWorkspaceDelete, submitWorkspaceGroup, submitWorkspaceRename
      } = createActions({
        actions, deleteSession, deleteWorkspace, deletingRef, fail, items, list, pinnedList, refreshSessions, renameByUser, renameWorkspace, sessionsOf, setDeleting, setDialog, setErrorText, setNotice, storeFolders, t, tree, workspaceGroupIds, workspaceGroupOf, workspaceGroups, workspaceIndexOf, autoColor
      })

      const {
        canDragWorkspace, canMoveWorkspaceGroup, canReorderSessions, canReorderWorkspaces, commitSessionDrop, commitSessionMoveInto, commitWorkspaceDrop, commitWorkspaceMoveInto, dragMatches, folderDropEvents, nextWorkspaceAfter, rowHalf, sessDropHalf, sessionDragEvents, sessionDraggable, sgroupDropEvents, sgroupDropInto, workspaceDragEvents, workspaceGroupDropEvents, wsDropHalf, wsDropInto
      } = createDnd({
        archivedSet, assignSessionSection, assignWorkspaceGroup, automaticSort, drag, fail, findTreeNode, groupedView, insertSessionBefore, insertWorkspaceBefore, items, pinnedSet, recency, renameByUser, renameWorkspace, sessionsOf, setDrag, tree, viewMode, visibleItems, workspaceGroupOf, workspaceGroups, wsDragArmTimer
      })

      // Two prefs back the overview: whether it exists, and whether it is open.
      // Both go through the store action so they survive a reload like every
      // other view preference.
      const setPref = (key: string, value: unknown) => {
        if (actions && typeof actions.setPref === 'function') actions.setPref(key, value)
      }
      const togglePending = (next: boolean) => setPref('pendingOpen', next)
      const hidePendingOverview = () => setPref('pendingOverview', false)
      const togglePendingOverview = () => setPref('pendingOverview', !pendingOverview)
      const togglePendingArchived = () => setPref('pendingArchived', !pendingArchived)
      const hidePendingArchived = () => setPref('pendingArchived', false)

      const {
        bodyRows, isEmpty, pinnedTray, rowKeys, renderCustomWorkspaceGroups, renderPinnedSection, renderPlainFolder, renderProjectsHeader, renderSectionedSession, renderSessionNode, renderSessionRow, renderSessionTree, renderTimeBuckets, renderWorkspaceEntry, restoreSession, sectionRowsOf
      } = createTreeView({
        actions, tabs: storeTabs, archivedFilter, canMoveWorkspaceGroup, drag, expandedMap, fail, folderDropEvents, folderCountsShown, folderExpanded, folderPulseOf, groupedView, items, list, newTabOnClick, nodeCountsShown, nodePulseOf, now, open, openCtx, pendingArchived, hidePendingArchived, pendingOpen, pendingOverview, pendingRows, phase, pinnedList, pinnedSet, projectItems, recency, renderSlot, rowStyleOf, rowsCounts, sectionedSessions, sessDropHalf, sessionDragEvents, sessionDraggable, sessionGroupOpen, sessionRowOf, sessionSectionOf, sessionsOf, sessionsOpenOf, setErrorText, sgroupDropEvents, sgroupDropInto, sortOrder, startSession, statusPulse, statusDots, styleEntry, t, timeDirection, timeSorted, togglePending, hidePendingOverview, togglePin: hostPinToggle, tree, unarchiveSession, ungrouped, viewMode, visibleItems, workspaceDragEvents, workspaceGroupDropEvents, workspaceGroupOf, workspaceGroups, workspaceIndexOf, workspaceTitleOf, wsAllCountsOf, wsCountsOf, wsDropHalf, wsDropInto, wsPulseOf,
        pinnedWorkspaceRows, toggleWorkspacePin, sessionLimitOf, loadMoreSessions, badges, stateFilter, archivedOverrideOf: workspaceArchivedOf,
      })

      const {
        ctxItems, handleCtxPick
      } = createMenu({
        actions, archiveSession, archivedFilter, assignSessionSection, assignWorkspaceGroup, automaticSort, copySessionText, ctx, deleteAvailable, deleting, fail, forkSession, items, keyOf, openDirectory, pendingArchived, pendingOverview, pinnedSet, refreshPage, renameSession, restoreSession, setCtx, setCtxSubmenu, setCustomize, setDialog, setDrag, setFlowOpen, setFlowParent, storeFolders, t, timeDirection, timeSorted, togglePendingArchived, togglePendingOverview, unarchiveSession, viewMode,
        workspaceArchivedOf, pinnedWorkspaceSet, toggleWorkspacePin,
        // Only the fallback panel (a host without the shared menu registry)
        // draws a pin entry; on the current host the shipped contribution owns
        // the pin. The tray itself reads the host pin either way.
        toggleSessionPin: typeof hostPinToggle === 'function'
          ? (id: string, pinned: boolean) => {
            if (pinned) {
              if (typeof unpinSession === 'function') Promise.resolve(unpinSession(id)).catch((error: unknown) => fail(messageOf(error)))
            } else {
              if (typeof pinSession === 'function') Promise.resolve(pinSession(id)).catch((error: unknown) => fail(messageOf(error)))
            }
          }
          : undefined,
      })

      const { render: renderLayout } = createLayout({
        actions, bodyRows, createWorkspace, ctx, ctxItems, ctxSubmenu, customize, deleting, deletingRef, dialog, errorText, expandSidebar, fail, flowOpen, flowParent, handleCtxPick, items, notice, ownMenuRoot, rowKeys, ready: phase === 'ready', pickStateFilter: (state: any) => setStateFilter(state), stateCounts, stateFilter, pickDirectory, listDirectory, createDirectory, readOfficialFlow, renameWorkspace, openSearch: openSearchAction, sessionSectionOf, setCtx, setCtxSubmenu, setCustomize, setDialog, setErrorText, setFlowOpen, setFlowParent, styleEntry, submitFolderDelete, submitFolderNew, submitFolderRename, submitSessionDelete, submitSessionGroupRename, submitSessionRename, submitWorkspaceDelete, submitWorkspaceGroup, submitWorkspaceRename, shortcutHint, t, useStore, useWorkspaces, viewMode, wide: wide === true, workspaceGroupOf, workspaceGroups, workspaceIndexOf, density, badges, autoColor
      })

      // Publish the facts the plugin's Session-menu contribution reads. The
      // contribution lives at plugin scope (it must outlive every row), so the
      // sidebar hands it the row lookup, the group list and the dialogs here —
      // the same bridge pattern as the search overlay.
      React.useEffect(() => {
        sessionMenuBridge.publish({
          rowOf: (id: string) => sessionRowOf(id),
          hasWorkspace: (id: string) => workspaceIndexOf.has(id),
          groups: (workspaceGroups || []).map((group: any) => ({ id: String(group.id), name: String(group.name) })),
          sectionOf: (id: string) => sessionSectionOf(id),
          assignSection: (id: string, groupId: string | null) => { assignSessionSection(id, groupId) },
          deleteAvailable,
          deleting,
          checkDelete: typeof checkDelete === 'function' ? () => Promise.resolve(checkDelete()) : null,
          copyText: (text: string, doneKey: string) => { void copySessionText(text, doneKey) },
          openDirectory: typeof openDirectory === 'function' ? (path: string) => openDirectory(path) : null,
          openSession: typeof open === 'function' ? (sessionId: string) => open(sessionId) : null,
          openDialog: (dialog: unknown) => { setDialog(dialog) },
          openCustomize: (target: unknown) => { setCustomize(target) },
          fail: (reason: unknown) => { fail(messageOf(reason)) },
          refreshPage: typeof refreshPage === 'function' ? () => refreshPage() : null,
          t,
        })
      })

      return renderLayout()
    }

    /* ============================ plugin ============================== */

    function apply(ctx: any) {
      const slots = ctx.get('slots')
      if (slots === undefined || typeof slots.register !== 'function') {
        console.error('[dsh-workspace-plus] slots service unavailable; plugin idle')
        return
      }
      const sessions = ctx.get('sessions')
      const workspaces = ctx.get('workspaces')
      const uiWorkspace = ctx.get('uiWorkspace')
      if (!sessions || !workspaces || !uiWorkspace) {
        console.error('[dsh-workspace-plus] required services missing', {
          sessions: !!sessions, workspaces: !!workspaces, uiWorkspace: !!uiWorkspace,
        })
        return
      }

      // The Session row menu is the shipped popup's job (see session-menu.ts):
      // this plugin contributes its own actions there instead of drawing a
      // private panel, which is what makes other plugins' entries visible.
      if (typeof ctx.inject === 'function') {
        try {
          ctx.inject(['contextMenus'], (scoped: any) => { registerSessionMenu(scoped, slots) })
        } catch (error) {
          console.warn('[dsh-workspace-plus] shared context menu unavailable; session rows keep the plugin panel', error)
        }
      }

      // A Workspace switch is only visible at the navigation call, so record it
      // there; the tab strip consumes the intent when the shell lands. Disposed
      // with the fiber, which restores the shell's methods.
      ctx.effect(() => installWorkspaceSwitchHook(uiWorkspace), 'better-workspace: workspace switch')

      if (ctx.locale && typeof ctx.locale.register === 'function') {
        ctx.effect(() => {
          try {
            return ctx.locale.register(NS, { zh, en })
          } catch (localeError) {
            console.warn('[dsh-workspace-plus] dictionary registration failed', localeError)
            return () => {}
          }
        }, 'better-workspace: dictionaries')
      }

      // Content search goes through this plugin's own host route. DSH's session
      // index aborts the whole build when one stored log cannot be migrated, and
      // its tokenizer cannot match CJK substrings; the plugin's route indexes the
      // stored logs itself (skipping unreadable ones, one token per CJK glyph).
      // It answers "building" until the first pass completes, so the panel polls.
      const SESSION_SEARCH_ROUTE = '/dsh-workspace-plus/search'
      /** Pause between "index still building" polls. */
      const SEARCH_POLL_MS = 700
      /** A first build over a large corpus can take minutes; stay patient. */
      const SEARCH_BUILD_WAIT_MS = 10 * 60_000
      const abortableDelay = (ms: number, signal?: any): Promise<void> => new Promise((resolve, reject) => {
        if (signal && signal.aborted) { reject(signal.reason); return }
        const onAbort = (): void => { clearTimeout(timer); reject(signal.reason) }
        const timer = setTimeout(() => {
          if (signal && typeof signal.removeEventListener === 'function') signal.removeEventListener('abort', onAbort)
          resolve()
        }, ms)
        if (signal && typeof signal.addEventListener === 'function') signal.addEventListener('abort', onAbort, { once: true })
      })
      // Fallback for a profile whose host half did not register the route: the
      // old Host search still works on deployments that enabled its index.
      const upstreamSearch = typeof sessions.search === 'function'
        ? async (query: string, signal?: any) => {
          const result = await sessions.search(query, signal)
          if (!result || !result.ok) throw searchFailure(result)
          return result.value
        }
        : null
      const routeUnavailable = (): Error & { routeUnavailable?: boolean } => {
        const failure = new Error('content search route unavailable') as Error & { routeUnavailable?: boolean }
        failure.routeUnavailable = true
        return failure
      }
      const searchContentViaRoute = async (query: string, signal?: any) => {
        const deadline = Date.now() + SEARCH_BUILD_WAIT_MS
        for (;;) {
          if (signal && signal.aborted) throw signal.reason ?? new Error('aborted')
          let response: any
          try {
            response = await fetch(SESSION_SEARCH_ROUTE, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              // A page is message rows, and one session can hold up to three of
            // them, so ask for enough rows to fill the panel's session groups.
            body: JSON.stringify({ query, limit: Math.min(50, Math.max(20, (Number(sessions.searchResultLimit) > 0 ? Number(sessions.searchResultLimit) : 20) * 3)) }),
              signal,
            })
          } catch (error) {
            if (signal && signal.aborted) throw error
            throw routeUnavailable()
          }
          if (response.status === 404 || response.status === 405) throw routeUnavailable()
          let body: any = null
          try { body = await response.json() } catch { body = null }
          // The route always answers JSON. A non-JSON body means the request fell
          // through to the SPA shell (host half not loaded): use the old Host
          // search instead of reporting a content failure.
          if (body === null) throw routeUnavailable()
          if (!response.ok) throw new Error(body.error || ('content search failed (HTTP ' + response.status + ')'))
          if (body.status === 'building') {
            if (Date.now() > deadline) throw new Error('content index build timed out')
            await abortableDelay(SEARCH_POLL_MS, signal)
            continue
          }
          if (body.status === 'ready') return { items: Array.isArray(body.items) ? body.items : [], hasMore: body.hasMore === true }
          throw new Error(body.error || 'content index failed')
        }
      }
      const searchSessions = async (query: string, signal?: any): Promise<{ items: Array<{ sessionId: string; snippet?: string }>; hasMore?: boolean }> => {
        try {
          return await searchContentViaRoute(query, signal)
        } catch (error) {
          if (signal && signal.aborted) throw error
          // Fall back to the official Host session search on route unavailability,
          // 503, or self-built index failures whenever upstreamSearch is mounted (#23).
          if (upstreamSearch !== null) {
            try {
              return await upstreamSearch(query, signal)
            } catch (upstreamError) {
              if ((error as any)?.routeUnavailable === true) throw upstreamError
              throw error
            }
          }
          throw error
        }
      }
      const renameSession = async (sessionId: string, title: string) => {
        const binding = sessions.binding(sessionId)
        const session = binding && binding.session
        if (!session) throw new Error('unknown session "' + sessionId + '"')
        const result = await session.rename(title)
        if (!result || !result.ok) throw new Error(result && result.error ? result.error.message : 'session rename failed')
      }
      const openSessionCompat = (sessionId: string) => {
        // 0.1.7: sessions.open 已移除；官方入口为 uiWorkspace.openSession（旧版 harness 回退保留）
        if (uiWorkspace && typeof uiWorkspace.openSession === 'function') return uiWorkspace.openSession(sessionId)
        if (typeof sessions.open === 'function') return sessions.open(sessionId)
      }
      const forkSession = (sessionId: string) => {
        return sessions.fork({ sessionId, increaseTitle: true })
          .then((childId: any) => openSessionCompat(childId))
      }

      // The live shortcut catalog: the sidebar prints the accepted keycaps and
      // dispatches the same keys. Absent on a host without the service, and the
      // sidebar then shows plain labels and installs no dispatcher.
      const shortcutCatalog = (() => {
        const shortcuts = ctx.get('shortcuts')
        return shortcuts && shortcuts.catalog ? shortcuts.catalog : undefined
      })()
      liveShortcutCatalog = shortcutCatalog === undefined ? null : shortcutCatalog
      liveShortcutsService = ctx.get('shortcuts') || null
      liveHostCtx = ctx
      liveSlotsService = slots
      liveSessionsService = sessions

      // The host's own picking surface, read off the sidebar hole's ledger.
      // This seat replaced the browser that OWNS that hole, so the occupant
      // cannot be rendered through the slot renderer — but it is still
      // registered, and rendering its component with this flow's owner
      // conversation is how the add flow stays on the official surface (OS
      // chooser or in-app browse dialog) instead of carrying a copy. The
      // reader caches each entry's inject face, which the browse dialog needs
      // to keep its panes from resetting to home on unrelated re-renders.
      const readOfficialFlow = createOfficialFlowReader((hole: string) => slots.entries(hole))

      const browserInjected = () => ({
        startSession: (workspaceId: string) => { uiWorkspace.startSession(workspaceId) },
        open: (sessionId: string) => { openSessionCompat(sessionId) },
        // Pins are the shipped feature; the plugin's own list is migrated in.
        pinSession: typeof uiWorkspace.pinSession === 'function'
          ? (sessionId: string) => uiWorkspace.pinSession(sessionId)
          : undefined,
        unpinSession: typeof uiWorkspace.unpinSession === 'function'
          ? (sessionId: string) => uiWorkspace.unpinSession(sessionId)
          : undefined,
        // Session row menus open the shared popup (shipped actions + every
        // plugin's contributions + legacy menu items). False on a host without
        // the registry: the row keeps the plugin's own panel.
        openSessionMenu: (sessionId: string, displayTitle: string, point: { x: number; y: number }) => {
          const menus = ctx.get('contextMenus')
          if (!menus || typeof menus.open !== 'function') return false
          try {
            menus.open({ kind: 'session', value: { sessionId, displayTitle } }, point)
            return true
          } catch (error) {
            console.warn('[dsh-workspace-plus] shared session menu unavailable', error)
            return false
          }
        },
        searchSessions,
        searchResultLimit: sessions.searchResultLimit !== undefined ? sessions.searchResultLimit : 20,
        renameSession,
        forkSession,
        deleteSession: deleteSessionRecord,
        checkSessionDelete,
        openDirectory: openSessionDirectory,
        refreshSessions: typeof sessions.refresh === 'function' ? () => sessions.refresh() : undefined,
        refreshPage: () => window.location.reload(),
        renameWorkspace: (workspaceId: string, title: string) => workspaces.rename(workspaceId, title),
        deleteWorkspace: (workspaceId: string) => workspaces.delete(workspaceId),
        insertWorkspaceBefore: typeof workspaces.insertBefore === 'function'
          ? (workspaceId: string, beforeWorkspaceId: string) => workspaces.insertBefore(workspaceId, beforeWorkspaceId)
          : undefined,
        // Official contract exposes session reorder through the WORKSPACES
        // service (see dsh ui-workspace client index.ts); feature-probed so
        // older hosts degrade to "group-move only" instead of a TypeError.
        insertSessionBefore: typeof workspaces.insertSessionBefore === 'function'
          ? (workspaceId: string, sessionId: string, beforeSessionId: string) => workspaces.insertSessionBefore(workspaceId, sessionId, beforeSessionId)
          : undefined,
        archiveSession: (sessionId: string) => uiWorkspace.archiveSession(sessionId),
        unarchiveSession: typeof uiWorkspace.unarchiveSession === 'function'
          ? (sessionId: string) => uiWorkspace.unarchiveSession(sessionId)
          : undefined,
        createWorkspace: (input: any) => workspaces.create(input),
        pickDirectory: () => uiWorkspace.pickDirectory(),
        // Browse primitives are optional on older Hosts; only wrap them when
        // the service actually exposes them, so a missing method is never
        // mistaken for a working fallback.
        listDirectory: typeof uiWorkspace.listDirectory === 'function'
          ? (path?: string, signal?: any) => uiWorkspace.listDirectory(path, signal)
          : undefined,
        createDirectory: typeof uiWorkspace.createDirectory === 'function'
          ? (path: string, name: string) => uiWorkspace.createDirectory(path, name)
          : undefined,
        readOfficialFlow,
        hooks: {
          ...(shortcutCatalog === undefined ? {} : { shortcuts: shortcutCatalog }),
        },
      })

      // Registration helper: a thrown register (semantics drift, vanishing
      // hole declaration mid-transition) degrades this one seat, never the
      // plugin fiber — the whole web boot is all-or-nothing.
      const guarded = (slotKey: string, options: any, component: any) => () => {
        try {
          return slots.register(options, (props: any) => E(QuietBoundary, null, E(component, props)))
        } catch (registerError) {
          console.warn('[dsh-workspace-plus] register skipped for ' + slotKey, registerError)
          return undefined
        }
      }

      // One shared store handle: the browser, the settings page and the
      // sidebar's add-workspace flow must see the same persisted state
      // (expansion, folder list, sections, prefs, styling). Every seat below
      // mounts it at root scope — one handle, one scope — so the renderer hands
      // them ONE instance (resolveStore keys it by handle + scope).
      const viewStore = createViewStore()

      // The two directory-flow holes are NOT registered here: their child
      // declaration belongs to the shipped browser and re-declaring throws, so
      // the add flow reads the shipped occupant off the ledger instead (see
      // readOfficialFlow above). The empty-state picker keeps the host's own
      // flow, which also means its "create, then open a session" conversation
      // stays the host's.

      // Settings → Plugins: this bundle's own configuration, keyed by the
      // bundle's package name. The shell renders it on the bundle's page
      // between the description and the bundle's rows. (The older
      // `settings.plugin.item` card slot is not dispatched by this shell, so
      // the card it carried never appeared.)
      slots.inject('plugins.bundle.config', guarded(
        'plugins.bundle.config',
        {
          name: 'plugins.bundle.config',
          key: '@lsdt45-dal/dsh-workspace-plus',
          locale: NS,
          store: viewStore,
        },
        BetterWorkspaceBundleConfig,
      ))

      // Browser-style session tabs: one chip per open session, rendered in the
      // header's leading seat — the free root-scoped slot at the far left of the
      // conversation header band, before the session title. (The shell's own
      // session header cannot be replaced from a plugin: the occupant is not
      // swappable, so shadowing it made the band render nothing.)
      slots.inject('conversation.header.leading', guarded(
        'conversation.header.leading',
        {
          name: 'conversation.header.leading',
          locale: NS,
          // The strip reads the shared view store: the plugin settings page can
          // hide tabs / fall back to native dots, and both must be live here.
          store: viewStore,
          inject: () => ({
            open: (sessionId: string) => { openSessionCompat(sessionId) },
            // The same entry point the workspace + and Ctrl+N use. No workspace id
            // is passed: the shell targets the current workspace, else the most
            // recent one, so the button never has to guess.
            newSession: () => { uiWorkspace.startSession() },
          }),
        },
        TabsStrip,
      ))

      // Search panel: root-scoped overlay seat so the panel floats over the
      // whole app instead of being clipped by the sidebar's own container.
      // shell.overlay is a LIST slot (shell.overlay: { kind: 'list' } in the
      // frame's root registration), and the slot core rejects a list registration
      // without an id — omit it and the panel silently never renders.
      slots.inject('shell.overlay', guarded(
        'shell.overlay',
        { name: 'shell.overlay', id: '@lsdt45-dal/dsh-workspace-plus.search' },
        SearchOverlaySeat,
      ))

      // 3. the browser itself — lowest priority renders, shadowing the shipped entry.
      //
      // The row seats this plugin would forward are child slots, and DSH lets
      // exactly ONE entry declare a given child slot. The shipped browser —
      // registered in this same slot — declares them, so the declaration is
      // tried first and dropped on the clash: a rejected registration silently
      // removes the whole sidebar and leaves the shipped one in place
      // (measured in the running app, 2026-11-29). Without the declaration the
      // seats stay owned by the shipped entry, rows draw their own archive /
      // pin / schedule controls, and the extension points that DO cross a
      // region replacement — the shared context menu, `shell.overlay`,
      // `conversation.header.leading` — remain available.
      const seatChildren = {
        'sidebar.workspaces.directoryFlow': { kind: 'single', scope: 'root' },
        'sidebar.workspaces.session.row.action': { kind: 'list', scope: 'root' },
        'sidebar.session.row.leading': { kind: 'list', scope: 'root', inline: true },
        'sidebar.session.row.trailing': { kind: 'list', scope: 'root', inline: true },
        'sidebar.session.row.hover': { kind: 'list', scope: 'root' },
      }
      const registerSidebar = (children: Record<string, any> | undefined): any => {
        try {
          return slots.register({
            name: 'sidebar.workspaces',
            priority: -1,
            ...(children === undefined ? {} : { children }),
            store: viewStore,
            inject: browserInjected,
            locale: NS,
          }, (props: any) => E(QuietBoundary, null, E(BetterBrowser, props)))
        } catch (error) {
          // The clash itself is expected on a host whose shipped browser (or
          // another replacement) declared the seats first; only an unexpected
          // error is worth a log line, and the plain retry below decides.
          return undefined
        }
      }
      slots.inject('sidebar.workspaces', () => {
        const withSeats = registerSidebar(seatChildren)
        if (withSeats !== undefined) return withSeats
        const plain = registerSidebar(undefined)
        if (plain === undefined) console.warn('[dsh-workspace-plus] sidebar.workspaces registration failed')
        return plain
      })
    }

    return {
      // Stable plugin identity, independent of the distributable package
      // name: the bundle id above is what the loader matches, this is what
      // diagnostics and the cordis fiber report.
      name: 'dsh-workspace-plus',
      inject: ['slots', 'sessions', 'workspaces', 'locale', 'uiWorkspace'],
      apply,
    }
  },
})
