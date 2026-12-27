/**
 * Render smoke test — the safety net for the browser-half split.
 *
 * The bundle contract test proves the artifact loads and applies; this one goes
 * further and actually RENDERS the sidebar component against stub state, so a
 * module that lost an input (a free identifier inside a render path) fails here
 * instead of blanking the sidebar in the browser. React itself is stubbed: the
 * component tree is plain element objects, and hooks are inert.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { CSS_TEXT } from '../src/client/styles.ts'

// ---------------------------------------------------------------- platform stubs
const React = {
  createElement: (type: any, props: any, ...children: any[]) => ({ type, props: props || {}, children }),
  Component: class Component {
    props: any
    constructor(props: any) { this.props = props }
  },
  useState: (value: any) => [typeof value === 'function' ? value() : value, () => {}],
  useRef: (value: any) => ({ current: value }),
  useEffect: () => {},
  useLayoutEffect: () => {},
  useMemo: (factory: () => any) => factory(),
  useCallback: (fn: any) => fn,
}
function defineStore(definition: any) {
  const state = definition.init()
  const actions: Record<string, any> = {}
  for (const [name, action] of Object.entries(definition.actions || {}) as Array<[string, (...args: any[]) => any]>) {
    actions[name] = (...args: any[]) => action(state, ...args)
  }
  return { definition, state, actions }
}
// The real primitives module ships StateDot; stubbing it here keeps a row that
// reaches for the official dot distinguishable from one that draws no dot.
const ui = {
  StateDot: (props: any) => ({ type: 'span', props: { className: 'bw-test-statedot', 'data-state': props.state, 'data-size': props.size }, children: [] }),
  // The shipped FLIP list. The stub keeps the tracker's inputs visible to the
  // assertions (className / role / row count) and renders its children as-is.
  AnimatedRows: (props: any) => ({
    type: 'div',
    props: { className: props.className, role: props.role, 'aria-label': props.label, 'data-row-keys': (props.rowKeys || []).length },
    children: props.children,
  }),
}
/** The shell hand the plugin stubs; the loader contract is what this file checks. */
const platformModules: Record<string, any> = {
  react: React,
  '@deepseek-ai/dsh-client-store': { defineStore },
  '@deepseek-ai/dsh-client-ui-primitives': ui,
}
const hostRequire = (name: string): any => {
  if (!(name in platformModules)) throw new Error('unexpected platform request: ' + name)
  return platformModules[name]
}

// ---------------------------------------------------------------- bundle load
let registration: any = null
;(globalThis as any).window = { __ModuleLoader__: { load: (value: any) => { registration = value } } }
await import(new URL('../dist/client.js', import.meta.url).href)
const plugin = registration.factory(hostRequire)

/** Apply against a stub context and capture the rendered seat components. */
const registered = new Map<string, any>()
plugin.apply({
  get: (name: string) => ({
    slots: {
      // The real renderer calls inject(hole, factory) and keeps whatever the
      // factory registers, keyed by the seat's `name`.
      register: (options: any, render: any) => { registered.set(options.name, render); return () => {} },
      inject: (_hole: string, factory: () => void) => { factory() },
      entries: () => [],
      subscribe: () => () => {},
    },
    sessions: { search: async () => ({ ok: true, value: [] }), binding: () => null, fork: async () => 'child', searchResultLimit: 20 },
    workspaces: { rename: async () => {}, delete: async () => {}, create: async () => {}, insertBefore: async () => {}, insertSessionBefore: async () => {} },
    uiWorkspace: { openSession: () => {}, startSession: () => {}, archiveSession: () => {}, unarchiveSession: () => {}, pickDirectory: () => {} },
  })[name],
  effect: (factory: () => void) => { factory() },
  locale: { register: () => () => {} },
  logger: { info: () => {}, warn: () => {}, error: () => {} },
})

const sidebarSeat = registered.get('sidebar.workspaces')
assert.ok(sidebarSeat, 'the sidebar seat was not registered')

function makeStoreState(prefs: Record<string, unknown> | undefined, overrides: Record<string, unknown> | undefined, pinned: string[] | undefined): any {
  return {
    folders: [], workspaceGroups: [], workspaceGroupById: {}, sessionSectionById: {},
    expanded: {}, sessionsExpanded: {}, sessionGroups: {},
    prefs: { compactChains: true, viewMode: 'projects', timeDirection: 'latest', sortOrder: 'manual', archivedFilter: 'hide', ...prefs },
    styling: {}, pinned,
    ...overrides,
  }
}

/** Everything a render can vary; every field is optional (tests set only what they assert). */
interface RenderOptions {
  prefs?: Record<string, unknown>
  store?: Record<string, unknown>
  items?: Array<Record<string, any>>
  sessions?: any
  pinned?: string[]
  statuses?: Map<string, any>
  /** Archived session ids the workspace snapshot reports. */
  archived?: string[]
  /** Replace or record individual store actions. */
  actionOverrides?: Record<string, (...args: any[]) => any>
}

function renderWith({ prefs, store: storeOverrides, items, sessions, pinned, statuses, archived, actionOverrides }: RenderOptions = {}) {
  const state = makeStoreState(prefs, storeOverrides, pinned)
  const actions: Record<string, (...args: any[]) => any> = {}
  for (const name of ['setExpanded', 'setSessionsExpanded', 'setSessionGroupExpanded', 'setPref', 'setStyling', 'togglePin', 'addFolder', 'removeFolder', 'renameFolder', 'assignWorkspaceGroup', 'assignSessionSection', 'createWorkspaceGroup', 'renameWorkspaceGroup', 'deleteWorkspaceGroup', 'toggleWorkspacePin', 'setWorkspaceArchived', 'setSessionLimit']) {
    actions[name] = () => {}
  }
  Object.assign(actions, actionOverrides || {})
  const workspacesState = { items: items || [], phase: 'ready', archivedSessionIds: archived || [] }
  const sessionsState = sessions || { byId: {}, ids: [], current: undefined }
  const props = {
    wide: true,
    expandSidebar: () => {},
    useWorkspaces: (selector: (s: any) => any) => selector(workspacesState),
    useSessions: (selector: (s: any) => any) => selector(sessionsState),
    useSessionPendingInteraction: (selector: (s: any) => any) => selector(new Map()),
    // Live status store (running / completion-unread / pending interaction):
    // empty by default, so the summary-field fallback stays covered.
    useSessionStatus: (selector: (s: any) => any) => selector(statuses || new Map()),
    useStore: (selector: (s: any) => any) => selector(state),
    actions,
    store: { state, actions },
    startSession: () => {}, open: () => {}, renameSession: async () => {}, forkSession: async () => {},
    renameWorkspace: async () => {}, deleteWorkspace: async () => {}, archiveSession: async () => {},
    unarchiveSession: async () => {}, createWorkspace: async () => {}, pickDirectory: async () => {},
    insertWorkspaceBefore: async () => {}, insertSessionBefore: async () => {},
    deleteSession: async () => {}, checkSessionDelete: async () => false,
    openDirectory: async () => {}, refreshSessions: async () => {}, refreshPage: () => {},
    t: (key: string) => key,
  }
  const wrapper = sidebarSeat(props)
  const inner = wrapper && wrapper.children && wrapper.children[0]
  assert.ok(inner && typeof inner.type === 'function', 'the seat did not produce a component element')
  return inner.type(inner.props)
}

/**
 * Minimal renderer: expand function/class elements until only host elements
 * remain, so the assertions see the FULL tree (rows are components too).
 */
function deepRender(node: any): any {
  if (node === null || node === undefined || typeof node === 'boolean') return null
  if (typeof node === 'string' || typeof node === 'number') return node
  if (Array.isArray(node)) return node.map(deepRender)
  if (typeof node !== 'object') return node
  if (typeof node.type === 'function') {
    const isClass = typeof node.type.prototype === 'object' && node.type.prototype !== null && typeof node.type.prototype.render === 'function'
    // React hands children to a component inside props; the stub keeps them in
    // a sibling array, so they are folded back in here — otherwise a component
    // that renders `children` (PulseGlow) silently loses its whole subtree.
    const props = { ...node.props, children: node.children.length === 1 ? node.children[0] : node.children }
    const rendered = isClass ? new node.type(props).render() : node.type(props)
    return deepRender(rendered)
  }
  return { ...node, children: (node.children || []).map(deepRender) }
}

/** Count rendered elements whose className matches a pattern. */
function countByClass(element: any, pattern: RegExp): number {
  let total = 0
  const walk = (node: any): void => {
    if (node === null || node === undefined || typeof node !== 'object') return
    if (Array.isArray(node)) { for (const child of node) walk(child); return }
    const className = node.props && node.props.className
    if (typeof className === 'string' && pattern.test(className)) total += 1
    walk(node.children)
    return
  }
  walk(deepRender(element))
  return total
}

/** All text inside one rendered element (used to read button labels). */
function textOf(node: any): string {
  if (node === null || node === undefined || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  return textOf(node.children)
}

/** Every rendered element whose className matches a pattern. */
function findByClass(element: any, pattern: RegExp): any[] {
  const hits: any[] = []
  const walk = (node: any): void => {
    if (node === null || node === undefined || typeof node !== 'object') return
    if (Array.isArray(node)) { for (const child of node) walk(child); return }
    const className = node.props && node.props.className
    if (typeof className === 'string' && pattern.test(className)) hits.push(node)
    walk(node.children)
    return
  }
  walk(deepRender(element))
  return hits
}

const ITEMS = [
  { workspaceId: 'w1', title: 'web/app', path: '/repos/app', sessionIds: ['s1', 's2'] },
  { workspaceId: 'w2', title: 'plain', path: '/repos/plain', sessionIds: [] },
]
const BY_ID = {
  s1: { id: 's1', title: 'code the thing', updatedAt: Date.now(), cwd: '/repos/app' },
  s2: { id: 's2', title: 'archived chat', updatedAt: Date.now() - 1000, cwd: '/repos/app' },
  s3: { id: 's3', title: 'loose session', updatedAt: Date.now() - 2000, cwd: '/tmp' },
}
const SESSIONS = { byId: { ...BY_ID, s1: { ...BY_ID.s1, retainedBy: { mainView: 1 } } }, ids: ['s1', 's2', 's3'] }

test('the projects view renders folders, workspaces and their sessions', () => {
  const tree = renderWith({ prefs: {}, items: ITEMS, sessions: SESSIONS, pinned: [] })
  assert.ok(tree, 'render returned nothing')
  assert.ok(countByClass(tree, /bw-row/) >= 3, 'expected at least three rows')
  assert.equal(countByClass(tree, /bw-folder|bw-group/), 0, 'no explicit folders configured')
})

test('every view mode renders without throwing', () => {
  for (const viewMode of ['projects', 'workspaces', 'flat', 'time']) {
    const tree = renderWith({ prefs: { viewMode }, items: ITEMS, sessions: SESSIONS, pinned: [] })
    assert.ok(tree, viewMode + ' rendered nothing')
    assert.ok(countByClass(tree, /bw-row/) >= 3, viewMode + ' lost its rows')
  }
})

test('the archive filter and the pinned tray both render', () => {
  const archived = renderWith({ prefs: { archivedFilter: 'show' }, items: ITEMS, sessions: SESSIONS, pinned: [] })
  assert.ok(countByClass(archived, /bw-row/) >= 4, 'show-archived should add the archived row')
  const pinnedTree = renderWith({ prefs: {}, items: ITEMS, sessions: SESSIONS, pinned: ['s1'] })
  assert.ok(countByClass(pinnedTree, /bw-pinned/), 'the pinned tray did not render')
})

test('session rows expose an animation key and the universal ⋯ menu', () => {
  const tree = renderWith({ prefs: {}, items: ITEMS, sessions: SESSIONS, pinned: ['s1'] })
  const rows = findByClass(tree, /bw-session-row/)
  assert.ok(rows.length >= 3, 'expected workspace, tray and ungrouped session rows')
  const keys = rows.map((row: any) => row.props['data-row-key'])
  assert.ok(keys.every((key: any) => typeof key === 'string' && key !== ''), 'every session row needs a row key')
  assert.equal(new Set(keys).size, keys.length, 'row keys stay unique (the tray copy is not the workspace copy)')
  // The shipped tracker receives exactly the keys rendered this pass.
  const list = findByClass(tree, /bw-tree/)
  assert.equal(list.length, 1, 'one list container')
  assert.equal(Number(list[0].props['data-row-keys']), keys.length)
  // One ⋯ entry per row, opening the same menu as right-click.
  const menuButtons = findByClass(tree, /bw-menu-btn/)
  assert.equal(menuButtons.length, rows.length, 'every row carries the ⋯ entry')
  assert.equal(menuButtons[0].props['aria-haspopup'], 'menu')
  assert.equal(menuButtons[0].props['aria-label'], 'menu.more')
})

test('explicit folders, sections and custom styling render', () => {
  const tree = renderWith({
    prefs: {},
    items: ITEMS,
    sessions: SESSIONS,
    pinned: [],
    store: {
      folders: ['web'],
      workspaceGroups: [{ id: 'g1', name: 'group one' }],
      workspaceGroupById: { w1: 'g1' },
      styling: { 'workspace:w1': { color: '#5b8def', glow: 4 } },
      sessionsExpanded: { w1: false },
    },
  })
  assert.ok(countByClass(tree, /bw-workspace-group/) >= 1, 'the section group did not render')
  assert.ok(countByClass(tree, /bw-folder/) >= 1 || countByClass(tree, /bw-row/) >= 2, 'sections kept the workspace rows')
})

// ------------------------------------------------------------- status dots
// Frozen spec: running = plugin-drawn orange + breathing (follows the status
// breathing light), completed = official green, pending = official amber,
// read = no dot, and the session on screen never shows the green reminder.
const DOT_ITEMS = [
  { workspaceId: 'w1', title: 'web/app', path: '/repos/app', sessionIds: ['s1', 's2'] },
]
// The shell marks the session on screen with a mainView RETENTION on its
// summary (ui-workspace replaceMain); the list has no `current` field.
const dotSessions = (current: string | undefined) => ({
  byId: {
    s1: { id: 's1', title: 'running chat', updatedAt: Date.now(), cwd: '/repos/app', running: true, retainedBy: current === 's1' ? { mainView: 1 } : {} },
    s2: { id: 's2', title: 'finished chat', updatedAt: Date.now() - 1000, cwd: '/repos/app', completed: true, retainedBy: current === 's2' ? { mainView: 1 } : {} },
  },
  ids: ['s1', 's2'],
})

test('a running session draws the plugin orange dot and breathes by default', () => {
  const tree = renderWith({ prefs: {}, items: DOT_ITEMS, sessions: dotSessions(undefined), pinned: [] })
  const dots = findByClass(tree, /bw-state-dot/)
  assert.equal(dots.length, 2, 'the running and the unread session each draw one dot')
  const running = dots.find((el) => el.props.style.background === '#ff9f45')
  assert.ok(running, 'the running dot must be the frozen orange')
  assert.equal(running.props.style.width, 6, 'every dot uses the shared status-dot size')
  assert.equal(dots.filter((el) => el.props.style.width !== 6).length, 0, 'no state may draw a different diameter')
  assert.ok(dots.some((el) => el.props.style.background === '#3fb950'), 'the finished session draws the completed green')
  assert.equal(countByClass(tree, /bw-pulse/), 1, 'the running dot breathes by default')
})

test('turning the status breathing light off leaves the running dot static', () => {
  const tree = renderWith({ prefs: { statusPulse: false }, items: DOT_ITEMS, sessions: dotSessions(undefined), pinned: [] })
  assert.equal(findByClass(tree, /bw-state-dot/).filter((el) => el.props.style.background === '#ff9f45').length, 1, 'the running dot must stay')
  assert.equal(countByClass(tree, /bw-pulse/), 0, 'breathing off means no pulse wrapper')
})

test('turning the status dots off restores the host status light', () => {
  const tree = renderWith({ prefs: { statusDots: false }, items: DOT_ITEMS, sessions: dotSessions(undefined), pinned: [] })
  assert.equal(findByClass(tree, /bw-state-dot/).length, 0, 'no plugin-drawn dots')
  assert.equal(findByClass(tree, /bw-test-statedot/).length, 2, 'running and unread fall back to the host primitive')
  assert.equal(countByClass(tree, /bw-pulse/), 1, 'the breathing-light switch stays independent')
})

test('the session on screen never shows the completion reminder', () => {
  const tree = renderWith({ prefs: {}, items: DOT_ITEMS, sessions: dotSessions('s2'), pinned: [] })
  assert.equal(findByClass(tree, /bw-state-dot/).filter((el) => el.props.style.background === '#3fb950').length, 0, 'the viewed session must not draw the green dot')
  assert.equal(findByClass(tree, /bw-row-icon/).some((icon) => icon.props.title === 'status.completed'), false, 'and must not claim the completed label')
  assert.equal(findByClass(tree, /bw-state-dot/).length, 1, 'the other running session keeps its dot')
})

test('the on-screen flag survives an id-type mismatch, and the relay agrees', () => {
  // The host may hand the current id over as a number while row ids stay
  // strings (or the reverse); the row flag and the collapse relay must still
  // pick the same session.
  const items = [{ workspaceId: 'w1', title: 'web/app', path: '/repos/app', sessionIds: [2] }]
  const sessions = { byId: { 2: { id: 2, title: 'finished chat', updatedAt: Date.now(), cwd: '/repos/app', completed: true, retainedBy: { mainView: 1 } } }, ids: [2] }
  const tree = renderWith({ prefs: {}, items, sessions, pinned: [] })
  assert.equal(findByClass(tree, /bw-state-dot/).length, 0, 'a numeric row id must still match the string current')
  const collapsed = renderWith({ prefs: {}, items, sessions, pinned: [], store: { sessionsExpanded: { w1: false } } })
  assert.equal(countByClass(collapsed, /bw-pulse/), 0, 'the relay must suppress the same session')
})

// The host keeps live status (running / completion-unread / pending
// interaction) in its own store, NOT on the session list snapshot — these are
// the values the shipped sidebar actually receives.
const STATUS_ITEMS = [{ workspaceId: 'w1', title: 'web/app', path: '/repos/app', sessionIds: ['r1', 'c1', 'p1'] }]
const STATUS_SESSIONS = {
  byId: {
    r1: { id: 'r1', title: 'live running', updatedAt: Date.now(), cwd: '/repos/app' },
    c1: { id: 'c1', title: 'finished unread', updatedAt: Date.now() - 1, cwd: '/repos/app' },
    p1: { id: 'p1', title: 'waiting for you', updatedAt: Date.now() - 2, cwd: '/repos/app' },
  },
  ids: ['r1', 'c1', 'p1'],
  current: undefined,
}
const STATUS_STORE = new Map([
  ['r1', { running: true }],
  ['c1', { completionUnread: true }],
  ['p1', { pendingInteraction: { kind: 'approval' } }],
])

test('live status comes from the host status store, not the list snapshot', () => {
  // The needs-you overview repeats a waiting row on purpose (its own test
  // below); this one is about the dot the tree row draws, so it starts with
  // the overview switched off.
  const tree = renderWith({ prefs: { pendingOverview: false }, items: STATUS_ITEMS, sessions: STATUS_SESSIONS, pinned: [], statuses: STATUS_STORE })
  assert.equal(findByClass(tree, /bw-state-dot/).filter((el) => el.props.style.background === '#ff9f45').length, 1, 'the running session must draw the orange dot')
  assert.equal(countByClass(tree, /bw-pulse/), 1, 'only the running dot breathes')
  const colors = findByClass(tree, /bw-state-dot/).map((el) => el.props.style.background).sort()
  assert.deepEqual(colors, ['#3fb950', '#d29922', '#ff9f45'], 'unread -> green, pending -> amber, running -> orange')
  assert.deepEqual(findByClass(tree, /bw-state-dot/).map((el) => el.props.style.width), [6, 6, 6], 'every state draws the same diameter')
})

test('the needs-you overview repeats the waiting session under its own row key', () => {
  const tree = renderWith({ prefs: {}, items: STATUS_ITEMS, sessions: STATUS_SESSIONS, pinned: [], statuses: STATUS_STORE })
  assert.equal(findByClass(tree, /bw-pending-section/).length, 1, 'the overview is rendered above the tree')
  // Waiting is the only state the overview collects here.
  const amber = findByClass(tree, /bw-state-dot/).filter((el) => el.props.style.background === '#d29922')
  assert.equal(amber.length, 2, 'the tree row plus its overview copy')
  const keys = findByClass(tree, /bw-session-row/).map((el) => el.props['data-row-key'])
  assert.ok(keys.includes('p1'), 'the tree row keeps its own key')
  assert.ok(keys.includes('p1-pending'), 'the overview copy needs a distinct key for the FLIP tracker')
})

test('a failed turn draws the red dot and counts as a needs-you row', () => {
  const sessions = {
    byId: {
      f1: { id: 'f1', title: 'failed turn', updatedAt: Date.now(), cwd: '/repos/app', projectionValues: { conversationContinuation: 12 } },
    },
    ids: ['f1'],
    current: undefined,
  }
  const items = [{ workspaceId: 'w1', title: 'web/app', path: '/repos/app', sessionIds: ['f1'] }]
  const tree = renderWith({ prefs: { pendingOverview: false }, items, sessions, pinned: [], statuses: new Map([['f1', {}]]) })
  const dots = findByClass(tree, /bw-state-dot/)
  assert.equal(dots.length, 1)
  assert.equal(dots[0].props.style.background, '#f85149', 'a failed turn is red, not green')
  // Collapsed, the workspace reports the number behind the glow.
  const collapsed = renderWith({ prefs: { pendingOverview: false }, items, sessions, pinned: [], statuses: new Map([['f1', {}]]), store: { sessionsExpanded: { w1: false } } })
  const pill = findByClass(collapsed, /bw-count-pill/)
  assert.equal(pill.length, 1, 'the collapsed container carries a count pill')
  assert.equal(pill[0].props.title, '1 state.short.failed')
})

test('a running subagent keeps its parent row on the running dot', () => {
  const items = [{ workspaceId: 'w1', title: 'web/app', path: '/repos/app', sessionIds: ['parent', 'kid'] }]
  const sessions = {
    byId: {
      parent: { id: 'parent', title: 'parent', updatedAt: Date.now(), cwd: '/repos/app' },
      kid: { id: 'kid', title: 'kid', updatedAt: Date.now(), cwd: '/repos/app', parentId: 'parent', origin: 'subagent' },
    },
    ids: ['parent', 'kid'],
    current: undefined,
  }
  const tree = renderWith({ prefs: {}, items, sessions, pinned: [], statuses: new Map([['kid', { running: true }]]) })
  assert.equal(findByClass(tree, /bw-state-dot/).length, 1, 'the parent row shows the running dot for its subagent')
})

test('a subagent running only in the list snapshot still lights the parent row', () => {
  const items = [{ workspaceId: 'w1', title: 'web/app', path: '/repos/app', sessionIds: ['parent', 'kid'] }]
  const sessions = {
    byId: {
      parent: { id: 'parent', title: 'parent', updatedAt: Date.now(), cwd: '/repos/app' },
      kid: { id: 'kid', title: 'kid', updatedAt: Date.now(), cwd: '/repos/app', parentId: 'parent', origin: 'subagent', running: true },
    },
    ids: ['parent', 'kid'],
    current: undefined,
  }
  // The status store knows the child but reports no running flag yet: the list
  // snapshot is the only place its running state exists (official fallback).
  const tree = renderWith({ prefs: {}, items, sessions, pinned: [], statuses: new Map([['kid', {}]]) })
  assert.equal(findByClass(tree, /bw-state-dot/).length, 1, 'the list-snapshot running flag still counts for a subagent child')
})

test('the running dot is a real box, not a collapsed inline span', () => {
  // The dot lives inside the .bw-pulse wrapper, so it is NOT a grid item of the
  // row icon: without an explicit display an inline span ignores width/height
  // and the dot renders invisible (this shipped once — the row shifted instead).
  const rule = CSS_TEXT.match(/\.bw-state-dot\{[^}]*\}/)
  assert.ok(rule, 'the .bw-state-dot rule is missing')
  assert.match(rule[0], /display:(inline-block|block|inline-flex)/, 'the running dot must establish a box')
  const pulse = CSS_TEXT.match(/\.bw-pulse\{[^}]*\}/)
  assert.ok(pulse, 'the .bw-pulse rule is missing')
  assert.match(pulse[0], /display:(inline-flex|inline-block|block)/, 'the pulse wrapper must not collapse to zero width')
})

test('a collapse relay does not bubble the completion of the session on screen', () => {
  const collapsed = { sessionsExpanded: { w1: false } }
  const hidden = renderWith({ prefs: {}, items: DOT_ITEMS, sessions: dotSessions(undefined), pinned: [], store: collapsed })
  assert.ok(countByClass(hidden, /bw-pulse/) >= 1, 'a hidden completion still bubbles outward')
  const viewed = renderWith({ prefs: {}, items: DOT_ITEMS, sessions: dotSessions('s2'), pinned: [], store: collapsed })
  assert.equal(countByClass(viewed, /bw-pulse/), 0, 'the viewed session must not bubble a completion outward')
})

// -------------------------------------------------------------- tab strip
const stripSeat = registered.get('conversation.header.leading')
assert.ok(stripSeat, 'the tab strip seat was not registered')

/** Render the strip with the standard-kit pieces it reads: sessions + prefs. */
function renderStrip(sessionsState: any, workspacesState?: any, prefs?: Record<string, unknown>): any {
  const wrapper = stripSeat({
    useSessions: (selector: (s: any) => any) => selector(sessionsState),
    useSessionStatus: (selector: (s: any) => any) => selector(new Map()),
    useWorkspaces: (selector: (s: any) => any) => selector(workspacesState || { items: [], phase: 'ready', archivedSessionIds: [] }),
    useStore: (selector: (s: any) => any) => selector({ prefs: prefs || {} }),
    t: (key: string) => key,
    open: () => {},
    newSession: () => {},
  })
  const inner = wrapper && wrapper.children && wrapper.children[0]
  assert.ok(inner && typeof inner.type === 'function', 'the strip seat did not produce a component element')
  return deepRender(inner.type(inner.props))
}

/** The strip's chips are hosts of class "bw-tab" (never "bw-tab-close" et al). */
const CHIP = /^bw-tab(?:$|\s)/

test('the strip draws one chip for the session on screen and marks it active', () => {
  const sessions = { byId: { a: { id: 'a', displayTitle: 'chat a', retainedBy: { mainView: 1 } } }, ids: ['a'] }
  const tree = renderStrip(sessions)
  const chips = findByClass(tree, CHIP)
  assert.equal(chips.length, 1, 'the session on screen must own exactly one chip')
  assert.equal(chips[0].props['data-bw-active'], '1', 'the chip of the session on screen is the active one')
  const label = findByClass(tree, /bw-tab-label/)[0]
  assert.deepEqual(label.children, ['chat a'], 'the chip is labelled with the session title')
})

test('a provisional New Session chip uses the localized blank title', () => {
  // A newly created session is blank until the first prompt: the chip must not
  // leak the raw session id as its label.
  const sessions = { byId: { n: { id: 'n', blank: true, retainedBy: { mainView: 1 } } }, ids: ['n'] }
  const tree = renderStrip(sessions)
  assert.equal(findByClass(tree, CHIP).length, 1, 'the new session still gets a chip')
  assert.deepEqual(findByClass(tree, /bw-tab-label/)[0].children, ['session.new'])
})


test('the strip ends with a + that starts a new session', () => {
  // The button mirrors the shell's own "New session" (workspace +, Ctrl+N): it
  // asks the host to create the session instead of inventing one, so it must be
  // reachable no matter what the strip contains — including an empty one.
  const sessions = { byId: { a: { id: 'a', displayTitle: 'chat a', retainedBy: { mainView: 1 } } }, ids: ['a'] }
  const calls: string[] = []
  const wrapper = stripSeat({
    useSessions: (selector: (s: any) => any) => selector(sessions),
    useSessionStatus: (selector: (s: any) => any) => selector(new Map()),
    useWorkspaces: (selector: (s: any) => any) => selector({ items: [], phase: 'ready', archivedSessionIds: [] }),
    useStore: (selector: (s: any) => any) => selector({ prefs: {} }),
    t: (key: string) => key,
    open: () => {},
    newSession: () => { calls.push('new') },
  })
  const inner = wrapper.children[0]
  const tree = deepRender(inner.type(inner.props))
  const button = findByClass(tree, /^bw-tabs-new$/)[0]
  assert.ok(button, 'the new-session button did not render')
  assert.equal(button.type, 'button', 'it must be a real button, not a div')
  assert.equal(button.props['aria-label'], 'session.new', 'and it is labelled like the shell button')
  assert.equal(typeof button.props.title, 'string', 'with a hover title')
  button.props.onClick({ stopPropagation: () => {} })
  assert.deepEqual(calls, ['new'], 'the click asks the host for a new session')
})

test('the + survives after the last tab is closed', () => {
  // Closing every chip used to unmount the whole bar, stranding the user with no
  // way to reopen anything from the strip. The "+" must stay put.
  const empty = { byId: {}, ids: [] }
  const wrapper = stripSeat({
    useSessions: (selector: (s: any) => any) => selector(empty),
    useSessionStatus: (selector: (s: any) => any) => selector(new Map()),
    useWorkspaces: (selector: (s: any) => any) => selector({ items: [], phase: 'ready', archivedSessionIds: [] }),
    useStore: (selector: (s: any) => any) => selector({ prefs: {} }),
    t: (key: string) => key,
    open: () => {},
    newSession: () => {},
  })
  const inner = wrapper && wrapper.children && wrapper.children[0]
  const tree = inner && typeof inner.type === 'function' ? deepRender(inner.type(inner.props)) : null
  assert.ok(tree, 'the bar must still render with no tabs')
  assert.equal(findByClass(tree, /^bw-tabs-new$/).length, 1, 'the new-session button is the way back')
  assert.equal(findByClass(tree, /^bw-tab(?:$|\s)/).length, 0, 'and no phantom chips')
})

test('the strip can be switched off from the plugin settings', () => {
  const sessions = { byId: { a: { id: 'a', displayTitle: 'chat a', retainedBy: { mainView: 1 } } }, ids: ['a'] }
  assert.equal(renderStrip(sessions, undefined, { showTabs: false }), null, 'tabs off renders no strip at all')
  assert.ok(renderStrip(sessions, undefined, { showTabs: true }), 'tabs on still renders')
  assert.ok(renderStrip(sessions, undefined, {}), 'a missing preference defaults to on')
})

test('the strip drops its dots when status dots are switched off', () => {
  const sessions = { byId: { a: { id: 'a', displayTitle: 'chat a', running: true, retainedBy: { mainView: 1 } } }, ids: ['a'] }
  const on = renderStrip(sessions)
  assert.equal(findByClass(on, /bw-state-dot/).length, 1, 'the running chip draws the plugin dot by default')
  const off = renderStrip(sessions, undefined, { statusDots: false })
  assert.equal(findByClass(off, /bw-state-dot/).length, 0, 'dots off: no plugin dots in the strip')
  assert.equal(findByClass(off, /bw-tab-dot/).length, 0, 'and no placeholder dots either')
  assert.equal(findByClass(off, CHIP).length, 1, 'the chip itself stays')
})

// ------------------------------------------------------- plugin settings page
const settingsSeat = registered.get('plugins.bundle.config')
assert.ok(settingsSeat, 'the plugin settings page was not registered')

/** Render the plugin page with a stub store + recording actions. */
function renderSettings(prefs: Record<string, unknown>, calls: Array<[string, unknown]>): any {
  const actions = {
    setPref: (key: string, value: unknown) => { calls.push([key, value]) },
    setViewMode: () => {},
    setTimeDirection: () => {},
    setSortOrder: () => {},
    setArchivedFilter: () => {},
  }
  const wrapper = settingsSeat({ view: 'page', useStore: (selector: (s: any) => any) => selector({ prefs }), actions, t: (key: string) => key })
  const inner = wrapper && wrapper.children && wrapper.children[0]
  assert.ok(inner && typeof inner.type === 'function', 'the settings seat did not produce a component element')
  return deepRender(inner.type(inner.props))
}

test('tab width controls save numeric bounds and restore an empty field', () => {
  const calls: Array<[string, unknown]> = []
  const fields = findByClass(renderSettings({}, calls), /bw-tab-width/)
  assert.deepEqual(fields.map(({ props: p }) => [p.min, p.defaultValue, p.max]), [[56, 72, 120], [120, 200, 480]])
  const edit = (i: number, value: string) => {
    const currentTarget = { value }
    fields[i].props.onBlur({ currentTarget })
    return currentTarget.value
  }
  assert.equal(edit(0, ''), '72')
  edit(0, '62')
  edit(1, '260')
  assert.equal(edit(1, '999'), '480')
  assert.deepEqual(calls, [['minTabWidth', 62], ['maxTabWidth', 260], ['maxTabWidth', 480]])
})

test('the tab strip applies saved widths and tolerates missing or malformed preferences', () => {
  const widths = (prefs: Record<string, unknown>) =>
    findByClass(renderStrip({ byId: {}, ids: [] }, undefined, prefs), /^bw-tabs$/)[0].props.style
  assert.deepEqual(widths({}), { '--bw-tab-min': '72px', '--bw-tab-max': '200px' })
  assert.deepEqual(widths({ minTabWidth: 62, maxTabWidth: 260 }), { '--bw-tab-min': '62px', '--bw-tab-max': '260px' })
  assert.deepEqual(widths({ minTabWidth: 900, maxTabWidth: -1 }), { '--bw-tab-min': '120px', '--bw-tab-max': '120px' })
  assert.deepEqual(widths({ minTabWidth: null, maxTabWidth: 'bad' }), widths({}))
})

test('the plugin settings page exposes the native-fallback switches', () => {
  const calls: Array<[string, unknown]> = []
  const tree = renderSettings({}, calls)
  const switches = findByClass(tree, /^bw-switch(?:$|\s)/)
  assert.equal(switches.length, 8, 'eight toggles: tabs, new-tab clicks, enhanced search, dots, chains, breathing light, badges, auto colour')
  assert.deepEqual(switches.map((node) => node.props['aria-checked']), [true, true, true, true, true, true, true, false], 'only the new-item colour starts off')
  switches[0].props.onClick()
  switches[2].props.onClick()
  switches[3].props.onClick()
  assert.deepEqual(calls, [['showTabs', false], ['enhancedSearch', false], ['statusDots', false]], 'the new switches write their prefs')
  // The click gesture is a real preference: turning it off restores replace-in-place.
  const replaced = renderSettings({ newTabOnClick: false }, [])
  assert.equal(findByClass(replaced, /^bw-switch(?:$|\s)/)[1].props['aria-checked'], false, 'stored off state reaches the switch')
})

test('the plugin settings page offers density tiers and a session budget', () => {
  const calls: Array<[string, unknown]> = []
  const tree = renderSettings({}, calls)
  // Density: three tiers in one segmented control.
  const densityLabels = ['settings.density.comfortable', 'settings.density.compact', 'settings.density.dense']
  const densityButtons = findByClass(tree, /^bw-seg-btn(?:$|\s)/).filter((node) => densityLabels.includes(textOf(node)))
  assert.equal(densityButtons.length, 3, 'three density tiers')
  densityButtons[1].props.onClick()
  assert.deepEqual(calls, [['density', 'compact']], 'picking a tier writes the preference')
  // Session budget: 5 / 10 / 20 / all, defaulting to the five-row tier.
  const limitLabels = ['settings.sessionLimit.5', 'settings.sessionLimit.10', 'settings.sessionLimit.20', 'settings.sessionLimit.all']
  const limitButtons = findByClass(tree, /^bw-seg-btn(?:$|\s)/).filter((node) => limitLabels.includes(textOf(node)))
  assert.equal(limitButtons.length, 4, 'four session-budget choices')
  assert.equal(limitButtons[0].props['aria-checked'], true, 'the five-row tier is the default')
  limitButtons[2].props.onClick()
  assert.deepEqual(calls, [['density', 'compact'], ['sessionLimit', 20]], 'picking a budget stores the number')
})

// ------------------------------------------------- sidebar click gesture
// The tab list is module state inside the bundle, and the strip renders from it,
// so a click is observed by re-rendering the strip and reading its chip ids. This
// test runs the whole gesture sequence in order because each step feeds the next
// one the active tab the real handler would have set (the harness's effects are
// inert, so nothing else can seed that state).
const chipIds = (sessionsState: any, prefs?: Record<string, unknown>): string[] => {
  const tree = renderStrip(sessionsState, undefined, prefs)
  return findByClass(tree, CHIP).map((chip) => String(chip.props['data-bw-tab-id']))
}

/** A session row's own clickable host, found by its rendered label. */
function sessionRowHost(tree: any, label: string): any {
  const texts = (node: any, out: string[]): string[] => {
    if (node === null || node === undefined) return out
    if (typeof node === 'string' || typeof node === 'number') { out.push(String(node)); return out }
    if (Array.isArray(node)) { for (const child of node) texts(child, out); return out }
    if (typeof node === 'object') texts(node.children, out)
    return out
  }
  const rows = findByClass(tree, /bw-session-row/).filter((row) => row.props['data-bw-context'] === 'session')
  const hit = rows.find((row) => texts(row, []).includes(label))
  assert.ok(hit, 'the session row "' + label + '" did not render')
  return hit
}

test('sidebar clicks open new tabs, and Shift switches to replace-in-place', () => {
  const chats: Record<string, any> = {
    p1: { id: 'p1', title: 'chat p1' },
    p2: { id: 'p2', title: 'chat p2' },
    p3: { id: 'p3', title: 'chat p3' },
    p4: { id: 'p4', title: 'chat p4' },
    r1: { id: 'r1', title: 'chat r1' },
  }
  const sessions = {
    byId: { ...chats, p1: { ...chats.p1, retainedBy: { mainView: 1 } } },
    ids: ['p1', 'p2', 'p3', 'p4', 'r1'],
  }
  const items = [{ workspaceId: 'w1', title: 'web/app', path: '/repos/app', sessionIds: ['p1', 'p2', 'p3', 'p4', 'r1'] }]
  const tree = renderWith({ prefs: {}, items, sessions, pinned: [] })

  // A plain click must ADD a tab: the page being read stays open. The strip is
  // empty in this harness (its sync effect is inert), so the click seeds the
  // session on screen as a chip first — exactly what a fresh browser does.
  sessionRowHost(tree, 'chat p2').props.onClick({ shiftKey: false })
  assert.deepEqual(chipIds(sessions), ['p1', 'p2'], 'the first plain click keeps the open page and adds its own tab')

  sessionRowHost(tree, 'chat p3').props.onClick({ shiftKey: false })
  assert.deepEqual(chipIds(sessions), ['p1', 'p2', 'p3'], 'a second plain click grows the strip instead of overwriting')

  // Shift is the escape hatch: the strip does not grow. This chip is already open
  // elsewhere, so the rule that a session never owns two chips applies — the tab
  // being replaced is dropped and the existing chip takes over.
  sessionRowHost(tree, 'chat p1').props.onClick({ shiftKey: true })
  assert.deepEqual(chipIds(sessions), ['p1', 'p2'], 'Shift replaces instead of growing, and never duplicates a chip')

  // A session that is NOT open yet shows the plain swap: the ACTIVE tab (p1, the
  // one the Shift click above selected) takes the new session, everything else
  // keeps its slot, and the count does not change.
  sessionRowHost(tree, 'chat p4').props.onClick({ shiftKey: true })
  assert.deepEqual(chipIds(sessions), ['p4', 'p2'], 'Shift swaps the active tab in place for a new session')
  assert.equal(chipIds(sessions).length, 2, 'a replace never grows the strip')

  // Turning the preference off restores the old gesture for plain clicks: the
  // ACTIVE tab (p4) takes the clicked session and the count stays.
  const replaced = renderWith({ prefs: { newTabOnClick: false }, items, sessions, pinned: [] })
  sessionRowHost(replaced, 'chat r1').props.onClick({ shiftKey: false })
  assert.deepEqual(chipIds(sessions, { newTabOnClick: false }), ['r1', 'p2'], 'with the preference off a plain click replaces')

  // …and flips Shift back to "open a new tab".
  sessionRowHost(replaced, 'chat p3').props.onClick({ shiftKey: true })
  assert.deepEqual(chipIds(sessions, { newTabOnClick: false }), ['r1', 'p2', 'p3'], 'so Shift now grows the strip')
})

test('header overrides only apply while tabs are shown', () => {
  // CSS_TEXT is one joined stylesheet string: every header override must sit
  // under the html:not([data-bw-tabs-off]) scope, so turning tabs off restores
  // the shell's own header layout.
  const occurrences = CSS_TEXT.split('header[data-window-drag]').length - 1
  const scoped = (CSS_TEXT.match(/html:not\(\[data-bw-tabs-off\]\) header\[data-window-drag\]/g) || []).length
  assert.equal(occurrences, 7, 'seven header overrides exist')
  assert.equal(scoped, occurrences, 'every header override is scoped to tabs-on')
})

// ------------------------------------------------------ B10: appearance
test('density tiers put one class on the root and leave comfortable bare', () => {
  const rootOf = (tree: any): string => {
    const root = findByClass(tree, /^bw-root(?:$|\s)/)[0]
    assert.ok(root, 'the sidebar root is missing')
    return String(root.props.className)
  }
  const comfortable = rootOf(renderWith({ prefs: {}, items: ITEMS, sessions: SESSIONS, pinned: [] }))
  assert.doesNotMatch(comfortable, /bw-density-/, 'the default tier adds no class')
  assert.match(rootOf(renderWith({ prefs: { density: 'compact' }, items: ITEMS, sessions: SESSIONS, pinned: [] })), /bw-density-compact/)
  assert.match(rootOf(renderWith({ prefs: { density: 'dense' }, items: ITEMS, sessions: SESSIONS, pinned: [] })), /bw-density-dense/)
})

test('the corner badges switch removes the archive and pin marks', () => {
  const options = { prefs: { archivedFilter: 'show' }, archived: ['s2'], items: ITEMS, sessions: SESSIONS, pinned: [] }
  const on = renderWith(options)
  assert.equal(countByClass(on, /bw-archive-mark/), 1, 'an archived row marks itself')
  const off = renderWith({ ...options, prefs: { archivedFilter: 'show', badges: false } })
  assert.equal(countByClass(off, /bw-archive-mark/), 0, 'badges off: no archive mark')
  assert.equal(countByClass(off, /bw-session-row/), countByClass(on, /bw-session-row/), 'the rows themselves stay')
})

test('an emoji in the stored style replaces the workspace glyph', () => {
  const tree = renderWith({
    store: { styling: { 'workspace:w1': { emoji: '🚀' } } },
    items: ITEMS,
    sessions: SESSIONS,
    pinned: [],
  })
  const emoji = findByClass(tree, /^bw-emoji$/)
  assert.equal(emoji.length, 1, 'the emoji glyph rendered for the styled workspace')
  assert.equal(textOf(emoji[0]), '🚀')
})

test('a workspace with its own archive filter is marked', () => {
  const tree = renderWith({
    store: { workspaceArchived: { w1: 'show' } },
    items: ITEMS,
    sessions: SESSIONS,
    pinned: [],
  })
  const marks = findByClass(tree, /^bw-filter-mark$/)
  assert.equal(marks.length, 1, 'only the overriding workspace is marked')
  assert.equal(textOf(marks[0]), 'wsFilter.badge')
  const plain = renderWith({ items: ITEMS, sessions: SESSIONS, pinned: [] })
  assert.equal(countByClass(plain, /bw-filter-mark/), 0, 'following the global filter shows no mark')
})

test('a pinned workspace leaves the tree and leads the panel', () => {
  const pinned: string[] = []
  // Both workspaces hold a session, so neither is hidden by the archive filter
  // and the tree still has one row once the pinned one leaves it.
  const items = [ITEMS[0], { ...ITEMS[1], sessionIds: ['s3'] }]
  const tree = renderWith({
    store: { pinnedWorkspaces: ['w1'] },
    actionOverrides: { toggleWorkspacePin: (id: string) => pinned.push(id) },
    items,
    sessions: SESSIONS,
    pinned: [],
  })
  assert.equal(countByClass(tree, /bw-pinned-ws-section/), 1, 'the pinned-workspace section rendered')
  // Two workspaces: w1 in the pinned section, w2 still under the tree.
  assert.equal(countByClass(tree, /bw-workspace-pinned/), 1, 'exactly one row carries the pinned mark')
  const rows = findByClass(tree, /^bw-row(?:$|\s)/).filter((el) => el.props && el.props['data-bw-context'] === 'workspace')
  assert.equal(rows.length, 2, 'the pinned workspace is not duplicated in the tree')
  const unpin = findByClass(tree, /^bw-icon-btn(?:$|\s)/).filter((node) => node.props['aria-label'] === 'menu.unpinWorkspace')
  assert.equal(unpin.length, 1, 'the pinned row offers its unpin control')
  unpin[0].props.onClick({ stopPropagation: () => {} })
  assert.deepEqual(pinned, ['w1'])
})

test('the session budget hides rows behind a load-more footer', () => {
  const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g']
  const byId: Record<string, any> = {}
  for (const id of ids) byId[id] = { id, title: 'chat ' + id, updatedAt: 1000 }
  const calls: Array<[string, number]> = []
  const tree = renderWith({
    prefs: { sessionLimit: 5 },
    items: [{ workspaceId: 'w1', title: 'w1', path: '/tmp/w1', sessionIds: ids }],
    sessions: { byId, ids },
    pinned: [],
    actionOverrides: { setSessionLimit: (id: string, limit: number) => calls.push([id, limit]) },
  })
  assert.equal(countByClass(tree, /bw-session-row/), 5, 'only the first tier renders')
  const more = findByClass(tree, /^bw-more(?:$|\s)/)[0]
  assert.ok(more, 'the load-more footer is missing')
  assert.equal(textOf(more), 'sessions.more2', 'the footer reports the hidden rows')
  more.props.onClick()
  assert.deepEqual(calls, [['w1', 10]], 'loading grows the budget by one tier')
})

test('the load-more count ignores sessions inside a collapsed group', () => {
  const ids: string[] = []
  const byId: Record<string, any> = {}
  for (let index = 1; index <= 5; index += 1) {
    const id = 'g' + index
    ids.push(id)
    byId[id] = { id, title: 'group/' + id, updatedAt: 1000 }
  }
  for (let index = 1; index <= 10; index += 1) {
    const id = 'top' + index
    ids.push(id)
    byId[id] = { id, title: 'top' + index, updatedAt: 1000 }
  }
  const tree = renderWith({
    prefs: { sessionLimit: 5 },
    store: { sessionGroups: { 'w1|group': false } },
    items: [{ workspaceId: 'w1', title: 'w1', path: '/tmp/w1', sessionIds: ids }],
    sessions: { byId, ids },
    pinned: [],
  })
  // Five top-level rows render; the five sessions inside the collapsed "group"
  // are revealed by expanding it, not by the budget.
  assert.equal(countByClass(tree, /bw-session-row/), 5, 'only the top-level tier renders')
  const more = findByClass(tree, /^bw-more(?:$|\s)/)[0]
  assert.ok(more, 'the footer is missing')
  assert.equal(textOf(more), 'sessions.more5', 'the footer counts only the budget-hidden rows')
})

