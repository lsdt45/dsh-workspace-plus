/**
 * Search overlay — the Codex-style floating panel behind the sidebar's search
 * button (ui/search-overlay.ts + ui/search-host.ts) and the layout wiring that
 * opens it (browser/layout.ts).
 *
 * The component is rendered with a minimal hook runtime rather than the inert
 * stubs used by the side-effect-free render tests: the panel's whole contract
 * is interactive (open → type → local + Host content results → keyboard), so
 * state updates, effects and the debounce have to actually run.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { installPlatform } from '../src/client/platform.ts'
import { createLayout } from '../src/client/browser/layout.ts'
import { CSS_TEXT } from '../src/client/styles.ts'
import { SearchOverlay } from '../src/client/ui/search-overlay.ts'

// ------------------------------------------------------------- hook runtime
interface EffectRecord { deps?: any[]; cleanup?: (() => void) | undefined }

class Runtime {
  records: any[] = []
  effects: EffectRecord[] = []
  hookIndex = 0
  pendingEffects: Array<{ index: number; fn: () => any }> = []
  dirty = false
  component: (props: any) => any = () => null
  props: any = null
  tree: any = null

  useState(initial: any): any[] {
    const index = this.hookIndex++
    if (this.records[index] === undefined) {
      this.records[index] = { value: typeof initial === 'function' ? initial() : initial }
    }
    const record = this.records[index]
    const setter = (next: any): void => {
      const value = typeof next === 'function' ? next(record.value) : next
      if (Object.is(value, record.value)) return
      record.value = value
      this.dirty = true
    }
    return [record.value, setter]
  }

  useRef(initial: any): { current: any } {
    const index = this.hookIndex++
    if (this.records[index] === undefined) this.records[index] = { current: initial }
    return this.records[index]
  }

  useMemo(factory: () => any, deps?: any[]): any {
    const index = this.hookIndex++
    const previous = this.records[index]
    if (previous && deps && previous.deps && sameDeps(deps, previous.deps)) return previous.value
    const value = factory()
    this.records[index] = { deps: deps ? deps.slice() : undefined, value }
    return value
  }

  useEffect(fn: () => any, deps?: any[]): void {
    const index = this.hookIndex++
    const previous = this.effects[index]
    if (previous && deps && previous.deps && sameDeps(deps, previous.deps)) return
    this.effects[index] = { deps: deps ? deps.slice() : undefined, cleanup: previous ? previous.cleanup : undefined }
    this.pendingEffects.push({ index, fn })
  }

  render(props: any): any {
    this.props = props
    for (let pass = 0; pass < 30; pass++) {
      this.hookIndex = 0
      this.pendingEffects = []
      this.tree = this.component(props)
      for (const pending of this.pendingEffects) {
        const record = this.effects[pending.index]
        if (record.cleanup) {
          try { record.cleanup() } catch { /* cleanup is best-effort */ }
        }
        const cleanup = pending.fn()
        record.cleanup = typeof cleanup === 'function' ? cleanup : undefined
      }
      if (!this.dirty) return this.tree
      this.dirty = false
    }
    throw new Error('render did not settle')
  }

  /** Let promise callbacks run, then repaint if a resolved request changed state. */
  async settle(): Promise<void> {
    for (let round = 0; round < 12; round++) {
      while (this.dirty) this.render(this.props)
      await Promise.resolve()
      if (!this.dirty) {
        await new Promise((resolve) => setTimeout(resolve, 0))
        if (!this.dirty) return
      }
    }
    throw new Error('async state never settled')
  }

  unmount(): void {
    for (const record of this.effects) {
      if (record.cleanup) { try { record.cleanup() } catch { /* ignore */ } }
    }
    this.effects = []
    this.records = []
  }
}

const sameDeps = (left: any[], right: any[]): boolean => left.length === right.length && left.every((value, index) => Object.is(value, right[index]))

let activeRuntime: Runtime | null = null

/** React facade: the component reads the platform handles, which route here. */
const reactFacade = {
  createElement: (type: any, props: any, ...children: any[]) => ({ type, props: props || {}, children }),
  Component: class Component { props: any; constructor(props: any) { this.props = props } },
  useState: (value: any) => activeRuntime!.useState(value),
  useRef: (value: any) => activeRuntime!.useRef(value),
  useMemo: (factory: () => any, deps?: any[]) => activeRuntime!.useMemo(factory, deps),
  useEffect: (fn: () => any, deps?: any[]) => activeRuntime!.useEffect(fn, deps),
  useLayoutEffect: (fn: () => any, deps?: any[]) => activeRuntime!.useEffect(fn, deps),
}

const uiStub = {
  IconSearchOutline16: (props: any) => reactFacade.createElement('svg', { width: props && props.size, className: 'test-icon' }),
  Modal: (props: any) => reactFacade.createElement('div', { className: 'test-modal' }, props.children),
}

installPlatform((name: string) => {
  const modules: Record<string, any> = {
    react: reactFacade,
    '@deepseek-ai/dsh-client-store': {
      defineStore: (definition: any) => {
        const state = definition.init()
        const actions: Record<string, any> = {}
        for (const [actionName, action] of Object.entries(definition.actions || {}) as Array<[string, any]>) {
          actions[actionName] = (...args: any[]) => action(state, ...args)
        }
        return { definition, state, actions }
      },
    },
    '@deepseek-ai/dsh-client-ui-primitives': uiStub,
  }
  if (!(name in modules)) throw new Error('unexpected platform module: ' + name)
  return modules[name]
})

// ------------------------------------------------------------- DOM helpers
const walk = (node: any, visit: (element: any) => void): void => {
  if (node === null || node === undefined || typeof node !== 'object') return
  if (Array.isArray(node)) { for (const child of node) walk(child, visit); return }
  visit(node)
  for (const child of node.children || []) walk(child, visit)
}

const findAll = (tree: any, predicate: (element: any) => boolean): any[] => {
  const hits: any[] = []
  walk(tree, (element) => { if (predicate(element)) hits.push(element) })
  return hits
}

const byClass = (tree: any, name: string): any[] => findAll(tree, (element) => {
  const className = element.props && element.props.className
  return typeof className === 'string' && className.split(/\s+/).includes(name)
})

const textOf = (node: any): string => {
  if (node === null || node === undefined || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  return textOf(node.children)
}

const renderOverlay = (props: Record<string, any>) => {
  const runtime = new Runtime()
  runtime.component = SearchOverlay
  activeRuntime = runtime
  const tree = runtime.render({
    open: true,
    candidates: CANDIDATES,
    limit: 20,
    onOpen: () => {},
    onClose: () => {},
    t: (key: string, vars?: any) => (vars && vars.n !== undefined ? key + ':' + vars.n : key),
    ...props,
  })
  return { runtime, tree }
}

const CANDIDATES = [
  { id: 'a', title: 'Git commit and push', workspace: 'web-frontend', updatedAt: 300 },
  { id: 'b', title: 'Plan review', workspace: 'mobile-app', updatedAt: 500 },
  { id: 'c', title: 'Ordinary chat', workspace: '', updatedAt: 400 },
]

const typeQuery = (runtime: Runtime, tree: any, query: string) => {
  const input = byClass(tree, 'bw-search-input')[0]
  assert.ok(input, 'the search field is missing')
  input.props.onChange({ target: { value: query } })
  return runtime.render(runtime.props)
}

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

const pressKey = (tree: any, key: string) => {
  const root = byClass(tree, 'bw-search-overlay')[0]
  assert.ok(root, 'the overlay root is missing')
  let defaultPrevented = false
  let propagationStopped = false
  root.props.onKeyDown({ key, preventDefault: () => { defaultPrevented = true }, stopPropagation: () => { propagationStopped = true } })
  return { defaultPrevented, propagationStopped }
}

// ------------------------------------------------- layout wiring (openers)
const layoutInput = (overrides: Record<string, any>): any => ({
  actions: {}, bodyRows: null, createWorkspace: () => {}, ctx: null, ctxItems: () => [], ctxSubmenu: null,
  customize: null, deleting: false, deletingRef: { current: false }, dialog: null, errorText: null,
  expandSidebar: () => {}, fail: () => {}, flowOpen: false, flowParent: '', handleCtxPick: () => {},
  items: [], notice: null, ownMenuRoot: { current: null }, openSearch: () => {}, pickDirectory: () => {},
  renameWorkspace: () => {}, sessionSectionOf: () => null, setCtx: () => {}, setCtxSubmenu: () => {},
  setCustomize: () => {}, setDialog: () => {}, setErrorText: () => {}, setFlowOpen: () => {},
  setFlowParent: () => {}, styleEntry: () => null, submitFolderDelete: () => {}, submitFolderNew: () => {},
  submitFolderRename: () => {}, submitSessionDelete: () => {}, submitSessionGroupRename: () => {},
  submitSessionRename: () => {}, submitWorkspaceDelete: () => {}, submitWorkspaceGroup: () => {},
  submitWorkspaceRename: () => {}, t: (key: string) => key, useStore: (selector: any) => selector({}),
  useWorkspaces: (selector: any) => selector({ items: [] }), viewMode: 'projects', wide: true,
  workspaceGroupOf: () => '', workspaceGroups: [], workspaceIndexOf: new Map(),
  ...overrides,
})

test('the sidebar header search button opens the overlay', () => {
  let opened = 0
  const { render } = createLayout(layoutInput({ openSearch: () => { opened += 1 } }))
  const tree = render()
  const button = findAll(tree, (el) => el.props && el.props.className === 'bw-icon-btn' && el.props['aria-label'] === 'search.label')[0]
  assert.ok(button, 'the header search button is missing')
  assert.equal(button.props.title, 'search.label')
  button.props.onClick()
  assert.equal(opened, 1)
})

test('the collapsed rail magnifier expands the sidebar and opens the overlay', () => {
  const calls: string[] = []
  const { render } = createLayout(layoutInput({
    wide: false,
    expandSidebar: () => { calls.push('expand') },
    openSearch: () => { calls.push('search') },
  }))
  const tree = render()
  const button = findAll(tree, (el) => el.props && el.props.className === 'bw-rail-btn' && el.props['aria-label'] === 'rail.search')[0]
  assert.ok(button, 'the rail search button is missing')
  button.props.onClick()
  assert.deepEqual(calls, ['expand', 'search'])
})

// ----------------------------------------------------------- overlay panel
test('the overlay backdrop centres the panel in the viewport', () => {
  const overlay = /\.bw-search-overlay\{([^}]*)\}/.exec(CSS_TEXT)
  assert.ok(overlay, 'no .bw-search-overlay rule in the stylesheet')
  assert.match(overlay[1], /display:flex/, 'the backdrop lays the panel out')
  assert.match(overlay[1], /align-items:center/, 'the panel is vertically centred')
  assert.match(overlay[1], /justify-content:center/, 'the panel is horizontally centred')
  const panel = /\.bw-search-panel\{([^}]*)\}/.exec(CSS_TEXT)
  assert.ok(panel, 'no .bw-search-panel rule in the stylesheet')
  assert.doesNotMatch(panel[1], /left:\d/, 'no absolute corner anchor: the backdrop centres it')
  assert.doesNotMatch(panel[1], /top:\d/, 'the panel carries no fixed top offset')
  assert.doesNotMatch(panel[1], /backdrop-filter/, 'a blurred full-size surface would recompose on every hover repaint')
})

test('row hover is CSS-driven, never a React update', () => {
  const { tree } = renderOverlay({})
  const rows = byClass(tree, 'bw-search-row')
  assert.ok(rows.length > 0, 'the recent list rendered no rows')
  for (const row of rows) {
    assert.equal(row.props.onMouseEnter, undefined, 'a hover handler would run a render per row crossing')
    assert.equal(typeof row.props['data-session-id'], 'string', 'rows expose their session id for the hovered-Enter lookup')
  }
  assert.match(CSS_TEXT, /\.bw-search-row\{[^}]*transition:none/, 'no transition may delay the hover tint')
  assert.match(CSS_TEXT, /\.bw-search-list \.bw-search-row:hover\{background:/, 'the hovered row lights up in CSS')
  assert.match(CSS_TEXT, /\.bw-search-list:hover \.bw-search-row-active\{background:transparent\}/, 'the keyboard tint yields to the pointer')
})

test('Enter opens the row under the pointer when one is hovered', () => {
  const opened: string[] = []
  let closed = 0
  const { tree } = renderOverlay({
    onOpen: (sessionId: string) => { opened.push(sessionId) },
    onClose: () => { closed += 1 },
  })
  const previous = (globalThis as any).document
  ;(globalThis as any).document = {
    querySelector: () => ({ getAttribute: (name: string) => (name === 'data-session-id' ? 'c' : null) }),
  }
  try {
    pressKey(tree, 'Enter')
  } finally {
    ;(globalThis as any).document = previous
  }
  assert.deepEqual(opened, ['c'], 'Enter follows the pointer, not the stale keyboard index')
  assert.equal(closed, 1)
})

test('keyboard navigation wins over a pointer resting on another row', () => {
  const opened: string[] = []
  const { runtime, tree } = renderOverlay({
    onOpen: (sessionId: string) => { opened.push(sessionId) },
    onClose: () => {},
  })
  // Empty query lists recent sessions newest-first: b, c, a.
  pressKey(tree, 'ArrowDown')
  const current = runtime.render(runtime.props)
  const previous = (globalThis as any).document
  ;(globalThis as any).document = {
    querySelector: () => ({ getAttribute: (name: string) => (name === 'data-row-index' ? '2' : null) }),
  }
  try {
    pressKey(current, 'Enter')
  } finally {
    ;(globalThis as any).document = previous
  }
  assert.deepEqual(opened, ['c'], 'the navigated row wins over the resting pointer')
})

test('Enter on a focused row activates that row, not the highlighted one', () => {
  const opened: string[] = []
  const { tree } = renderOverlay({
    onOpen: (sessionId: string) => { opened.push(sessionId) },
    onClose: () => {},
  })
  const root = byClass(tree, 'bw-search-overlay')[0]
  // Empty query lists b, c, a: focus sits on the third row while the keyboard
  // highlight is still on the first.
  const focused = { getAttribute: (name: string) => (name === 'data-row-index' ? '2' : null) }
  const target = { closest: (selector: string) => (selector === '[data-row-index]' ? focused : null), getAttribute: () => null }
  root.props.onKeyDown({ key: 'Enter', target, preventDefault: () => {}, stopPropagation: () => {} })
  assert.deepEqual(opened, ['a'], 'the focused row wins')
})

test('Enter on a group header is left to the native button', () => {
  const opened: string[] = []
  const { runtime, tree } = renderOverlay({
    searchSessions: async () => ({
      items: [{ sessionId: 'b', seq: 1, role: 'user', snippet: 'plan' }],
      hasMore: false,
    }),
    onOpen: (sessionId: string) => { opened.push(sessionId) },
    onClose: () => {},
  })
  typeQuery(runtime, tree, 'plan')
  return new Promise<void>((resolve) => setTimeout(resolve, 260)).then(async () => {
    await runtime.settle()
    const root = byClass(runtime.tree, 'bw-search-overlay')[0]
    const target = { closest: (selector: string) => (selector === '.bw-search-group-head' ? {} : null), getAttribute: () => null }
    let prevented = false
    root.props.onKeyDown({ key: 'Enter', target, preventDefault: () => { prevented = true }, stopPropagation: () => {} })
    assert.equal(prevented, false, 'the header click handles Enter itself')
    assert.deepEqual(opened, [], 'nothing else was activated')
  })
})

test('the overlay renders nothing while closed', () => {
  const runtime = new Runtime()
  runtime.component = SearchOverlay
  activeRuntime = runtime
  const tree = runtime.render({
    open: false, candidates: CANDIDATES, limit: 20,
    onOpen: () => {}, onClose: () => {}, t: (key: string) => key,
  })
  assert.equal(tree, null)
})

test('an empty query lists the most recent sessions with workspace labels and ⌃N hints', () => {
  const { tree } = renderOverlay({})
  const rows = byClass(tree, 'bw-search-row')
  assert.deepEqual(rows.map((row) => textOf(byClass(row, 'bw-search-row-title'))), ['Plan review', 'Ordinary chat', 'Git commit and push'])
  assert.equal(textOf(byClass(rows[0], 'bw-search-row-ws')), 'mobile-app')
  assert.equal(textOf(byClass(rows[1], 'bw-search-row-ws')), '', 'a session without a workspace carries no label')
  assert.equal(textOf(byClass(rows[2], 'bw-search-row-ws')), 'web-frontend')
  assert.equal(textOf(byClass(rows[1], 'bw-search-row-idx')), '⌃2')
  assert.equal(textOf(byClass(rows[2], 'bw-search-row-idx')), '⌃3')
  assert.equal(textOf(byClass(tree, 'bw-search-section')), 'search.section.chats')
  assert.equal(byClass(tree, 'bw-search-empty').length, 0)
  assert.equal(rows[0].props['aria-selected'], true, 'the first row starts active')
})

test('typing filters titles and workspace labels instantly', () => {
  const { runtime, tree } = renderOverlay({})
  const typed = typeQuery(runtime, tree, 'PLAN')
  const rows = byClass(typed, 'bw-search-row')
  assert.equal(rows.length, 1)
  assert.equal(textOf(byClass(rows[0], 'bw-search-row-title')), 'Plan review')
  assert.equal(byClass(typed, 'bw-search-row-snippet').length, 0, 'title-only matches carry no snippet')
})

test('a workspace label match also returns the session', () => {
  const { runtime, tree } = renderOverlay({})
  const typed = typeQuery(runtime, tree, 'mobile')
  const rows = byClass(typed, 'bw-search-row')
  assert.equal(rows.length, 1)
  assert.equal(textOf(byClass(rows[0], 'bw-search-row-title')), 'Plan review')
})

test('content hits group under their session with their passages', async () => {
  const calls: Array<{ query: string; signal: any }> = []
  const { runtime, tree } = renderOverlay({
    searchSessions: async (query: string, signal: any) => {
      calls.push({ query, signal })
      return {
        items: [
          { sessionId: 'b', seq: 7, time: 100, role: 'user', snippet: '…plan review…' },
          { sessionId: 'a', seq: 9, time: 200, role: 'assistant', snippet: '…\u0001git\u0002 commit…' },
        ],
        hasMore: false,
      }
    },
  })
  const typed = typeQuery(runtime, tree, 'plan')
  assert.equal(textOf(byClass(typed, 'bw-search-status')), 'search.pending', 'the debounce shows a searching state')
  await new Promise((resolve) => setTimeout(resolve, 260))
  await runtime.settle()
  assert.equal(calls.length, 1)
  assert.equal(calls[0].query, 'plan')
  const heads = byClass(runtime.tree, 'bw-search-group-title')
  assert.deepEqual(heads.map(textOf), ['Plan review', 'Git commit and push'], 'one group header per matched session, in backend order')
  const rows = byClass(runtime.tree, 'bw-search-row')
  assert.equal(rows.length, 2, 'the session is not repeated as a plain title row')
  assert.match(textOf(byClass(rows[0], 'bw-search-hit-text')), /plan review/)
  assert.deepEqual(byClass(runtime.tree, 'bw-search-mark').map(textOf), ['git'], 'FTS markers render as highlighted runs')
})

test('content-only hits appear in Host order and unknown sessions are dropped', async () => {
  const { runtime, tree } = renderOverlay({
    searchSessions: async () => ({
      items: [
        { sessionId: 'vanished', snippet: 'gone' },
        { sessionId: 'c', snippet: '…deploy notes…' },
        { sessionId: 'a', snippet: '…deploy script…' },
      ],
      hasMore: false,
    }),
  })
  typeQuery(runtime, tree, 'deploy')
  await new Promise((resolve) => setTimeout(resolve, 260))
  await runtime.settle()
  const heads = byClass(runtime.tree, 'bw-search-group-title')
  assert.deepEqual(heads.map(textOf), ['Ordinary chat', 'Git commit and push'], 'unknown sessions are dropped, known ones keep backend order')
  assert.deepEqual(byClass(runtime.tree, 'bw-search-hit-text').map(textOf), ['…deploy notes…', '…deploy script…'])
})

test('a Host search failure keeps the local title matches', async () => {
  const { runtime, tree } = renderOverlay({
    searchSessions: async () => { throw new Error('no content index') },
  })
  const typed = typeQuery(runtime, tree, 'plan')
  await new Promise((resolve) => setTimeout(resolve, 260))
  await runtime.settle()
  const rows = byClass(runtime.tree, 'bw-search-row')
  assert.deepEqual(rows.map((row) => textOf(byClass(row, 'bw-search-row-title'))), ['Plan review'])
  assert.equal(byClass(runtime.tree, 'bw-search-status').length, 0, 'a failed content search shows no status line')
  assert.equal(typed && true, true)
})

test('an older Host without content search degrades to title matching', () => {
  const { runtime, tree } = renderOverlay({})
  const typed = typeQuery(runtime, tree, 'chat')
  const rows = byClass(typed, 'bw-search-row')
  assert.deepEqual(rows.map((row) => textOf(byClass(row, 'bw-search-row-title'))), ['Ordinary chat'])
  assert.equal(byClass(typed, 'bw-search-status').length, 0, 'no searching state without a content backend')
})

test('query keeps updating the local matches when the content backend answers late', async () => {
  let resolvers: Array<(page: any) => void> = []
  const { runtime, tree } = renderOverlay({
    searchSessions: () => new Promise((resolve) => { resolvers.push(resolve) }),
  })
  typeQuery(runtime, tree, 'plan')
  await new Promise((resolve) => setTimeout(resolve, 220))
  typeQuery(runtime, runtime.tree, 'git')
  await new Promise((resolve) => setTimeout(resolve, 220))
  assert.equal(resolvers.length, 2, 'each settled query asked the Host once')
  // The first (stale) answer must not paint over the newer query.
  resolvers[0]({ items: [{ sessionId: 'b', seq: 1, role: 'user', snippet: 'stale plan' }], hasMore: false })
  await runtime.settle()
  resolvers[1]({ items: [{ sessionId: 'a', seq: 2, role: 'assistant', snippet: 'fresh git' }], hasMore: false })
  await runtime.settle()
  assert.deepEqual(byClass(runtime.tree, 'bw-search-group-title').map(textOf), ['Git commit and push'])
  assert.deepEqual(byClass(runtime.tree, 'bw-search-hit-text').map(textOf), ['fresh git'])
})

test('keyboard: ArrowDown/ArrowUp wrap the highlight, Enter opens the active row', () => {
  const opened: string[] = []
  let closed = 0
  const { runtime, tree } = renderOverlay({
    onOpen: (sessionId: string) => { opened.push(sessionId) },
    onClose: () => { closed += 1 },
  })
  let current = tree
  pressKey(current, 'ArrowDown')
  current = runtime.render(runtime.props)
  assert.equal(byClass(current, 'bw-search-row-active')[0].props['aria-selected'], true)
  assert.equal(textOf(byClass(byClass(current, 'bw-search-row-active')[0], 'bw-search-row-title')), 'Ordinary chat')
  pressKey(current, 'ArrowDown')
  current = runtime.render(runtime.props)
  assert.equal(textOf(byClass(byClass(current, 'bw-search-row-active')[0], 'bw-search-row-title')), 'Git commit and push')
  pressKey(current, 'ArrowDown')
  current = runtime.render(runtime.props)
  assert.equal(textOf(byClass(byClass(current, 'bw-search-row-active')[0], 'bw-search-row-title')), 'Plan review', 'wraps to the first row')
  pressKey(current, 'ArrowUp')
  current = runtime.render(runtime.props)
  assert.equal(textOf(byClass(byClass(current, 'bw-search-row-active')[0], 'bw-search-row-title')), 'Git commit and push')
  const enter = pressKey(current, 'Enter')
  assert.equal(enter.defaultPrevented, true)
  assert.deepEqual(opened, ['a'])
  assert.equal(closed, 1, 'opening a result closes the panel')
})

test('keyboard navigation owns the highlight until the pointer moves again', () => {
  const { runtime, tree } = renderOverlay({})
  pressKey(tree, 'ArrowDown')
  let current = runtime.render(runtime.props)
  assert.equal(byClass(current, 'bw-search-list-keys').length, 1, 'arrow keys switch the list into keyboard-highlight mode')
  const list = byClass(current, 'bw-search-list')[0]
  list.props.onMouseMove()
  current = runtime.render(runtime.props)
  assert.equal(byClass(current, 'bw-search-list-keys').length, 0, 'pointer movement hands the highlight back to CSS :hover')
  assert.match(CSS_TEXT, /\.bw-search-list-keys:hover \.bw-search-row-active\{background:/, 'the keyboard tint beats the pointer in keyboard mode')
  assert.match(CSS_TEXT, /\.bw-search-list-keys \.bw-search-row:hover\{background:transparent\}/, 'the hover tint is suppressed in keyboard mode')
})

test('keyboard: Ctrl/Meta + 1-9 opens that row directly, Escape closes', () => {
  const opened: string[] = []
  let closed = 0
  const { runtime, tree } = renderOverlay({
    onOpen: (sessionId: string) => { opened.push(sessionId) },
    onClose: () => { closed += 1 },
  })
  const root = byClass(tree, 'bw-search-overlay')[0]
  root.props.onKeyDown({ key: '3', ctrlKey: true, preventDefault: () => {}, stopPropagation: () => {} })
  assert.deepEqual(opened, ['a'])
  assert.equal(closed, 1)
  const escape = pressKey(tree, 'Escape')
  assert.equal(escape.defaultPrevented, true)
  assert.equal(escape.propagationStopped, true)
  assert.equal(closed, 2)
})

test('clicking the backdrop closes the panel, clicking the card does not', () => {
  let closed = 0
  const { tree } = renderOverlay({ onClose: () => { closed += 1 } })
  const root = byClass(tree, 'bw-search-overlay')[0]
  const panel = byClass(tree, 'bw-search-panel')[0]
  let propagationStopped = false
  panel.props.onMouseDown({ stopPropagation: () => { propagationStopped = true } })
  assert.equal(propagationStopped, true)
  assert.equal(closed, 0)
  root.props.onMouseDown()
  assert.equal(closed, 1)
})

test('the result cap reports hasMore and the panel states its role', async () => {
  const { runtime, tree } = renderOverlay({ limit: 1, searchSessions: async () => ({ items: [], hasMore: false }) })
  typeQuery(runtime, tree, 'a')
  await new Promise((resolve) => setTimeout(resolve, 260))
  await runtime.settle()
  const settled = runtime.tree
  assert.equal(byClass(settled, 'bw-search-row').length, 1)
  assert.equal(textOf(byClass(settled, 'bw-search-status')), 'search.hasMore:1')
  assert.equal(byClass(settled, 'bw-search-panel')[0].props.role, 'dialog')
  assert.equal(byClass(settled, 'bw-search-list')[0].props.role, 'listbox')
})

test('an empty result set explains itself only once the search has settled', async () => {
  const { runtime, tree } = renderOverlay({ searchSessions: async () => ({ items: [], hasMore: false }) })
  const typed = typeQuery(runtime, tree, 'nothing-matches')
  assert.equal(byClass(typed, 'bw-search-empty').length, 0, 'a pending search must not claim "no matches"')
  await new Promise((resolve) => setTimeout(resolve, 260))
  await runtime.settle()
  assert.equal(textOf(byClass(runtime.tree, 'bw-search-empty')), 'search.empty')
})


// ------------------------------------------------- content search controls
test('the content switch shows the persisted scope and reports clicks', () => {
  const toggles: boolean[] = []
  const { runtime, tree } = renderOverlay({
    searchSessions: async () => ({ items: [], hasMore: false }),
    contentEnabled: true,
    onContentToggle: (next: boolean) => { toggles.push(next) },
  })
  const switchButton = byClass(tree, 'bw-search-scope')[0]
  assert.ok(switchButton, 'the content switch is missing')
  assert.equal(switchButton.props.role, 'switch')
  assert.equal(switchButton.props['aria-checked'], true)
  assert.equal(switchButton.props.title, 'search.scope.title')
  switchButton.props.onClick()
  assert.deepEqual(toggles, [false], 'clicking reports the next state')
  runtime.props = { ...runtime.props, contentEnabled: false }
  const off = runtime.render(runtime.props)
  const offButton = byClass(off, 'bw-search-scope')[0]
  assert.equal(offButton.props['aria-checked'], false)
  assert.doesNotMatch(String(offButton.props.className), /bw-search-scope-on/)
})

test('hosts without a content search render no switch', () => {
  const { tree } = renderOverlay({})
  assert.equal(byClass(tree, 'bw-search-scope').length, 0)
})

test('a content backend without a persistence hook searches but renders no switch', async () => {
  const calls: string[] = []
  const { runtime, tree } = renderOverlay({
    searchSessions: async (query: string) => { calls.push(query); return { items: [], hasMore: false } },
  })
  assert.equal(byClass(tree, 'bw-search-scope').length, 0)
  typeQuery(runtime, tree, 'plan')
  await wait(260)
  await runtime.settle()
  assert.deepEqual(calls, ['plan'])
})

test('the content switch off keeps title matches and never asks the Host', async () => {
  const calls: string[] = []
  const { runtime, tree } = renderOverlay({
    contentEnabled: false,
    onContentToggle: () => {},
    searchSessions: async (query: string) => {
      calls.push(query)
      return { items: [{ sessionId: 'a', snippet: '…content…' }], hasMore: false }
    },
  })
  typeQuery(runtime, tree, 'plan')
  await wait(260)
  await runtime.settle()
  assert.deepEqual(calls, [])
  assert.deepEqual(byClass(runtime.tree, 'bw-search-row').map((row) => textOf(byClass(row, 'bw-search-row-title'))), ['Plan review'])
  assert.equal(byClass(runtime.tree, 'bw-search-group').length, 0, 'no content groups while the switch is off')

  runtime.props = { ...runtime.props, contentEnabled: true }
  runtime.render(runtime.props)
  await wait(260)
  await runtime.settle()
  assert.deepEqual(calls, ['plan'], 'turning content back on re-runs the current query')
  assert.deepEqual(byClass(runtime.tree, 'bw-search-hit-text').map(textOf), ['…content…'])
})

test('a disabled host index is reported once and title matches stay', async () => {
  let calls = 0
  const { runtime, tree } = renderOverlay({
    onContentToggle: () => {},
    searchSessions: async () => {
      calls += 1
      const failure = new Error('session search is disabled: this deployment configures the session-query index with openAt "never"') as Error & { code?: string }
      failure.code = 'SESSION_QUERY_SEARCH_DISABLED'
      throw failure
    },
  })
  typeQuery(runtime, tree, 'plan')
  await wait(260)
  await runtime.settle()
  assert.equal(calls, 1)
  assert.equal(textOf(byClass(runtime.tree, 'bw-search-hint')), 'search.scope.offlineHint')
  const switchButton = byClass(runtime.tree, 'bw-search-scope')[0]
  assert.equal(switchButton.props.disabled, true)
  assert.equal(switchButton.props['aria-checked'], false)
  assert.deepEqual(byClass(runtime.tree, 'bw-search-row').map((row) => textOf(byClass(row, 'bw-search-row-title'))), ['Plan review'])

  typeQuery(runtime, runtime.tree, 'git')
  await wait(260)
  await runtime.settle()
  assert.equal(calls, 1, 'a known-missing index is not asked again in the same open')
})

test('short queries and IME composition defer the Host search', async () => {
  const calls: string[] = []
  const { runtime, tree } = renderOverlay({
    onContentToggle: () => {},
    searchSessions: async (query: string) => { calls.push(query); return { items: [], hasMore: false } },
  })
  typeQuery(runtime, tree, 'p')
  await wait(260)
  await runtime.settle()
  assert.deepEqual(calls, [], 'one code point stays local')

  byClass(runtime.tree, 'bw-search-input')[0].props.onCompositionStart()
  typeQuery(runtime, runtime.tree, 'pl')
  await wait(260)
  await runtime.settle()
  assert.deepEqual(calls, [], 'a composing query does not hit the Host')

  byClass(runtime.tree, 'bw-search-input')[0].props.onCompositionEnd({ target: { value: 'plan' } })
  runtime.render(runtime.props)
  await wait(260)
  await runtime.settle()
  assert.deepEqual(calls, ['plan'], 'the committed text searches once')
})

test('a repeated query is served from the in-panel cache', async () => {
  const calls: string[] = []
  const { runtime, tree } = renderOverlay({
    onContentToggle: () => {},
    searchSessions: async (query: string) => {
      calls.push(query)
      return { items: [{ sessionId: 'a', snippet: '…' + query + '…' }], hasMore: false }
    },
  })
  typeQuery(runtime, tree, 'plan')
  await wait(260)
  await runtime.settle()
  typeQuery(runtime, runtime.tree, 'git')
  await wait(260)
  await runtime.settle()
  typeQuery(runtime, runtime.tree, 'plan')
  const cached = runtime.render(runtime.props)
  assert.equal(byClass(cached, 'bw-search-status').length, 0, 'a cached page is ready without a pending status')
  await wait(260)
  await runtime.settle()
  assert.deepEqual(calls, ['plan', 'git'], 'backspacing to a cached query costs no Host call')
  assert.deepEqual(byClass(runtime.tree, 'bw-search-hit-text').map(textOf), ['…plan…'])
})

test('Enter on the content switch does not open a result', () => {
  const opened: string[] = []
  let closed = 0
  const { tree } = renderOverlay({
    onOpen: (id: string) => { opened.push(id) },
    onClose: () => { closed += 1 },
    onContentToggle: () => {},
    searchSessions: async () => ({ items: [], hasMore: false }),
  })
  const root = byClass(tree, 'bw-search-overlay')[0]
  const prevented: string[] = []
  root.props.onKeyDown({
    key: 'Enter',
    target: { getAttribute: (name: string) => (name === 'data-search-control' ? 'true' : null) },
    preventDefault: () => { prevented.push('prevented') },
    stopPropagation: () => {},
  })
  assert.deepEqual(opened, [], 'the switch owns its Enter')
  assert.deepEqual(prevented, [])
  assert.equal(closed, 0)
  root.props.onKeyDown({
    key: 'Escape',
    target: { getAttribute: () => 'true' },
    preventDefault: () => {},
    stopPropagation: () => {},
  })
  assert.equal(closed, 1, 'Escape still closes the panel from the switch')
})



test('a content backend failure is explained and recovers on the next query (#35)', async () => {
  let calls = 0
  const { runtime, tree } = renderOverlay({
    onContentToggle: () => {},
    searchSessions: async (query: string) => {
      calls += 1
      if (query === 'plan') throw new Error('session index build failed: no space left on device')
      return { items: [{ sessionId: 'a', seq: 1, time: 1000, role: 'user', snippet: 'git recovered' }], hasMore: false }
    },
  })
  typeQuery(runtime, tree, 'plan')
  await wait(260)
  await runtime.settle()
  assert.equal(calls, 1)
  assert.equal(textOf(byClass(runtime.tree, 'bw-search-hint')), 'search.failed', 'the failure reason is surfaced')
  assert.deepEqual(byClass(runtime.tree, 'bw-search-row').map((row) => textOf(byClass(row, 'bw-search-row-title'))), ['Plan review'], 'title matches survive')

  typeQuery(runtime, runtime.tree, 'git')
  await wait(260)
  await runtime.settle()
  assert.equal(calls, 2, 'changing query retries after a transient failure')
  assert.equal(byClass(runtime.tree, 'bw-search-hint').length, 0, 'error clears after recovery')
})

test('a slow first content search says it is building the index', async () => {
  const { runtime, tree } = renderOverlay({
    onContentToggle: () => {},
    searchSessions: () => new Promise(() => {}),
  })
  typeQuery(runtime, tree, 'plan')
  await wait(760)
  runtime.render(runtime.props)
  assert.equal(textOf(byClass(runtime.tree, 'bw-search-status')), 'search.indexing')
})

test('#41/#42 archived rows block open on click/Enter/Ctrl+1 and offer permissioned unarchive', async () => {
  const opened: string[] = []
  let closed = 0
  const unarchived: string[] = []
  const archivedNotices: string[] = []
  const candidates = [
    { id: 'arch-1', title: 'Archived Plan', workspace: 'ops', updatedAt: 2000, archived: true },
    { id: 'live-1', title: 'Live Plan', workspace: 'ops', updatedAt: 1000, archived: false },
  ]
  const { runtime, tree } = renderOverlay({
    candidates,
    onOpen: (id: string) => { opened.push(id) },
    onClose: () => { closed += 1 },
    onUnarchive: (id: string) => { unarchived.push(id) },
    canUnarchive: (id: string) => id === 'arch-1',
    onArchivedNotice: (id: string) => { archivedNotices.push(id) },
    searchSessions: async () => ({
      items: [{ sessionId: 'arch-1', seq: 2, time: 2000, role: 'user', snippet: '\u0001Plan\u0002 note' }],
      hasMore: false,
    }),
  })
  typeQuery(runtime, tree, 'Plan')
  const rowsBefore = byClass(runtime.tree, 'bw-search-row')
  assert.equal(rowsBefore[0].props['data-archived'], 'true')

  // Clicking archived session row must not open or close, and keeps the query.
  rowsBefore[0].props.onClick()
  runtime.render(runtime.props)
  assert.deepEqual(opened, [])
  assert.equal(closed, 0)
  assert.deepEqual(archivedNotices, ['arch-1'])
  assert.equal(byClass(runtime.tree, 'bw-search-input')[0].props.value, 'Plan')
  assert.equal(textOf(byClass(runtime.tree, 'bw-search-archived-notice')), 'search.archivedNotOpenable')

  // Enter and Ctrl+1 on archived row must also block.
  const overlay = byClass(runtime.tree, 'bw-search-overlay')[0]
  overlay.props.onKeyDown({ key: 'Enter', preventDefault: () => {}, stopPropagation: () => {} })
  overlay.props.onKeyDown({ key: '1', ctrlKey: true, preventDefault: () => {}, stopPropagation: () => {} })
  assert.deepEqual(opened, [])
  assert.equal(closed, 0)

  // Unarchive button triggers restore with stopPropagation and does not open/close.
  let stopped = false
  const restoreBtn = byClass(rowsBefore[0], 'bw-search-unarchive')[0]
  assert.ok(restoreBtn, 'permissioned archived row renders unarchive action')
  restoreBtn.props.onClick({ preventDefault: () => {}, stopPropagation: () => { stopped = true } })
  assert.equal(stopped, true)
  assert.deepEqual(unarchived, ['arch-1'])
  assert.deepEqual(opened, [])
  assert.equal(closed, 0)

  // Content group header & hit row for archived session also block open.
  await wait(260)
  await runtime.settle()
  const groupHead = byClass(runtime.tree, 'bw-search-group-head')[0]
  assert.ok(groupHead)
  groupHead.props.onClick()
  const hitRow = byClass(runtime.tree, 'bw-search-hit-row')[0]
  hitRow.props.onClick()
  assert.deepEqual(opened, [])
  assert.equal(closed, 0)
})

test('#42 unarchive button is hidden when canUnarchive returns false', () => {
  const { runtime, tree } = renderOverlay({
    candidates: [{ id: 'arch-1', title: 'Archived Plan', workspace: 'ops', updatedAt: 2000, archived: true }],
    onUnarchive: () => {},
    canUnarchive: () => false,
  })
  typeQuery(runtime, tree, 'Plan')
  assert.equal(byClass(runtime.tree, 'bw-search-unarchive').length, 0)
})

test('#5/#40/#44/#45 clear button, current/status badges, neutral fallback snippet, combobox a11y', async () => {
  const { runtime, tree } = renderOverlay({
    candidates: [
      { id: 'cur-1', title: 'Alpha current', workspace: 'ops', updatedAt: 2000, isCurrent: true, status: 'ongoing' as const },
      { id: 'oth-2', title: 'Beta other', workspace: 'ops', updatedAt: 1000 },
    ],
    searchSessions: async () => ({
      // Official fallback omits role/seq/time
      items: [{ sessionId: 'oth-2', snippet: 'fallback snippet text' }],
      hasMore: false,
    }),
  })
  const input = byClass(runtime.tree, 'bw-search-input')[0]
  assert.equal(input.props.role, 'combobox')
  assert.equal(input.props['aria-controls'], 'bw-search-listbox')

  typeQuery(runtime, tree, 'Alpha')
  const row = byClass(runtime.tree, 'bw-search-row')[0]
  assert.equal(row.props['aria-current'], 'true')
  assert.equal(byClass(row, 'bw-search-status-ongoing').length, 1)
  const clearBtn = byClass(runtime.tree, 'bw-search-clear')[0]
  assert.ok(clearBtn, 'clear button appears for non-empty query')

  await wait(260)
  await runtime.settle()
  const hitRow = byClass(runtime.tree, 'bw-search-hit-row')[0]
  assert.ok(hitRow)
  assert.equal(byClass(hitRow, 'bw-search-hit-role').length, 0, 'missing role renders neutral snippet without false assistant label')

  clearBtn.props.onClick()
  runtime.render(runtime.props)
  assert.equal(byClass(runtime.tree, 'bw-search-input')[0].props.value, '')
})

test('command palette tabs, Tab cycling, quick actions, and entity search', async () => {
  const ran: string[] = []
  let contentCalls = 0
  const { runtime, tree } = renderOverlay({
    paletteItems: [
      { id: 'project:ws-1', category: 'project', title: 'web/frontend', detail: '/src/web', run: () => { ran.push('project:ws-1') } },
      { id: 'plugin:p-1', category: 'plugin', title: 'Workspace Plus', detail: 'Sidebar tree', run: () => { ran.push('plugin:p-1') } },
      { id: 'skill:sk-1', category: 'skill', title: '/review', detail: 'Code review', run: () => { ran.push('skill:sk-1') } },
      { id: 'shortcut:sc-1', category: 'shortcut', title: 'New session', keys: ['Ctrl', 'N'], run: () => { ran.push('shortcut:sc-1') } },
    ],
    quickActions: [
      { id: 'quick-new', label: 'New session', keys: ['Ctrl', 'N'], run: () => { ran.push('quick-new') } },
    ],
    searchSessions: async () => {
      contentCalls += 1
      return { items: [], hasMore: false }
    },
  })

  // Tabs & footer render when palette entities exist.
  const tabs = byClass(runtime.tree, 'bw-search-tab')
  assert.deepEqual(tabs.map((el) => el.props['data-search-tab']), ['all', 'session', 'project', 'plugin', 'skill', 'shortcut', 'command'])
  assert.equal(byClass(runtime.tree, 'bw-search-foot').length, 1)
  assert.equal(byClass(runtime.tree, 'bw-search-command').length, 1, 'empty-query all tab shows quick actions')

  // Tab key cycles from all -> session -> project.
  byClass(runtime.tree, 'bw-search-overlay')[0].props.onKeyDown({ key: 'Tab', preventDefault: () => {}, stopPropagation: () => {} })
  runtime.render(runtime.props)
  byClass(runtime.tree, 'bw-search-overlay')[0].props.onKeyDown({ key: 'Tab', preventDefault: () => {}, stopPropagation: () => {} })
  runtime.render(runtime.props)
  const activeProjectTab = byClass(runtime.tree, 'bw-search-tab-active')[0]
  assert.equal(activeProjectTab.props['data-search-tab'], 'project')

  // Typing on the project tab filters projects and does NOT fire session content search.
  typeQuery(runtime, runtime.tree, 'front')
  await wait(260)
  await runtime.settle()
  assert.equal(contentCalls, 0, 'non-session tabs must not trigger session content search')
  const projectRows = byClass(runtime.tree, 'bw-search-palette-row')
  assert.equal(projectRows.length, 1)
  projectRows[0].props.onClick()
  assert.deepEqual(ran, ['project:ws-1'])
})

test('info icon toggles the third-party search conflict tip', () => {
  const { runtime } = renderOverlay({})
  const infoBtn = byClass(runtime.tree, 'bw-search-info-btn')[0]
  assert.ok(infoBtn, 'search header renders info icon')
  assert.equal(infoBtn.props.title, 'search.conflict.tip')
  assert.equal(byClass(runtime.tree, 'bw-search-info-tip').length, 0)

  infoBtn.props.onClick()
  runtime.render(runtime.props)
  assert.equal(textOf(byClass(runtime.tree, 'bw-search-info-tip')), 'search.conflict.tip')

  byClass(runtime.tree, 'bw-search-info-btn')[0].props.onClick()
  runtime.render(runtime.props)
  assert.equal(byClass(runtime.tree, 'bw-search-info-tip').length, 0)
})
