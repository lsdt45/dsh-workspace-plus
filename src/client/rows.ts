/** Tree row components (workspace folder / workspace / session / session group) and their status helpers. */

import { E, React, ui } from './platform.ts'
import { abbreviateHome, cls } from './core/text.ts'
import { agoLabel, timeLabel } from './core/time.ts'
import type { Translate } from './core/time.ts'
import { countWorkspaces } from './core/tree.ts'
import type { CountableNode, WorkspaceRow as WorkspaceData } from './core/tree.ts'
import { icon, PinIcon16 } from './icons.ts'
import { renderWsTag } from './ui/base.ts'
import { useHoverTip } from './ui/tooltip.ts'
import { useGitBranch } from './ui/branch.ts'
import { branchCache } from './git-branch.ts'


/** The status states a row can show: amber "waiting", orange "running", red "failed", green "done". */
export type SessionState = 'warning' | 'ongoing' | 'failed' | 'done'

/** Display order of the four states (attention first), shared by chips and pills. */
export const STATE_ORDER: readonly SessionState[] = ['warning', 'ongoing', 'failed', 'done']

/** Per-row appearance overrides (colour, weight, glow shadow, glyph stroke) from the appearance dialog. */
export interface RowStyle {
  color?: string
  fontWeight?: number
  textShadow?: string
  /** Outline the glyphs (WebkitTextStroke) — the appearance dialog's "描边". */
  WebkitTextStroke?: string
  paintOrder?: string
}

/** Drag-event props a row spreads onto its element (the dnd helpers own the shape). */
export type RowDragEvents = Record<string, any>

/**
 * The official slot renderer the sidebar occupant receives (see the DSH
 * `renderSlot` prop contract). Rows forward their per-row seats through it so
 * third-party and official occupants render inside our own rows.
 */
export type SlotRender = (name: string, props: Record<string, any>) => any

/** Folder glyph variants from the primitives family (solid / outline / hidden). */
/** Custom icon value → glyph: legacy slots (solid/outline/none) or any primitives icon name. */
export const iconOf = (mode: string | null | undefined, expanded?: boolean) => {
  if (!mode || mode === 'none') return null
  if (mode === 'solid') return icon(expanded ? 'IconFolderOpen16' : 'IconFolderClose16')
  if (mode === 'outline') return icon('IconFolderOpenOutline16')
  return icon(mode)
}


export const colorToRgb = (hex: string | null | undefined): [number, number, number] | null => {
  if (!hex) return null
  const m = /^#?([0-9a-fA-F]{6})$/.exec(hex)
  if (!m) return null
  const v = parseInt(m[1], 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}

export const rgbToHex = (r: number, g: number, b: number): string => '#' + [r, g, b]
  .map(n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0'))
  .join('')


/** The countable tree node a folder row draws (a compressed chain or a plain folder). */
export interface FolderRowNode extends CountableNode {
  name: string
}

/** Props of {@link FolderRow}. */
export interface FolderRowProps {
  node: FolderRowNode
  depth: number
  expanded?: boolean
  onToggle?: () => void
  onContextMenu?: (event: any) => void
  dropInto?: boolean | null
  dragEvents?: RowDragEvents | null
  custStyle?: RowStyle | null
  iconMode?: string | null
  /** Emoji glyph chosen for this row; wins over `iconMode`. */
  emoji?: string | null
  pulse?: SessionState | null
  /** Collapsed-container state totals; null while expanded. */
  counts?: StatusCounts | null
  t: Translate
}

export function FolderRow({ node, depth, expanded, onToggle, onContextMenu, dropInto, dragEvents, custStyle, iconMode, emoji, pulse, counts, t }: FolderRowProps) {
  const total = countWorkspaces(node)
  const iconEl = emoji ? E('span', { className: 'bw-emoji', 'aria-hidden': true }, emoji) : iconOf(iconMode, expanded)
  // Hidden status dots breathe on the icon; with the icon hidden (mode
  // "none" or a missing primitive) the official StateDot stands in.
  const iconChild = pulse
    ? E(PulseGlow, { state: pulse }, iconEl || (typeof ui.StateDot === 'function' ? E(ui.StateDot, { state: pulse, size: 10 }) : null))
    : iconEl
  return E('div', {
    className: cls('bw-row', dropInto && 'bw-drop-into'),
    'data-bw-context': 'folder',
    style: { paddingLeft: 4 + depth * 12, ...(custStyle || {}), ...(pulse ? { '--bw-pulse-color': PULSE_COLORS[pulse] || PULSE_COLORS.ongoing } : null) },
    onClick: onToggle,
    onContextMenu: onContextMenu,
    role: 'treeitem',
    'aria-expanded': expanded,
    ...(dragEvents || {}),
  },
    E('span', { className: cls('bw-chevron', expanded && 'bw-chevron-open') }, icon('IconTriangleRightFill14', 14)),
    E('span', { className: 'bw-row-icon' }, iconChild),
    // A row that already carries a custom label glow breathes in sync.
    E('span', { className: cls('bw-row-label', pulse && custStyle && custStyle.textShadow && 'bw-pulse-text') }, node.name),
    E(StatePill, { counts, t }),
    total > 0 ? E('span', { className: 'bw-row-count' }, String(total)) : null,
  )
}


/** Props of {@link WorkspaceGroupRow}. */
export interface WorkspaceGroupRowProps {
  /** The group: its id ('' for the implicit "Projects" header) and its label. */
  group: { id?: string; name: string }
  expanded?: boolean
  onToggle?: () => void
  onContextMenu?: (event: any) => void
  dropInto?: boolean | null
  dragEvents?: RowDragEvents | null
  /** State totals of every session in the group. */
  counts?: StatusCounts | null
  t?: Translate
}

export function WorkspaceGroupRow({ group, expanded, onToggle, onContextMenu, dropInto, dragEvents, counts, t }: WorkspaceGroupRowProps) {
  return E('div', {
    className: cls('bw-workspace-group', dropInto && 'bw-drop-into'),
    'data-bw-context': 'workspace-group',
    role: 'treeitem', 'aria-expanded': group.id ? expanded : undefined, tabIndex: 0,
    onClick: onToggle, onContextMenu,
    onKeyDown: (event: any) => {
      if (onToggle && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); onToggle() }
    },
    ...(dragEvents || {}),
  },
    E('span', { className: 'bw-row-label' }, group.name),
    t ? E(StatePill, { counts, t }) : null,
    group.id ? E('span', { className: cls('bw-workspace-group-chevron', expanded && 'bw-workspace-group-chevron-open'), 'aria-hidden': true }, icon('IconChevronRightOutline14', 14)) : null,
  )
}


/** Props of {@link WorkspaceRow}. */
export interface WorkspaceRowProps {
  /** The workspace the row draws (the tree row: display leaf plus raw title). */
  workspace: WorkspaceData
  depth: number
  /** Sessions under the workspace. */
  count: number
  sessionsOpen?: boolean
  onToggle?: () => void
  onStart: () => void
  onContextMenu?: (event: any) => void
  currentInside?: boolean
  dropHalf?: 'before' | 'after' | null
  dragEvents?: RowDragEvents | null
  custStyle?: RowStyle | null
  iconMode?: string | null
  /** Emoji glyph chosen for this row; wins over `iconMode`. */
  emoji?: string | null
  pulse?: SessionState | null
  /** Collapsed-workspace state totals; null while its sessions are open. */
  counts?: StatusCounts | null
  /** Pinned sessions inside the workspace. */
  pinCount: number
  /** Whether the WORKSPACE itself is pinned (leads the tree in its own section). */
  pinned?: boolean
  /** This workspace's archive-filter override, when it does not follow the global filter. */
  archivedOverride?: string | null
  /** Pin toggle for the workspace row; absent on a host without the store action. */
  onTogglePin?: () => void
  /** Draw the corner marks (pin count, schedule). */
  badges?: boolean
  t: Translate
}

export function WorkspaceRow({ workspace, depth, count, sessionsOpen, onToggle, onStart, onContextMenu, currentInside, dropHalf, dragEvents, custStyle, iconMode, emoji, pulse, counts, pinCount, pinned, archivedOverride, onTogglePin, badges, t }: WorkspaceRowProps) {
  const iconEl = emoji ? E('span', { className: 'bw-emoji', 'aria-hidden': true }, emoji) : iconOf(iconMode, sessionsOpen)
  const showBadges = badges !== false
  const iconChild = pulse
    ? E(PulseGlow, { state: pulse }, iconEl || (typeof ui.StateDot === 'function' ? E(ui.StateDot, { state: pulse, size: 10 }) : null))
    : iconEl
  return E('div', {
    className: cls('bw-row', currentInside && 'bw-row-current', pinned && 'bw-workspace-pinned', dropHalf === 'before' && 'bw-drop-before', dropHalf === 'after' && 'bw-drop-after'),
    'data-bw-context': 'workspace',
    style: { paddingLeft: 6 + depth * 12, ...(custStyle || {}), ...(pulse ? { '--bw-pulse-color': PULSE_COLORS[pulse] || PULSE_COLORS.ongoing } : null) },
    onClick: onToggle,
    onContextMenu: onContextMenu,
    role: 'treeitem',
    'aria-expanded': sessionsOpen,
    ...(dragEvents || {}),
  },
    E('span', { className: cls('bw-chevron', sessionsOpen && 'bw-chevron-open') }, icon('IconTriangleRightFill14', 14)),
    E('span', { className: 'bw-row-icon' }, iconChild),
    E('span', { className: cls('bw-row-label', pulse && custStyle && custStyle.textShadow && 'bw-pulse-text'), title: workspace.title || workspace.leaf }, workspace.leaf),
    showBadges && pinCount > 0 ? E('span', { className: 'bw-pin-ind', 'aria-label': t('pinned.header'), title: t('pinned.header') }, E(PinIcon16, { size: 10 }), String(pinCount)) : null,
    // A workspace that overrides the global archive filter says so: otherwise
    // a user-set 'only' looks like the workspace simply lost its sessions.
    archivedOverride
      ? E('span', { className: 'bw-filter-mark', title: t('wsFilter.badge'), 'aria-label': t('wsFilter.badge') }, t('wsFilter.badge'))
      : null,
    E(StatePill, { counts, t }),
    count > 0 ? E('span', { className: 'bw-row-count' }, String(count)) : null,
    E('span', { className: 'bw-row-actions', onClick: (e: any) => e.stopPropagation() },
      typeof onTogglePin === 'function'
        ? E('button', {
          type: 'button', className: 'bw-icon-btn', 'aria-pressed': pinned ? 'true' : 'false',
          'aria-label': pinned ? t('menu.unpinWorkspace') : t('menu.pinWorkspace'),
          title: pinned ? t('menu.unpinWorkspace') : t('menu.pinWorkspace'),
          onClick: (e: any) => { e.stopPropagation(); onTogglePin() },
        }, E(PinIcon16, null))
        : null,
      E('button', { type: 'button', className: 'bw-icon-btn', 'aria-label': t('session.new'), onClick: (e: any) => { e.stopPropagation(); onStart() } }, icon('IconPlusOutline16')),
    ),
  )
}


/** The session status fields a row reads (the host summary plus its derived flags). */
export interface SessionStatusFields {
  pending?: string
  running?: boolean
  subagents?: number
  completed?: boolean
  /** Last turn failed and is still offered as a manual continuation. */
  failed?: boolean
}

// Status priority: pending interaction > running > failed turn > completed
// reminder; idle rows show no dot at all. A session the user is looking at is
// read by definition: its completion reminder is suppressed, or the row would
// advertise "unread" for the conversation on screen. A failed turn outranks
// that reminder because it is the one state the user has to act on. `current`
// is the row's own flag, so every caller that knows which session is on screen
// (the sidebar row, the collapse relay) passes it down.
export const sessionStateOf = (row: SessionStatusFields | null | undefined, current?: boolean | null): SessionState | null => {
  if (!row) return null
  if (row.pending === 'approval' || row.pending === 'plan-review' || row.pending === 'question') return 'warning'
  if (row.running || row.subagents! > 0) return 'ongoing'
  if (row.failed) return 'failed'
  if (row.completed && current !== true) return 'done'
  return null
}


/**
 * Status breathing light (preference-controlled, default ON): status dots
 * hidden by a collapse bubble outward to the nearest visible container
 * row. Workspace/folder rows breathe on their icon (drop-shadow glow in
 * the status color; a hidden/no icon falls back to the official StateDot);
 * session-group rows carry a breathing StateDot in front of the label.
 * Warning amber and done green mirror the official dots; RUNNING is
 * deliberately not the official blue — the plugin draws that dot itself in
 * orange (see StatusDot), so "running" can never be read as the amber
 * "waiting for you" dot it sits next to. The glow always matches the lamp it
 * relays, whichever component draws that lamp.
 */
export const PULSE_RANK: Record<SessionState, number> = { warning: 4, ongoing: 3, failed: 2, done: 1 }

export const PULSE_COLORS: Record<SessionState, string> = {
  warning: '#d29922',
  ongoing: '#ff9f45',
  failed: '#f85149',
  done: '#3fb950',
}

/** The hover card's idle lamp: gray, because an idle Session has no state to advertise. */
export const IDLE_DOT = '#8a8a8a'

export const pulseRank = (state: SessionState | null | undefined): number => (state ? (PULSE_RANK[state] || 0) : 0)


/** Props of {@link PulseGlow}. */
export interface PulseGlowProps {
  state: SessionState
  children?: any
}

export function PulseGlow({ state, children }: PulseGlowProps) {
  return E('span', {
    className: 'bw-pulse',
    style: { '--bw-pulse-color': PULSE_COLORS[state] || PULSE_COLORS.ongoing },
  }, children)
}


/**
 * Status-dot diameter: every state draws this size, so the three dots read as
 * one family and a row never shifts when its session changes state.
 */
export const STATUS_DOT_SIZE = 6


/** Props of {@link StatusDot}. */
export interface StatusDotProps {
  state: SessionState
  size?: number
  label?: string | null
  /** Hand the dot back to the host primitive instead of drawing it. */
  native?: boolean
}

/**
 * The one status dot all three states render.
 *
 * The plugin draws it instead of delegating to the official ui.StateDot: that
 * component paints its own dot at a fixed 4px inside whatever box it is handed
 * (a box of 6 and a box of 8 both render 4px — measured in the running app), so
 * the unread/approval dots could never be matched to the running dot's size.
 * Drawing all three keeps the diameters identical, and the colours come from
 * PULSE_COLORS — the same table the breathing glow reads — so a dot and its
 * glow can never drift apart. The host component itself stays untouched, so
 * every other plugin keeps its own indicators.
 */
export function StatusDot({ state, size = STATUS_DOT_SIZE, label, native }: StatusDotProps) {
  // "Enable status dots" turned off: hand the state back to the host's own
  // status-light primitive — the look the plugin used before it drew the dots
  // itself — instead of the unified plugin dot.
  if (native === true && ui && typeof ui.StateDot === 'function') {
    return E(ui.StateDot, { state, size: 10 })
  }
  return E('span', {
    className: 'bw-state-dot',
    role: label ? 'img' : undefined,
    'aria-label': label,
    style: { width: size, height: size, background: PULSE_COLORS[state] },
  })
}


// RUNNING deliberately stays on the session row itself (its orange dot
// breathes there) and does NOT bubble outward — the user found the ongoing
// relay noisy. Pending-amber, failed-red and done-green all propagate, so a
// collapsed workspace shows the thing that needs the user loudest.
export const relayStateOf = (row: SessionStatusFields | null | undefined, current?: boolean | null): SessionState | null => {
  const s = sessionStateOf(row, current)
  return s === 'ongoing' ? null : s
}


/** How many sessions of each state a container (or the whole sidebar) holds. */
export type StatusCounts = Record<SessionState, number>

export const emptyCounts = (): StatusCounts => ({ warning: 0, ongoing: 0, failed: 0, done: 0 })

/** Tally one row state into an accumulator; an idle row adds nothing. */
export const tallyState = (counts: StatusCounts, state: SessionState | null | undefined): StatusCounts => {
  if (state) counts[state] += 1
  return counts
}

/** Add `from` into `into`; containers build their total from their children. */
export const mergeCounts = (into: StatusCounts, from: StatusCounts | null | undefined): StatusCounts => {
  if (!from) return into
  for (const state of STATE_ORDER) into[state] += from[state]
  return into
}

export const countsTotal = (counts: StatusCounts | null | undefined): number =>
  counts ? STATE_ORDER.reduce((sum, state) => sum + counts[state], 0) : 0

/** Plain-text form of a count set ("2 等待 · 1 完成"), also used as the pill's label. */
export const countsText = (counts: StatusCounts | null | undefined, t: Translate): string => {
  if (!counts) return ''
  const parts: string[] = []
  for (const state of STATE_ORDER) {
    if (counts[state] > 0) parts.push(String(counts[state]) + ' ' + t('state.short.' + state))
  }
  return parts.join(' · ')
}


/** Props of {@link StatePill}. */
export interface StatePillProps {
  counts: StatusCounts | null | undefined
  t: Translate
}

/**
 * The numbers behind a collapsed container's breathing light. A glow says
 * "something happened in here"; the pill says what and how many ("2 等待 ·
 * 1 完成"), which is the read a collapsed row otherwise cannot give. Segments
 * keep the dot colours so a pill and the dots it summarizes never disagree;
 * the labels come from the same i18n table as the chips.
 */
export function StatePill({ counts, t }: StatePillProps) {
  const text = countsText(counts, t)
  if (text === '') return null
  const segments: any[] = []
  for (const state of STATE_ORDER) {
    if (!counts || counts[state] < 1) continue
    segments.push(E('span', { key: state, className: 'bw-count-seg', style: { color: PULSE_COLORS[state] } },
      String(counts[state]) + ' ' + t('state.short.' + state)))
  }
  return E('span', { className: 'bw-count-pill', title: text, 'aria-label': text }, ...segments)
}


/** Props of {@link SessionHoverCard}. */
export interface SessionHoverCardProps {
  title: string
  /** Home-abbreviated working directory; '' omits the line. */
  path: string
  /** Relative age ("4 天前"); '' omits the time line. */
  ago: string
  /** Exact timestamp shown after the relative one; '' omits it. */
  absolute: string
  /** Git branch of the working directory; '' omits the line. */
  branch: string
  statusLabel: string
  dotColor: string
  /** Workspace leaf tag (time views show the same tag on the row). */
  tag?: string | null
  archived?: boolean
  t: Translate
}

/**
 * The session row's hover card. Layout and tokens mirror the shipped hover
 * card — title, working directory, relative time, then the status line with
 * its lamp — and this plugin adds what the shipped card does not show: the
 * workspace tag, the git branch and the exact timestamp. Rendered only while
 * the bubble is open, so nothing here is built during ordinary renders.
 */
export function SessionHoverCard({ title, path, ago, absolute, branch, statusLabel, dotColor, tag, archived, t }: SessionHoverCardProps) {
  return E('div', { className: 'bw-tip-content' },
    E('div', { className: 'bw-tip-title' }, E('span', { className: 'bw-tip-title-text' }, title)),
    path !== '' ? E('div', { className: 'bw-tip-path' }, path) : null,
    ago !== '' || absolute !== ''
      ? E('div', { className: 'bw-tip-time' },
        ago !== '' ? E('span', null, ago) : null,
        ago !== '' && absolute !== '' ? E('span', { className: 'bw-tip-time-sep' }, ' · ') : null,
        absolute !== '' ? E('span', { className: 'bw-tip-abs' }, absolute) : null,
      )
      : null,
    branch !== ''
      ? E('div', { className: 'bw-tip-branch' }, icon('IconBranchOutline16', 12), E('span', { className: 'bw-tip-branch-name' }, branch))
      : null,
    E('div', { className: 'bw-tip-status' },
      E('span', { className: 'bw-tip-dot', style: { background: dotColor } }),
      E('span', null, statusLabel),
      // The shipped card stops at the status line; the project tag rides the
      // same row (right-aligned) instead of squeezing the title.
      tag ? E('span', { className: 'bw-tip-tag' }, tag) : null,
    ),
    archived
      ? E('div', { className: 'bw-tip-status bw-tip-archived' }, icon('IconArchiveOutline20', 12), E('span', null, t('session.archived')))
      : null,
  )
}


/** The session row data the row draws (the host summary plus its derived leaf). */
export interface SessionRowNode extends SessionStatusFields {
  id: string
  title: string
  /** New Session with no prompt yet: the shipped rows give it no sessions and no actions. */
  blank?: boolean
  /** Last title segment: the label inside its group. */
  leaf: string
  updatedAt: number
  /** Project directory the session runs in (the bubble's git branch key). */
  cwd?: string
  /** Running subagents under this session. */
  subagents: number
  archived?: boolean
  hasActiveSchedule?: boolean
}

/** Props of {@link SessionRow}. */
export interface SessionRowProps {
  node: SessionRowNode
  depth: number
  current?: boolean | null
  onOpen: (id: string, event: any) => void
  onContextMenu?: (event: any) => void
  now: number
  dropHalf?: 'before' | 'after' | null
  dragEvents?: RowDragEvents | null
  custStyle?: RowStyle | null
  breathing?: boolean
  statusDots?: boolean
  pinned?: boolean
  /** Host pin toggle, drawn by the row when no shipped action seat renders. */
  onTogglePin?: (id: string) => void
  /** Unarchive for a host that renders no row-action seats. */
  onLegacyUnarchive?: (id: string) => void
  /** Workspace leaf tag for the time view / pinned tray. */
  workspaceTag?: string | null
  tagOnHover?: boolean
  tooltip?: boolean
  /** Official child-slot renderer (declared on the sidebar occupant). */
  renderSlot?: SlotRender
  /** Stable identity for the shipped AnimatedRows FLIP tracker. */
  rowKey?: string
  /** Opens this row's menu from the hover ⋯ button (right-click passes the same opener). */
  onMenu?: (event: any) => void
  /** Draw the small corner marks (pin, archive, schedule); off hides them. */
  badges?: boolean
  t: Translate
}

export function SessionRow({ node, depth, current, onOpen, onContextMenu, onMenu, now, dropHalf, dragEvents, custStyle, breathing, statusDots, pinned, onTogglePin, onLegacyUnarchive, workspaceTag, tagOnHover, tooltip, renderSlot, rowKey, badges, t }: SessionRowProps) {
  const showBadges = badges !== false
  const state = sessionStateOf(node, current)
  const status = state === null ? null : {
    state,
    title: state === 'warning'
      ? t('status.' + (node.pending === 'plan-review' ? 'planReview' : node.pending!))
      : state === 'ongoing'
        ? (node.running ? t('status.running') : t('status.subagents', { n: node.subagents }))
        : state === 'failed'
          ? t('status.failed')
          : t('status.completed'),
  }
  // Hover card: the shipped card's layout (title / directory / relative time /
  // status lamp) plus what this plugin knows and the shipped card does not: the
  // workspace tag, the git branch and the exact timestamp. Built only while the
  // bubble is open — the branch is read from the cache synchronously, updatedAt
  // 0 drops the time line and every missing segment drops itself. A row without
  // a card passes no cwd, so it neither subscribes to the branch cache nor warms
  // it. A blank Session has nothing to describe: no card.
  const hasHoverLabel = tooltip === true && node.blank !== true
  const cwd = hasHoverLabel && typeof node.cwd === 'string' ? node.cwd.trim() : ''
  const branch = useGitBranch(cwd)
  const hoverCard = hasHoverLabel
    ? () => E(SessionHoverCard, {
      title: node.leaf || node.title,
      path: abbreviateHome(cwd),
      ago: Number(node.updatedAt) > 0 ? agoLabel(Number(node.updatedAt), now, t, ui.relativeTime) : '',
      absolute: Number(node.updatedAt) > 0 ? new Date(Number(node.updatedAt)).toLocaleString() : '',
      branch,
      statusLabel: status === null ? t('status.idle') : status.title,
      dotColor: status === null ? IDLE_DOT : (PULSE_COLORS[status.state] || PULSE_COLORS.ongoing),
      tag: workspaceTag || null,
      archived: node.archived === true,
      t,
    })
    : null
  // The plugin owns this bubble (see ui/tooltip.js): the host primitives
  // Tooltip withdraws only on the anchor's mouseleave, and a row that re-sorts
  // or scrolls out from under the pointer never gets one — the bubble stayed on
  // screen until that exact row was hovered and left again.
  const tip = useHoverTip({
    content: hoverCard,
    delayMs: 300,
    gap: 8,
    maxWidth: 244,
    // The resolver renders a cached value, so the refresh rides the opening of
    // the bubble instead of the render (the cache batches a whole hover burst).
    onShow: cwd === '' ? undefined : () => branchCache.ensure([cwd]),
  })
  // Official child seats (DSH 0.2.2 row-level list slots). A region-replacement
  // sidebar only receives `renderSlot` when its own registration declares those
  // children — and DSH lets exactly ONE entry declare a given child slot, a
  // claim the shipped browser already makes. So `renderSlot` arrives only where
  // this plugin happened to be the first/solo declarer; on the current host the
  // seats stay inert and the row draws the same archive / pin / schedule
  // affordances itself. Never both: a duplicate pair on one row is exactly the
  // problem seat adoption is meant to remove.
  //
  // Seat eligibility mirrors the shipped row: a blank Session (no prompt yet)
  // carries no seats, an archived row keeps the leading cell blank, and the
  // leading seat renders only where the row's own status dot would.
  const slot = typeof renderSlot === 'function' ? renderSlot : null
  const blank = node.blank === true
  const hasSeats = slot !== null && !blank
  const leadingSlot = hasSeats && state === null && !node.archived
    ? slot('sidebar.session.row.leading', { sessionId: node.id })
    : null
  const trailingSlot = hasSeats ? slot('sidebar.session.row.trailing', { sessionId: node.id }) : null
  const actionSlot = hasSeats
    ? slot('sidebar.workspaces.session.row.action', { sessionId: node.id, displayTitle: String(node.leaf || node.title || '') })
    : null
  const renderActions = () => {
    if (hasSeats) {
      return actionSlot === null ? null : E('span', { className: 'bw-row-actions', onClick: (e: any) => e.stopPropagation() },
        E('span', { className: 'bw-row-slot' }, actionSlot),
      )
    }
    // The universal ⋯ entry: the same menu the right-click opens, reachable
    // without discovering the secondary button. The shipped row draws its own
    // More inside the action seat, so a row that HAS that seat gets no copy.
    const menuButton = blank === true || typeof onMenu !== 'function'
      ? null
      : E('button', {
        type: 'button', className: 'bw-icon-btn bw-menu-btn',
        'aria-label': t('menu.more'), title: t('menu.more'), 'aria-haspopup': 'menu',
        onClick: (e: any) => {
          e.stopPropagation()
          const rect = e.currentTarget && typeof e.currentTarget.getBoundingClientRect === 'function'
            ? e.currentTarget.getBoundingClientRect()
            : { left: 0, bottom: 0 }
          onMenu({ clientX: rect.left, clientY: rect.bottom + 2, preventDefault: () => {} })
        },
      }, icon('IconEllipsisOutline16', 14))
    let button = null
    if (node.archived) {
      button = E('button', {
        type: 'button', className: 'bw-icon-btn', disabled: typeof onLegacyUnarchive !== 'function',
        'aria-label': t('menu.unarchive'), title: t('menu.unarchive'),
        onClick: (e: any) => { e.stopPropagation(); if (onLegacyUnarchive) onLegacyUnarchive(node.id) },
      }, icon('IconArchiveOutline20', 14))
    } else if (blank !== true && typeof onTogglePin === 'function') {
      button = E('button', {
        type: 'button', className: 'bw-icon-btn', 'aria-pressed': pinned ? 'true' : 'false',
        'aria-label': pinned ? t('menu.unpin') : t('menu.pin'), title: pinned ? t('menu.unpin') : t('menu.pin'),
        onClick: (e: any) => { e.stopPropagation(); if (onTogglePin) onTogglePin(node.id) },
      }, E(PinIcon16, null))
    }
    if (button === null && menuButton === null) return null
    return E('span', { className: 'bw-row-actions', onClick: (e: any) => e.stopPropagation() }, button, menuButton)
  }
  const row = E('div', {
    className: cls('bw-row', 'bw-session-row', node.archived && 'bw-session-row-archived', current && 'bw-row-current', pinned && 'bw-session-row-pinned', workspaceTag && !tagOnHover && 'bw-tray-row', dropHalf === 'before' && 'bw-drop-before', dropHalf === 'after' && 'bw-drop-after'),
    'data-bw-context': 'session',
    'data-bw-session-id': node.id,
    // Read by the shipped AnimatedRows (FLIP) — a row without the attribute is
    // simply not animated.
    'data-row-key': rowKey,
    ...(hasHoverLabel ? tip.attach : null),
    style: { paddingLeft: 8 + depth * 12, ...(custStyle || {}) },
    // The event carries Shift, which the browser turns into "open a new tab".
    onClick: (event: any) => onOpen(node.id, event),
    onContextMenu: onContextMenu,
    role: 'treeitem',
    'aria-current': current || undefined,
    ...(dragEvents || {}),
  },
    showBadges && pinned ? E('span', { className: 'bw-pin-mark' }, E(PinIcon16, null)) : null,
    leadingSlot !== null
      ? E('span', { className: 'bw-row-icon' }, leadingSlot)
      : E('span', { className: 'bw-row-icon', title: status ? status.title : undefined },
      status
        ? (state === 'ongoing'
          // Running is the orange dot and the only state that breathes, ON the
          // session row only (never relays); the settings toggle covers this
          // breathing too.
          ? (breathing
            ? E(PulseGlow, { state: 'ongoing' }, E(StatusDot, { state: 'ongoing', label: status.title, native: statusDots === false }))
            : E(StatusDot, { state: 'ongoing', label: status.title, native: statusDots === false }))
          : E(StatusDot, { state: status.state, label: status.title, native: statusDots === false }))
        : E('span', { className: 'bw-dot' }),
    ),
    E('span', { className: 'bw-row-label' }, node.leaf || node.title),
    showBadges && node.archived ? E('span', { className: 'bw-archive-mark', role: 'img', 'aria-label': t('session.archived'), title: t('session.archived') }, icon('IconArchiveOutline20', 14)) : null,
    workspaceTag ? renderWsTag(workspaceTag, tagOnHover) : null,
    // With no leading seat to carry it, the plugin draws the schedule mark the
    // shipped schedule plugin would have rendered there.
    showBadges && !hasSeats && node.hasActiveSchedule
      ? E('span', { className: 'bw-schedule-badge', role: 'img', 'aria-label': t('schedule.active'), title: t('schedule.active') }, icon('IconAlarmClockOutline16', 14))
      : null,
    E('span', { className: 'bw-row-time' }, timeLabel(node.updatedAt, now, t, ui.relativeTime)),
    trailingSlot !== null ? E('span', { className: 'bw-row-trailing' }, trailingSlot) : null,
    renderActions(),
    // Out of flow (position:fixed), so it adds no flex item to the row.
    hasHoverLabel ? tip.bubble : null,
  )
  return row
}


/** Props of {@link MoreRows}. */
export interface MoreRowsProps {
  /** Sessions still hidden after the rows already drawn. */
  remaining: number
  /** Grow this workspace's budget by one tier. */
  onMore: () => void
  t: Translate
}

/**
 * The end-of-list footer that keeps a long workspace short by default: the
 * first N session rows render, then this row says how many are left and grows
 * the budget when it scrolls into view. Auto-loading on visibility means the
 * list behaves like a continuous scroller without a scroll listener; the
 * button keeps it reachable with a keyboard and on hosts without
 * IntersectionObserver.
 */
export function MoreRows({ remaining, onMore, t }: MoreRowsProps) {
  const nodeRef = React.useRef(null)
  const moreRef = React.useRef(onMore)
  const remainingRef = React.useRef(remaining)
  moreRef.current = onMore
  remainingRef.current = remaining
  React.useEffect(() => {
    if (typeof IntersectionObserver !== 'function' || nodeRef.current === null) return undefined
    let armed = false
    const observer = new IntersectionObserver((entries) => {
      // Only a transition from out-of-view to in-view loads a tier, so the
      // footer sitting in view does not spin the list when new rows land
      // below the fold.
      for (const entry of entries) {
        if (!entry.isIntersecting) { armed = false; continue }
        if (armed || remainingRef.current <= 0) continue
        armed = true
        moreRef.current()
      }
    }, { rootMargin: '0px 0px 120px 0px' })
    observer.observe(nodeRef.current)
    return () => { observer.disconnect() }
  }, [])
  if (remaining <= 0) return null
  return E('div', {
    ref: nodeRef,
    className: 'bw-more',
    role: 'button',
    tabIndex: 0,
    title: t('sessions.more'),
    onClick: () => onMore(),
    onKeyDown: (event: any) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onMore() }
    },
  },
    E('span', { className: 'bw-more-label' }, t('sessions.more')),
    E('span', { className: 'bw-more-count' }, String(remaining)),
  )
}


/** Props of {@link SessionGroupRow}. */
export interface SessionGroupRowProps {
  name: string
  depth: number
  expanded?: boolean
  /** Sessions inside the group. */
  count: number
  onToggle?: () => void
  onContextMenu?: (event: any) => void
  dropInto?: boolean | null
  dragEvents?: RowDragEvents | null
  custStyle?: RowStyle | null
  pulse?: SessionState | null
  /** Collapsed-group state totals; null while the group is open. */
  counts?: StatusCounts | null
  statusDots?: boolean
  t: Translate
}

/**
 * Session sub-group inside a workspace (same "/" convention on session
 * titles). Deliberately NOT styled like a workspace folder — no folder
 * icon, tertiary color — so a session level never reads as a workspace.
 */
export function SessionGroupRow({ name, depth, expanded, count, onToggle, onContextMenu, dropInto, dragEvents, custStyle, pulse, counts, statusDots, t }: SessionGroupRowProps) {
  return E('div', {
    'data-bw-context': 'session-group',
    className: cls('bw-row', 'bw-sgroup-row', dropInto && 'bw-drop-into'),
    style: { paddingLeft: 10 + depth * 12, ...(custStyle || {}) },
    onClick: onToggle,
    onContextMenu: onContextMenu,
    role: 'treeitem',
    'aria-expanded': expanded,
    ...(dragEvents || {}),
  },
    E('span', { className: cls('bw-chevron', expanded && 'bw-chevron-open') }, icon('IconTriangleRightFill14', 14)),
    // Session groups have no icon slot: a collapsed group with hidden
    // status relays through the same breathing dot as the rows inside it.
    pulse ? E(PulseGlow, { state: pulse }, E(StatusDot, { state: pulse, native: statusDots === false })) : null,
    E('span', { className: 'bw-row-label' }, name),
    E(StatePill, { counts, t }),
    count > 0 ? E('span', { className: 'bw-row-count' }, String(count)) : null,
  )
}
