/**
 * Shortcut dispatch (src/client/shortcut-dispatch.ts).
 *
 * Two decisions are pinned here:
 *  - region classification: a terminal owns its input, an editable field is
 *    still a command region (the shipped classifier, ported);
 *  - dispatch order: a key is matched against the catalog BEFORE any modal
 *    arbitration, so a menu or dialog only ever consumes a stroke that is
 *    actually a sidebar command. Consuming every key first is what made the
 *    search fields inside those layers uneditable.
 *
 * The repo has no DOM implementation (and the plugin must not add one), so the
 * real keydown listener is driven through a minimal fake window/document that
 * implements exactly the surface the dispatcher touches.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { installShortcutDispatch, regionOf } from '../src/client/shortcut-dispatch.ts'
import type { ShortcutRowLike } from '../src/client/core/shortcuts.ts'
import { SHORTCUT_IDS } from '../src/client/core/shortcuts.ts'

/** The dispatcher's own editable selector; the regionOf tests pin it too. */
const EDITABLE = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]'

const fake = (matched: Record<string, unknown>) => ({
  closest: (selector: string) => (matched[selector] === undefined ? null : matched[selector]),
}) as unknown as Element

test('an xterm owns its keys', () => {
  assert.equal(regionOf(fake({ '.xterm': {} })), 'terminal')
  assert.equal(regionOf(fake({ '.xterm': {}, 'input': {} })), 'terminal', 'a terminal input still belongs to the terminal')
})

test('an input field is editable, not a page', () => {
  assert.equal(regionOf(fake({ [EDITABLE]: {} })), 'editable')
  assert.equal(regionOf(fake({})), 'page')
  assert.equal(regionOf(null), 'page')
})

/* ------------------------------------------------------------------ *
 * Minimal DOM harness for the window keydown listener.
 * ------------------------------------------------------------------ */

/** An element the classifier can place: terminal, editable, or neither. */
class FakeElement {
  readonly dataset: { shortcutModal?: string }
  private readonly matched: Set<string>

  constructor(options: { modalKind?: string; terminal?: boolean; editable?: boolean } = {}) {
    this.dataset = options.modalKind === undefined ? {} : { shortcutModal: options.modalKind }
    this.matched = new Set<string>()
    if (options.terminal === true) this.matched.add('.xterm')
    if (options.editable === true) this.matched.add(EDITABLE)
  }

  closest(selector: string): Element | null {
    return this.matched.has(selector) ? this as unknown as Element : null
  }
}

interface KeyInit {
  code?: string
  key?: string
  metaKey?: boolean
  ctrlKey?: boolean
  altKey?: boolean
  shiftKey?: boolean
  isComposing?: boolean
  repeat?: boolean
  altGraph?: boolean
}

class FakeKeyboardEvent {
  readonly code: string
  readonly key: string
  readonly metaKey: boolean
  readonly ctrlKey: boolean
  readonly altKey: boolean
  readonly shiftKey: boolean
  readonly isComposing: boolean
  readonly repeat: boolean
  readonly target: FakeElement
  defaultPrevented = false
  stopCalls = 0
  private readonly altGraph: boolean

  constructor(target: FakeElement, init: KeyInit = {}) {
    this.target = target
    this.code = init.code ?? ''
    this.key = init.key ?? ''
    this.metaKey = init.metaKey === true
    this.ctrlKey = init.ctrlKey === true
    this.altKey = init.altKey === true
    this.shiftKey = init.shiftKey === true
    this.isComposing = init.isComposing === true
    this.repeat = init.repeat === true
    this.altGraph = init.altGraph === true
  }

  getModifierState(name: string): boolean {
    return name === 'AltGraph' && this.altGraph
  }

  composedPath(): FakeElement[] {
    return [this.target]
  }

  preventDefault(): void {
    this.defaultPrevented = true
  }

  stopPropagation(): void {
    this.stopCalls += 1
  }
}

const row = (id: string, code: string): ShortcutRowLike => ({
  id, keys: ['⌘', 'K'], binding: { code, modifiers: ['meta'] }, issue: null, conflicts: [],
})

const CATALOG: readonly ShortcutRowLike[] = [
  row(SHORTCUT_IDS.search, 'KeyK'),
  row(SHORTCUT_IDS.add, 'KeyO'),
  row(SHORTCUT_IDS.newSession, 'KeyN'),
]

interface HarnessOptions {
  modals?: readonly FakeElement[]
  active?: FakeElement
}

const harness = (options: HarnessOptions = {}) => {
  const modals = options.modals ?? []
  const active = options.active ?? new FakeElement()
  const listeners: Array<(event: Event) => void> = []
  const fakeWindow = {
    addEventListener: (type: string, listener: (event: Event) => void) => {
      if (type === 'keydown') listeners.push(listener)
    },
    removeEventListener: (type: string, listener: (event: Event) => void) => {
      const index = listeners.indexOf(listener)
      if (type === 'keydown' && index >= 0) listeners.splice(index, 1)
    },
  }
  const fakeDocument = {
    activeElement: active,
    querySelectorAll: () => modals,
  }
  const scope = globalThis as Record<string, unknown>
  const previous = { window: scope.window, document: scope.document, Element: scope.Element }
  scope.window = fakeWindow
  scope.document = fakeDocument
  scope.Element = FakeElement

  const calls = { search: 0, add: 0, newSession: 0 }
  const dispose = installShortcutDispatch(() => CATALOG, {
    search: () => { calls.search += 1 },
    add: () => { calls.add += 1 },
    newSession: () => { calls.newSession += 1 },
  })

  const fire = (init: KeyInit, target: FakeElement = active): FakeKeyboardEvent => {
    const event = new FakeKeyboardEvent(target, init)
    for (const listener of listeners) listener(event as unknown as Event)
    return event
  }

  const restore = (): void => {
    dispose()
    scope.window = previous.window
    scope.document = previous.document
    scope.Element = previous.Element
  }

  return { calls, fire, restore }
}

const withDom = (options: HarnessOptions, body: (dom: ReturnType<typeof harness>) => void): void => {
  const dom = harness(options)
  try {
    body(dom)
  } finally {
    dom.restore()
  }
}

test('an open menu leaves the field inside it editable', () => {
  // role="menu" carries no data-shortcut-modal, i.e. kind 'other': not ours.
  withDom({ modals: [new FakeElement()], active: new FakeElement({ editable: true }) }, ({ fire, calls }) => {
    for (const init of [
      { code: 'KeyA', key: 'a' },
      { code: 'Digit1', key: '1' },
      { code: 'Backspace', key: 'Backspace' },
      { code: 'KeyV', key: 'v', metaKey: true },
    ]) {
      const event = fire(init)
      assert.equal(event.defaultPrevented, false, `${init.key} must reach the input`)
      assert.equal(event.stopCalls, 0, `${init.key} must not be stopped`)
    }
    assert.deepEqual(calls, { search: 0, add: 0, newSession: 0 }, 'typing is not a command')
  })
})

test('a matched command inside a foreign layer is consumed but not run', () => {
  withDom({ modals: [new FakeElement({ modalKind: 'settings' })], active: new FakeElement({ editable: true }) }, ({ fire, calls }) => {
    const event = fire({ code: 'KeyK', key: 'k', metaKey: true })
    assert.equal(event.defaultPrevented, true, 'the host must not run the same command')
    assert.equal(event.stopCalls, 1)
    assert.deepEqual(calls, { search: 0, add: 0, newSession: 0 }, 'the dialog keeps its layer')
  })
})

test('with no layer open the commands run and are consumed', () => {
  withDom({}, ({ fire, calls }) => {
    const search = fire({ code: 'KeyK', key: 'k', metaKey: true })
    assert.equal(search.defaultPrevented, true)
    assert.equal(search.stopCalls, 1)

    const add = fire({ code: 'KeyO', key: 'o', metaKey: true })
    assert.equal(add.defaultPrevented, true)
    assert.equal(add.stopCalls, 1)

    const fresh = fire({ code: 'KeyN', key: 'n', metaKey: true })
    assert.equal(fresh.defaultPrevented, true)
    assert.equal(calls.search, 1)
    assert.equal(calls.add, 1)
    assert.equal(calls.newSession, 1, 'one keydown opens one Session')
  })
})

test('composition, repeat, dead keys and AltGraph are never commands', () => {
  withDom({}, ({ fire, calls }) => {
    const events = [
      fire({ code: 'KeyK', key: 'k', metaKey: true, isComposing: true }),
      fire({ code: 'KeyK', key: 'k', metaKey: true, repeat: true }),
      fire({ code: 'Dead', key: 'Dead' }),
      fire({ code: 'KeyK', key: 'k', metaKey: true, altGraph: true }),
    ]
    for (const event of events) {
      assert.equal(event.defaultPrevented, false)
      assert.equal(event.stopCalls, 0)
    }
    assert.deepEqual(calls, { search: 0, add: 0, newSession: 0 })
  })
})
