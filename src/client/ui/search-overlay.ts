/**
 * Floating search overlay (Codex-style): one fixed panel over the sidebar with
 * an input, local title matches, message-level content hits grouped under their
 * session, and the plugin's own settings / quick actions as searchable rows.
 *
 * The panel is plugin-owned: the shell's own search seat belongs to the shipped
 * workspace browser this plugin shadows, so nothing upstream renders for us.
 *
 * Content search rides this plugin's own host index (see host.ts): it answers
 * one row per matching message with its seq, role and a marked snippet, so the
 * panel can nest an answer under the question it belongs to and jump to the
 * passage. Queries are debounced, aborted on change, cached per open, and
 * skipped for queries too short to be useful. When the deployment has no index
 * the panel says so once and keeps title matching.
 */

import { E, React } from '../platform.ts'
import { icon } from '../icons.ts'
import { cls } from '../core/text.ts'
import {
  createSearchPageCache,
  groupContentHits,
  isContentQueryReady,
  isContentSearchUnavailable,
  localSearch,
  matchCommands,
  matchPaletteItems,
  normalizeQuery,
  recentSearchRows,
  sanitizeQuery,
} from '../core/search.ts'
import type {
  SearchCandidate,
  SearchCommand,
  SearchContentItem,
  SearchEntityCategory,
  SearchHit,
  SearchPaletteItem,
  SearchSessionGroup,
  SearchTab,
} from '../core/search.ts'
import type { Translate } from '../core/time.ts'
import { searchHost, useSearchHost } from './search-host.ts'

/** Debounce before asking the Host's content index (local matches are instant). */
const SEARCH_DEBOUNCE_MS = 180

/** A search slower than this is (almost always) the first index build. */
const SEARCH_SLOW_MS = 600

/** How many session groups the panel shows at most. */
const DEFAULT_LIMIT = 20

/** How many commands the panel offers at most. */
const COMMAND_LIMIT = 6

/** One Host search page. */
interface ContentPage {
  items: SearchContentItem[]
  hasMore?: boolean
}

/** Props the browser passes into the overlay. */
export interface SearchOverlayProps {
  open: boolean
  candidates: ReadonlyArray<SearchCandidate>
  limit?: number
  /** Host full-text search; absent on hosts without the content index. */
  searchSessions?: ((query: string, signal?: any) => Promise<ContentPage>) | null
  /** Whether the content switch is on; defaults to on. */
  contentEnabled?: boolean
  /** Persist the content switch. Without it the panel renders no switch. */
  onContentToggle?: ((next: boolean) => void) | null
  /** Settings / quick actions matched by the query. */
  commands?: ReadonlyArray<SearchCommand>
  /** Multi-entity palette items (projects, plugins, skills, shortcuts). */
  paletteItems?: ReadonlyArray<SearchPaletteItem>
  /** Quick actions shown in the empty-query state under "Actions". */
  quickActions?: ReadonlyArray<SearchCommand>
  onOpen: (sessionId: string) => void
  /** Open one matched passage (falls back to onOpen when absent). */
  onJump?: ((sessionId: string, hit: SearchHit, query: string) => void) | null
  /** Restore an archived session without closing the search panel. */
  onUnarchive?: ((sessionId: string) => void | Promise<void>) | null
  /** Permission check for showing the in-search unarchive action. */
  canUnarchive?: ((sessionId: string) => boolean) | null
  /** Optional host notice callback when the user attempts to open an archived session. */
  onArchivedNotice?: ((sessionId: string) => void) | null
  onClose: () => void
  t: Translate
}

/** One selectable panel row. */
type Row =
  | { kind: 'command'; command: SearchCommand }
  | { kind: 'palette'; item: SearchPaletteItem }
  | { kind: 'session'; candidate: SearchCandidate }
  | { kind: 'hit'; hit: SearchHit; question: boolean; nested: boolean }

const ENTITY_CATEGORIES: readonly SearchEntityCategory[] = ['project', 'plugin', 'skill', 'shortcut']
const ALL_TAB_ENTITY_LIMIT = 3

/** One non-interactive section label. */
interface SectionNode { kind: 'section'; label: string }
/** One session header above its content hits. */
interface GroupNode { kind: 'group'; group: SearchSessionGroup }
/** One selectable row, with its index into the keyboard order. */
interface RowNode { kind: 'row'; row: Row; index: number }
type Node = SectionNode | GroupNode | RowNode

/** Content-search state for one query. */
interface RemoteState {
  status: 'idle' | 'loading' | 'ready' | 'error'
  items: SearchContentItem[]
  hasMore: boolean
}

/** The floating search panel. Renders nothing while closed. */
export function SearchOverlay({
  open,
  candidates,
  limit = DEFAULT_LIMIT,
  searchSessions,
  contentEnabled = true,
  onContentToggle,
  commands,
  paletteItems,
  quickActions,
  onOpen,
  onJump,
  onUnarchive,
  canUnarchive,
  onArchivedNotice,
  onClose,
  t,
}: SearchOverlayProps) {
const [query, setQuery] = React.useState('')
  const [tab, setTab] = React.useState('all' as SearchTab)
  const [active, setActive] = React.useState(0)
  // True while arrow keys own the highlight: the CSS hover tint must not hide
  // the keyboard-selected row. Cleared by the next pointer move over the list.
  const [keyboardNav, setKeyboardNav] = React.useState(false)
  const [remote, setRemote] = React.useState({ status: 'idle', items: [], hasMore: false } as RemoteState)
  // The Host index is absent/disabled: stop asking for the rest of this open.
  const [unavailable, setUnavailable] = React.useState(false)
  // The current request has been pending long enough to be an index build.
  const [slow, setSlow] = React.useState(false)
  // An IME composition owns the input; searching partial pinyin is wasteful.
  const [composing, setComposing] = React.useState(false)
  // Content search is down (index build failed): keep title matching and say so
  // instead of leaving the panel looking empty.
  const [failure, setFailure] = React.useState(null as string | null)
  // Shown when the user tries to open an archived session from search.
  const [archivedNotice, setArchivedNotice] = React.useState(false)
  // Toggled by the header info icon: explains how to turn off this panel when
  // using another plugin's search (e.g. dsh-claude-style).
  const [infoOpen, setInfoOpen] = React.useState(false)
  const inputRef = React.useRef(null)
  const requestRef = React.useRef(0)
  const cappedLimit = Math.max(1, Math.trunc(Number(limit) || DEFAULT_LIMIT))
  // One cache per Host search function: a new host (or a stub in tests) starts
  // clean, and the cache only lives as long as this mounted panel.
  const cache = React.useMemo(() => createSearchPageCache(), [searchSessions])
  // The backend decides whether content search runs; the callback only decides
  // whether the panel can render its switch (a host may publish one without the
  // other, and tests exercise search without a persistence hook).
  const showContentSwitch = typeof searchSessions === 'function' && typeof onContentToggle === 'function'
  const contentOn = contentEnabled === true && !unavailable

  // A fresh open always starts from an empty query and the first row, then
  // hands focus back to whatever opened the panel when it closes.
  React.useEffect(() => {
    if (!open) return undefined
    const previous = typeof document !== 'undefined' ? document.activeElement : null
    cache.clear()
    setQuery('')
    setTab('all')
    setActive(0)
    setKeyboardNav(false)
    setRemote({ status: 'idle', items: [], hasMore: false })
    setUnavailable(false)
    setSlow(false)
    setComposing(false)
    setFailure(null)
    setArchivedNotice(false)
    setInfoOpen(false)
    const timer = setTimeout(() => {
      const input = inputRef.current
      if (input && typeof input.focus === 'function') input.focus({ preventScroll: true })
    }, 0)
    return () => {
      clearTimeout(timer)
      if (previous && typeof (previous as any).focus === 'function') {
        try { (previous as any).focus({ preventScroll: true }) } catch { /* the opener may be gone */ }
      }
    }
  }, [open])

  const availableTabs: SearchTab[] = React.useMemo(() => {
    const tabs: SearchTab[] = ['all', 'session']
    const items = paletteItems || []
    for (const category of ENTITY_CATEGORIES) {
      if (items.some((item) => item.category === category)) tabs.push(category)
    }
    if ((commands && commands.length > 0) || (quickActions && quickActions.length > 0)) {
      tabs.push('command')
    }
    return tabs
  }, [paletteItems, commands, quickActions])
  const showTabs = availableTabs.length > 2
  const activeTab: SearchTab = availableTabs.includes(tab) ? tab : 'all'
  const sessionTabActive = activeTab === 'all' || activeTab === 'session'

  // Content search: cached -> ready immediately; otherwise debounced, aborted
  // on change/unmount, last response wins. Skipped while the switch is off, the
  // query is too short, the IME is composing, or the index is known missing.
  // Transient errors (#35) clear on the next query change so the user never has
  // to close and reopen the panel to recover.
  React.useEffect(() => {
    if (!open) return undefined
    const trimmed = normalizeQuery(query)
    if (!sessionTabActive || typeof searchSessions !== 'function' || !contentEnabled || unavailable || composing || !isContentQueryReady(trimmed)) {
      requestRef.current += 1
      setFailure(null)
      setRemote({ status: 'idle', items: [], hasMore: false })
      return undefined
    }
    const cached = cache.get(trimmed)
    if (cached) {
      requestRef.current += 1
      setFailure(null)
      setRemote({ status: 'ready', items: cached.items, hasMore: cached.hasMore })
      return undefined
    }
    const requestId = requestRef.current + 1
    requestRef.current = requestId
    const controller = typeof AbortController === 'function' ? new AbortController() : null
    setFailure(null)
    setRemote({ status: 'loading', items: [], hasMore: false })
    const timer = setTimeout(() => {
      searchSessions(trimmed, controller ? controller.signal : undefined).then((page) => {
        if (requestRef.current !== requestId) return
        if (controller !== null && controller.signal.aborted) return
        const items = Array.isArray(page && page.items) ? page.items : []
        const hasMore = !!(page && page.hasMore)
        cache.set(trimmed, { items, hasMore })
        setFailure(null)
        setRemote({ status: 'ready', items, hasMore })
      }).catch((reason: unknown) => {
        if (requestRef.current !== requestId) return
        if (controller !== null && controller.signal.aborted) return
        if (isContentSearchUnavailable(reason)) {
          setUnavailable(true)
          setRemote({ status: 'idle', items: [], hasMore: false })
          return
        }
        const message = reason instanceof Error ? reason.message : String(reason)
        setFailure(message.length > 180 ? message.slice(0, 177) + '…' : message)
        setRemote({ status: 'error', items: [], hasMore: false })
        console.warn('[dsh-workspace-plus] content search failed', reason)
      })
    }, SEARCH_DEBOUNCE_MS)
    return () => {
      clearTimeout(timer)
      if (controller !== null) controller.abort()
    }
  }, [open, query, sessionTabActive, contentEnabled, unavailable, composing, searchSessions, cache])

  // Long wait -> the first content search is building the index. A timer in the
  // renderer keeps the message visible even though the Host is busy in SQLite.
  React.useEffect(() => {
    if (remote.status !== 'loading') {
      setSlow(false)
      return undefined
    }
    const timer = setTimeout(() => setSlow(true), SEARCH_SLOW_MS)
    return () => clearTimeout(timer)
  }, [remote.status])

  const byId = React.useMemo(() => {
    const map = new Map<string, SearchCandidate>()
    for (const candidate of candidates) if (!map.has(candidate.id)) map.set(candidate.id, candidate)
    return map
  }, [candidates])

  const trimmed = normalizeQuery(query)
  // Local matches share the panel's cap: the limit is "sessions on screen", no
  // matter which section they come from.
  const localAll: SearchCandidate[] = React.useMemo(() => localSearch(candidates, query), [candidates, query])
  const local: SearchCandidate[] = React.useMemo(() => localAll.slice(0, cappedLimit), [localAll, cappedLimit])
  const localHasMore = localAll.length > local.length
  const grouped: { groups: SearchSessionGroup[]; hasMore: boolean } = React.useMemo(
    () => groupContentHits(remote.items, (id: string) => byId.get(id), cappedLimit),
    [remote.items, byId, cappedLimit],
  )
  // A session that matched by content already renders as a group (with its
  // passages); repeating it as a plain title row would show the same chat
  // twice. Title-only matches stay in the "chats" section.
  const contentSessionIds = React.useMemo(() => new Set(grouped.groups.map(group => group.session.id)), [grouped])
  const localOnly: SearchCandidate[] = React.useMemo(() => local.filter((candidate: SearchCandidate) => !contentSessionIds.has(candidate.id)), [local, contentSessionIds])
  const commandMatches = React.useMemo(() => matchCommands(commands, query, activeTab === 'command' ? cappedLimit : COMMAND_LIMIT), [commands, query, activeTab, cappedLimit])
  const paletteByCategory = React.useMemo(() => {
    const map: Record<SearchEntityCategory, SearchPaletteItem[]> = { project: [], plugin: [], skill: [], shortcut: [] }
    for (const item of paletteItems || []) map[item.category].push(item)
    return map
  }, [paletteItems])

  // Render order and keyboard order are built together: a section label or a
  // session header is skipped by the arrows, every selectable row carries its
  // own index so Enter can run it without a second lookup.
  const { nodes, rows }: { nodes: Node[]; rows: Row[] } = React.useMemo(() => {
    const rows: Row[] = []
    const nodes: Node[] = []
    const pushRow = (row: Row): void => {
      rows.push(row)
      nodes.push({ kind: 'row', row, index: rows.length - 1 })
    }
    if (activeTab === 'command') {
      const list = trimmed === ''
        ? (commands && commands.length > 0 ? commands : (quickActions || [])).slice(0, cappedLimit)
        : commandMatches
      if (list.length > 0) {
        nodes.push({ kind: 'section', label: t('search.section.commands') })
        for (const command of list) pushRow({ kind: 'command', command })
      }
      return { nodes, rows }
    }
    if (activeTab !== 'all' && activeTab !== 'session') {
      const matches = matchPaletteItems(paletteByCategory[activeTab], query, cappedLimit)
      if (matches.length > 0) {
        nodes.push({ kind: 'section', label: t('search.section.' + activeTab) })
        for (const item of matches) pushRow({ kind: 'palette', item })
      }
      return { nodes, rows }
    }
    if (trimmed === '') {
      const hasQuick = activeTab === 'all' && Array.isArray(quickActions) && quickActions.length > 0
      const recent = recentSearchRows(candidates, hasQuick ? Math.min(8, cappedLimit) : cappedLimit)
      if (recent.length > 0) {
        nodes.push({ kind: 'section', label: t('search.section.chats') })
        for (const candidate of recent) pushRow({ kind: 'session', candidate })
      }
      if (hasQuick) {
        nodes.push({ kind: 'section', label: t('search.section.actions') })
        for (const action of quickActions!) pushRow({ kind: 'command', command: action })
      }
      return { nodes, rows }
    }
    if (localOnly.length > 0) {
      nodes.push({ kind: 'section', label: t('search.section.chats') })
      for (const candidate of localOnly) pushRow({ kind: 'session', candidate })
    }
    if (grouped.groups.length > 0) {
      nodes.push({ kind: 'section', label: t('search.section.content') })
      for (const group of grouped.groups) {
        nodes.push({ kind: 'group', group })
        let seenQuestion = false
        for (const hit of group.hits) {
          const question = hit.role === 'user'
          pushRow({ kind: 'hit', hit, question, nested: !question && seenQuestion })
          if (question) seenQuestion = true
        }
      }
    }
    if (activeTab === 'all') {
      for (const category of ENTITY_CATEGORIES) {
        const matches = matchPaletteItems(paletteByCategory[category], query, ALL_TAB_ENTITY_LIMIT)
        if (matches.length > 0) {
          nodes.push({ kind: 'section', label: t('search.section.' + category) })
          for (const item of matches) pushRow({ kind: 'palette', item })
        }
      }
      // Commands come LAST: Enter must open the best session match, never run a
      // setting the user did not aim at. They stay selectable with the arrows.
      if (commandMatches.length > 0) {
        nodes.push({ kind: 'section', label: t('search.section.commands') })
        for (const command of commandMatches) pushRow({ kind: 'command', command })
      }
    }
    return { nodes, rows }
  }, [activeTab, trimmed, query, candidates, localOnly, grouped, paletteByCategory, commands, quickActions, commandMatches, cappedLimit, t])

  const display = rows
  const activeKeyRef = React.useRef(null as { query: string; key: string; sessionId?: string } | null)
  const keyOfRow = (row: Row): { key: string; sessionId?: string } => (
    row.kind === 'command'
      ? { key: 'cmd-' + row.command.id }
      : row.kind === 'palette'
        ? { key: 'pal-' + row.item.id }
        : row.kind === 'session'
          ? { key: 's-' + row.candidate.id, sessionId: row.candidate.id }
          : { key: row.hit.id, sessionId: row.hit.sessionId }
  )
  React.useEffect(() => {
    setActive(0)
    setArchivedNotice(false)
    activeKeyRef.current = null
  }, [query, activeTab])
  // Preserve the selected session/row identity when async content hits arrive
  // for the same query (#36), so Enter never unexpectedly switches targets.
  React.useEffect(() => {
    const prev = activeKeyRef.current
    if (prev !== null && prev.query === query && display.length > 0) {
      const exactIdx = display.findIndex((row) => keyOfRow(row).key === prev.key)
      if (exactIdx >= 0) {
        if (exactIdx !== active) setActive(exactIdx)
        return
      }
      if (prev.sessionId !== undefined) {
        const sameSessionIdx = display.findIndex((row) => keyOfRow(row).sessionId === prev.sessionId)
        if (sameSessionIdx >= 0) {
          if (sameSessionIdx !== active) setActive(sameSessionIdx)
          return
        }
      }
    }
    if (active >= display.length && display.length > 0) setActive(display.length - 1)
  }, [display, query])
  React.useEffect(() => {
    const row = display[active]
    if (!row) { activeKeyRef.current = null; return }
    activeKeyRef.current = { query, ...keyOfRow(row) }
  }, [active, display, query])

  const mayUnarchive = (sessionId: string): boolean => {
    if (typeof onUnarchive !== 'function') return false
    if (typeof canUnarchive === 'function') return canUnarchive(sessionId)
    return true
  }

  const triggerUnarchive = (sessionId: string, event?: any): void => {
    if (event) {
      if (typeof event.preventDefault === 'function') event.preventDefault()
      if (typeof event.stopPropagation === 'function') event.stopPropagation()
    }
    if (!mayUnarchive(sessionId) || typeof onUnarchive !== 'function') return
    setArchivedNotice(false)
    try {
      const pending = onUnarchive(sessionId)
      if (pending && typeof (pending as Promise<void>).catch === 'function') {
        (pending as Promise<void>).catch((error: unknown) => {
          console.warn('[dsh-workspace-plus] session unarchive rejected', error)
        })
      }
    } catch (error) {
      console.warn('[dsh-workspace-plus] session unarchive failed', error)
    }
  }

  const blockArchived = (sessionId: string): void => {
    setArchivedNotice(true)
    if (typeof onArchivedNotice === 'function') onArchivedNotice(sessionId)
  }

  // Toggling the scope must not steal focus from the query: after the click the
  // caret goes back to the input so typing continues where it left off.
  const toggleContent = (): void => {
    if (unavailable || typeof onContentToggle !== 'function') return
    onContentToggle(!contentEnabled)
    const input = inputRef.current
    if (input && typeof input.focus === 'function') {
      try { input.focus({ preventScroll: true }) } catch { /* the panel is closing */ }
    }
  }

  const activate = (index: number): void => {
    const row = display[index]
    if (!row) return
    if (row.kind === 'command') {
      try { row.command.run() } catch (error) { console.warn('[dsh-workspace-plus] search command failed', error) }
      onClose()
      return
    }
    if (row.kind === 'palette') {
      try { row.item.run() } catch (error) { console.warn('[dsh-workspace-plus] search palette item failed', error) }
      onClose()
      return
    }
    if (row.kind === 'hit') {
      const target = byId.get(row.hit.sessionId)
      if (target && target.archived === true) {
        blockArchived(row.hit.sessionId)
        return
      }
      if (typeof onJump === 'function') onJump(row.hit.sessionId, row.hit, query)
      else onOpen(row.hit.sessionId)
      onClose()
      return
    }
    if (row.candidate.archived === true) {
      blockArchived(row.candidate.id)
      return
    }
    onOpen(row.candidate.id)
    onClose()
  }

  // Pointer hover is styled by CSS (:hover), so moving the mouse never runs a
  // React update — the highlight tracks the cursor on the next paint and the
  // continuous mouse events cannot be coalesced behind other render work.
  // Enter therefore runs the row under the pointer when there is one, and
  // falls back to the keyboard-active row otherwise.
  const activateHovered = (): boolean => {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return false
    let hovered: Element | null = null
    try { hovered = document.querySelector('.bw-search-row:hover') } catch { hovered = null }
    if (hovered === null) return false
    const rawIndex = hovered.getAttribute('data-row-index')
    const index = rawIndex === null ? NaN : Number(rawIndex)
    if (Number.isInteger(index)) { activate(index); return true }
    // Hosts/tests that only expose the session id: resolve the row by id.
    const sessionId = hovered.getAttribute('data-session-id')
    if (sessionId === null) return false
    const fallback = display.findIndex((row) => row.kind === 'session' ? row.candidate.id === sessionId : row.kind === 'hit' ? row.hit.sessionId === sessionId : false)
    if (fallback < 0) return false
    activate(fallback)
    return true
  }

  const onKeyDown = (event: any): void => {
    // The content switch is a native button: let it handle its own Enter/Space
    // (otherwise the panel's Enter handler would open the active result).
    const target = event && event.target
    if (target && typeof target.getAttribute === 'function' && target.getAttribute('data-search-control') === 'true' && event.key !== 'Escape') return
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose(); return }
    if (event.key === 'Tab' && showTabs) {
      event.preventDefault()
      const delta = event.shiftKey ? -1 : 1
      setTab((current: SearchTab) => {
        const cur = availableTabs.includes(current) ? current : 'all'
        const idx = availableTabs.indexOf(cur)
        return availableTabs[(idx + delta + availableTabs.length) % availableTabs.length]
      })
      setActive(0)
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setKeyboardNav(true)
      setActive((index: number) => display.length === 0 ? 0 : (index + 1) % display.length)
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setKeyboardNav(true)
      setActive((index: number) => display.length === 0 ? 0 : (index - 1 + display.length) % display.length)
      return
    }
    if (event.key === 'Enter') {
      // A focused native row owns its own Enter: activating that row is what
      // the user pointed at, not the keyboard-highlighted one. Group headers
      // are plain buttons — let their native click run untouched.
      const closest = target && typeof target.closest === 'function' ? target : null
      const focusedRow = closest === null ? null : closest.closest('[data-row-index]')
      if (focusedRow !== null) {
        const index = Number(focusedRow.getAttribute('data-row-index'))
        if (Number.isInteger(index)) { event.preventDefault(); activate(index); return }
      }
      if (closest !== null && closest.closest('.bw-search-group-head') !== null) return
      event.preventDefault()
      // While arrows own the highlight, Enter follows the keyboard. A pointer
      // resting over another row must not hijack the choice the user just
      // navigated to; without keyboard navigation the hovered row wins.
      if (keyboardNav || !activateHovered()) activate(active)
      return
    }
    if ((event.ctrlKey || event.metaKey) && /^[1-9]$/.test(event.key)) { event.preventDefault(); activate(Number(event.key) - 1) }
  }

  if (!open) return null
  const pending = remote.status === 'loading'
  const empty = display.length === 0
  const statusText = trimmed === ''
    ? ''
    : pending
      ? (slow ? t('search.indexing') : t('search.pending'))
      : remote.hasMore || grouped.hasMore || localHasMore
        ? t('search.hasMore', { n: cappedLimit })
        : ''

  const keycaps = (keys?: readonly string[]) => (
    keys && keys.length > 0
      ? E('span', { className: 'bw-search-keys', 'aria-hidden': 'true' },
        ...keys.filter((k) => k !== '+').map((k, idx) => E('kbd', { key: idx, className: 'bw-search-key' }, k)),
      )
      : null
  )

  const rowElement = (row: Row, index: number) => {
    const selected = index === active
    const base = {
      key: row.kind === 'command' ? 'cmd-' + row.command.id : row.kind === 'palette' ? 'pal-' + row.item.id : row.kind === 'session' ? 's-' + row.candidate.id : row.hit.id,
      id: 'bw-search-opt-' + index,
      type: 'button',
      role: 'option',
      'aria-selected': selected,
      'data-row-index': index,
      className: cls('bw-search-row', selected && 'bw-search-row-active'),
      onClick: () => activate(index),
    }
    if (row.kind === 'command') {
      return E('button', {
        ...base,
        'data-search-command': row.command.id,
        className: cls('bw-search-row', 'bw-search-command', selected && 'bw-search-row-active'),
      },
        E('span', { className: 'bw-search-command-icon' }, icon('IconSettingsOutline16', 14)),
        E('span', { className: 'bw-search-row-title' }, row.command.label),
        row.command.hint ? E('span', { className: 'bw-search-command-hint' }, row.command.hint) : null,
        keycaps(row.command.keys),
      )
    }
    if (row.kind === 'palette') {
      const iconName = row.item.category === 'project'
        ? 'IconFolderOpenOutline16'
        : row.item.category === 'plugin'
          ? 'IconPersonalizationOutline16'
          : row.item.category === 'skill'
            ? 'IconListPenOutline16'
            : 'IconSettingsOutline16'
      return E('button', {
        ...base,
        'data-search-palette': row.item.id,
        'data-search-category': row.item.category,
        className: cls('bw-search-row', 'bw-search-palette-row', selected && 'bw-search-row-active'),
      },
        E('span', { className: 'bw-search-command-icon' }, icon(iconName, 14)),
        E('span', { className: 'bw-search-row-main' },
          E('span', { className: 'bw-search-row-title', title: row.item.title }, row.item.title),
          row.item.detail ? E('span', { className: 'bw-search-row-snippet', title: row.item.detail }, row.item.detail) : null,
        ),
        keycaps(row.item.keys),
      )
    }
    if (row.kind === 'session') {
      const archived = row.candidate.archived === true
      const current = row.candidate.isCurrent === true
      const status = !archived ? row.candidate.status : undefined
      const showRestore = archived && mayUnarchive(row.candidate.id)
      const wsLabel = row.candidate.workspace || row.candidate.cwdLeaf || ''
      return E('button', {
        ...base,
        'data-session-id': row.candidate.id,
        'data-archived': archived ? 'true' : undefined,
        'aria-current': current ? 'true' : undefined,
        'aria-description': archived ? t('search.archivedNotOpenable') : undefined,
        className: cls('bw-search-row', selected && 'bw-search-row-active', archived && 'bw-search-row-archived', current && 'bw-search-row-current'),
      },
        status ? E('span', { className: cls('bw-search-status-dot', 'bw-search-status-' + status), 'aria-hidden': 'true' }) : null,
        E('span', { className: 'bw-search-row-main' },
          E('span', { className: 'bw-search-row-title', title: row.candidate.title }, row.candidate.title),
        ),
        current ? E('span', { className: 'bw-search-current-badge' }, t('search.current')) : null,
        archived ? E('span', { className: 'bw-search-archived-badge' }, t('search.archived')) : null,
        showRestore
          ? E('span', {
            role: 'button',
            tabIndex: 0,
            className: 'bw-search-unarchive',
            'data-search-unarchive': row.candidate.id,
            'data-search-control': 'true',
            'aria-label': t('search.unarchive'),
            title: t('search.unarchive'),
            onMouseDown: (event: any) => { if (event && typeof event.stopPropagation === 'function') event.stopPropagation() },
            onClick: (event: any) => triggerUnarchive(row.candidate.id, event),
            onKeyDown: (event: any) => {
              if (event.key === 'Enter' || event.key === ' ') triggerUnarchive(row.candidate.id, event)
            },
          }, t('search.unarchive'))
          : null,
        wsLabel ? E('span', { className: 'bw-search-row-ws', title: row.candidate.workspaceFull || wsLabel }, wsLabel) : null,
        index < 9 && !archived ? E('span', { className: 'bw-search-row-idx', 'aria-hidden': 'true' }, '⌃' + (index + 1)) : null,
      )
    }
    // One matched message: the role chip says whether this is the question or
    // one of its answer paragraphs; when a fallback backend omits role (#44),
    // render a neutral snippet without guessing "assistant".
    const time = row.hit.time > 0 ? new Date(row.hit.time).toLocaleDateString() : ''
    const roleLabel = row.hit.role === 'user'
      ? t('search.role.user')
      : row.hit.role === 'assistant'
        ? t('search.role.assistant')
        : ''
    return E('button', {
      ...base,
      'data-session-id': row.hit.sessionId,
      className: cls('bw-search-row', 'bw-search-hit-row', row.nested && 'bw-search-hit-row-sub', selected && 'bw-search-row-active'),
    },
      roleLabel !== '' ? E('span', { className: 'bw-search-hit-role' }, roleLabel) : null,
      E('span', { className: 'bw-search-hit-text' },
        ...row.hit.parts.map((part, partIndex) => part.mark
          ? E('mark', { key: partIndex, className: 'bw-search-mark' }, part.text)
          : part.text),
      ),
      time !== '' ? E('span', { className: 'bw-search-hit-time' }, time) : null,
    )
  }

  return E('div', {
    className: 'bw-search-overlay',
    onMouseDown: () => onClose(),
    onKeyDown,
  },
    E('div', {
      className: 'bw-search-panel',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': t('search.label'),
      onMouseDown: (event: any) => event.stopPropagation(),
    },
      E('div', { className: 'bw-search-field' },
        icon('IconSearchOutline16', 16),
        E('input', {
          ref: inputRef,
          className: 'bw-search-input',
          type: 'text',
          role: 'combobox',
          'aria-expanded': 'true',
          'aria-controls': 'bw-search-listbox',
          'aria-autocomplete': 'list',
          'aria-activedescendant': display.length > 0 && active < display.length ? 'bw-search-opt-' + active : undefined,
          value: query,
          placeholder: t('search.placeholder'),
          'aria-label': t('search.label'),
          autoComplete: 'off',
          spellCheck: false,
          onChange: (event: any) => setQuery(sanitizeQuery(event.target.value)),
          onCompositionStart: () => setComposing(true),
          onCompositionEnd: (event: any) => { setComposing(false); setQuery(sanitizeQuery(event.target.value)) },
        }),
        query !== ''
          ? E('button', {
            type: 'button',
            className: 'bw-search-clear',
            'data-search-clear': 'true',
            'data-search-control': 'true',
            'aria-label': t('search.clear'),
            title: t('search.clear'),
            onClick: () => {
              setQuery('')
              const input = inputRef.current
              if (input && typeof input.focus === 'function') {
                try { input.focus({ preventScroll: true }) } catch { /* ignore */ }
              }
            },
          }, '×')
          : null,
        showContentSwitch
          ? E('button', {
            type: 'button',
            role: 'switch',
            'aria-checked': contentOn,
            'aria-label': t('search.scope.title'),
            title: unavailable ? t('search.scope.unavailable') : t('search.scope.title'),
            disabled: unavailable,
            'data-search-control': 'true',
            className: cls('bw-search-scope', contentOn && 'bw-search-scope-on'),
            onClick: toggleContent,
          },
            E('span', { className: 'bw-search-scope-label' }, t('search.scope')),
            E('span', { className: 'bw-search-scope-track', 'aria-hidden': 'true' },
              E('span', { className: 'bw-search-scope-thumb' }),
            ),
          )
          : null,
        E('button', {
          type: 'button',
          className: cls('bw-search-info-btn', infoOpen && 'bw-search-info-btn-active'),
          'data-search-control': 'true',
          'data-search-info': 'true',
          'aria-label': t('search.conflict.label'),
          'aria-expanded': infoOpen,
          title: t('search.conflict.tip'),
          onClick: () => setInfoOpen((prev: boolean) => !prev),
        },
          E('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
            E('circle', { cx: 8, cy: 8, r: 6.2 }),
            E('path', { d: 'M8 7.4v3.4' }),
            E('circle', { cx: 8, cy: 5.1, r: 0.6, fill: 'currentColor', stroke: 'none' }),
          ),
        ),
      ),
      infoOpen
        ? E('div', { className: 'bw-search-info-tip', role: 'note' }, t('search.conflict.tip'))
        : null,
      showTabs
        ? E('div', { className: 'bw-search-tabs', role: 'radiogroup', 'aria-label': t('search.foot.tab') },
          ...availableTabs.map((tabId) => E('button', {
            key: tabId,
            type: 'button',
            role: 'radio',
            tabIndex: -1,
            'aria-checked': activeTab === tabId,
            'data-search-tab': tabId,
            'data-search-control': 'true',
            className: cls('bw-search-tab', activeTab === tabId && 'bw-search-tab-active'),
            onClick: () => {
              setTab(tabId)
              setActive(0)
              const input = inputRef.current
              if (input && typeof input.focus === 'function') {
                try { input.focus({ preventScroll: true }) } catch { /* ignore */ }
              }
            },
          }, t('search.tab.' + tabId))),
        )
        : null,
      E('div', {
        id: 'bw-search-listbox',
        className: cls('bw-search-list', keyboardNav && 'bw-search-list-keys'),
        role: 'listbox',
        'aria-label': t('search.results'),
        // One guarded state clear after keyboard navigation; while keyboardNav is
        // false the handler is a no-op, so pointer movement stays render-free.
        onMouseMove: () => { if (keyboardNav) setKeyboardNav(false) },
      },
        nodes.length === 0
          // While the content index is still answering, the header already says
          // "searching"; an empty body must not claim there are no matches yet.
          ? (pending ? null : E('div', { className: 'bw-search-empty' }, trimmed === '' ? t('search.emptyRecent') : t('search.empty')))
          : nodes.map((node: Node, nodeIndex: number) => {
            if (node.kind === 'section') {
              return E('div', { key: 'section-' + nodeIndex, className: 'bw-search-section' },
                E('span', null, node.label),
                nodeIndex === 0 && statusText !== ''
                  ? E('span', { className: 'bw-search-status', role: 'status' }, statusText)
                  : (nodeIndex === 0 ? null : null),
              )
            }
            if (node.kind === 'group') {
              const group = node.group
              const archived = group.session.archived === true
              const showRestore = archived && mayUnarchive(group.session.id)
              return E('div', { key: 'group-' + group.session.id, className: cls('bw-search-group', archived && 'bw-search-group-archived') },
                E('button', {
                  type: 'button',
                  className: 'bw-search-group-head',
                  'data-archived': archived ? 'true' : undefined,
                  'aria-description': archived ? t('search.archivedNotOpenable') : undefined,
                  title: group.session.title,
                  onClick: () => {
                    if (archived) { blockArchived(group.session.id); return }
                    onOpen(group.session.id)
                    onClose()
                  },
                },
                  E('span', { className: 'bw-search-group-title' }, group.session.title),
                  archived ? E('span', { className: 'bw-search-archived-badge' }, t('search.archived')) : null,
                  showRestore
                    ? E('span', {
                      role: 'button',
                      tabIndex: 0,
                      className: 'bw-search-unarchive',
                      'data-search-unarchive': group.session.id,
                      'data-search-control': 'true',
                      'aria-label': t('search.unarchive'),
                      title: t('search.unarchive'),
                      onMouseDown: (event: any) => { if (event && typeof event.stopPropagation === 'function') event.stopPropagation() },
                      onClick: (event: any) => triggerUnarchive(group.session.id, event),
                      onKeyDown: (event: any) => {
                        if (event.key === 'Enter' || event.key === ' ') triggerUnarchive(group.session.id, event)
                      },
                    }, t('search.unarchive'))
                    : null,
                  group.session.workspace ? E('span', { className: 'bw-search-group-ws' }, group.session.workspace) : null,
                  E('span', { className: 'bw-search-group-count' }, t('search.hitCount', { n: group.hits.length })),
                ),
              )
            }
            return rowElement(node.row, node.index)
          }),
        // The status line lives in the first section header; when no section
        // exists (no results yet) keep it visible above the empty state.
        nodes.length === 0 && statusText !== ''
          ? E('div', { className: 'bw-search-status bw-search-status-standalone', role: 'status' }, statusText)
          : null,
      ),
      archivedNotice
        ? E('div', { className: 'bw-search-hint bw-search-archived-notice', role: 'status' }, t('search.archivedNotOpenable'))
        : contentEnabled && sessionTabActive && typeof searchSessions === 'function' && (unavailable || failure !== null)
          ? E('div', { className: 'bw-search-hint', role: 'note' }, unavailable ? t('search.scope.offlineHint') : t('search.failed', { reason: failure ?? '' }))
          : null,
      showTabs
        ? E('div', { className: 'bw-search-foot' },
          E('span', { className: 'bw-search-foot-item' }, t('search.foot.close'), E('kbd', { className: 'bw-search-key' }, 'Esc')),
          E('span', { className: 'bw-search-foot-item' }, t('search.foot.tab'), E('kbd', { className: 'bw-search-key' }, 'Tab')),
          E('span', { className: 'bw-search-foot-item' }, t('search.foot.open'), E('kbd', { className: 'bw-search-key' }, '↵')),
        )
        : null,
    ),
  )
}

/**
 * The shell.overlay seat: renders the panel above the whole app from the
 * bridge state. Registered once at plugin start; the sidebar publishes into it.
 */
export function SearchOverlaySeat() {
  const host = useSearchHost()
  if (!host.open || host.t === null) return null
  const t = host.t
  return E(SearchOverlay, {
    open: true,
    candidates: host.candidates,
    limit: host.limit,
    searchSessions: host.searchSessions,
    contentEnabled: host.contentEnabled,
    onContentToggle: host.setContentEnabled,
    commands: host.commands,
    paletteItems: host.paletteItems,
    quickActions: host.quickActions,
    onOpen: (sessionId: string) => { if (host.openSession) host.openSession(sessionId) },
    onJump: host.onJump,
    onUnarchive: host.onUnarchive,
    canUnarchive: host.canUnarchive,
    onArchivedNotice: host.onArchivedNotice,
    onClose: () => searchHost.hide(),
    t,
  })
}
