/**
 * Live shortcut catalog rules (src/client/core/shortcuts.ts).
 *
 * The sidebar replaces the browser that receives the shipped commands, so it
 * re-dispatches the same keys itself. These tests pin the two decisions that
 * make that safe: a stroke must match the accepted binding exactly (a stray
 * Shift must not fire), and a tooltip must never print a key for a disabled or
 * unbound command.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { commandOfGesture, gestureMatches, shortcutBindingOf, shortcutHintOf, SHORTCUT_IDS } from '../src/client/core/shortcuts.ts'

const row = (id: string, code: string, modifiers: string[], extra: Record<string, unknown> = {}): any => ({
  id, keys: ['⌘', 'K'], binding: { code, modifiers }, issue: null, conflicts: [], ...extra,
})

const GESTURE = { code: 'KeyK', metaKey: true, ctrlKey: false, altKey: false, shiftKey: false }

test('a bound command matches its exact physical stroke', () => {
  assert.equal(gestureMatches({ code: 'KeyK', modifiers: ['meta'] }, GESTURE), true)
  assert.equal(gestureMatches({ code: 'KeyK', modifiers: ['meta'] }, { ...GESTURE, shiftKey: true }), false, 'Shift is a different stroke')
  assert.equal(gestureMatches({ code: 'KeyK', modifiers: ['meta'] }, { ...GESTURE, ctrlKey: true }), false, 'Ctrl is a different stroke')
  assert.equal(gestureMatches({ code: 'KeyO', modifiers: ['meta'] }, GESTURE), false, 'the key itself must match')
  assert.equal(gestureMatches(null, GESTURE), false, 'an unbound command matches nothing')
  assert.equal(gestureMatches({ code: 'KeyK', secondCode: 'KeyQ', modifiers: ['meta'] }, GESTURE), false, 'chords are not dispatched')
})

test('the catalog hint is printed only for a live binding', () => {
  const rows = [
    row(SHORTCUT_IDS.search, 'KeyK', ['meta']),
    row(SHORTCUT_IDS.add, 'KeyO', ['meta'], { issue: 'reserved' }),
    row(SHORTCUT_IDS.newSession, 'KeyN', ['meta'], { conflicts: ['session.other'] }),
  ]
  assert.equal(shortcutHintOf(rows, SHORTCUT_IDS.search), '⌘K')
  assert.equal(shortcutHintOf(rows, SHORTCUT_IDS.add), '', 'a rejected binding advertises nothing')
  assert.equal(shortcutHintOf(rows, SHORTCUT_IDS.newSession), '', 'a conflicting binding cannot run, so it advertises nothing')
  assert.equal(shortcutHintOf(rows, 'session.missing'), '')
  assert.equal(shortcutBindingOf(rows, SHORTCUT_IDS.add), null)
})

test('a gesture resolves to the sidebar command that owns it', () => {
  const rows = [row(SHORTCUT_IDS.search, 'KeyK', ['meta']), row(SHORTCUT_IDS.add, 'KeyO', ['meta']), row(SHORTCUT_IDS.newSession, 'KeyN', ['meta'])]
  assert.equal(commandOfGesture(rows, GESTURE), 'search')
  assert.equal(commandOfGesture(rows, { ...GESTURE, code: 'KeyO' }), 'add')
  assert.equal(commandOfGesture(rows, { ...GESTURE, code: 'KeyN' }), 'newSession')
  assert.equal(commandOfGesture(rows, { ...GESTURE, code: 'KeyJ' }), null)
  assert.equal(commandOfGesture(rows, { ...GESTURE, metaKey: false }), null)
  assert.equal(commandOfGesture(null, GESTURE), null)
})
