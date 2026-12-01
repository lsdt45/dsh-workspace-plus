/**
 * Shortcut region classification (src/client/shortcut-dispatch.ts).
 *
 * The dispatcher must not take keys the shipped adapter would leave alone: a
 * terminal owns its input, an editable field is still a command region. The
 * classifier is the shipped one (dom.ts) ported, so these cases pin parity.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { regionOf } from '../src/client/shortcut-dispatch.ts'

const fake = (matched: Record<string, unknown>) => ({
  closest: (selector: string) => (matched[selector] === undefined ? null : matched[selector]),
}) as unknown as Element

test('an xterm owns its keys', () => {
  assert.equal(regionOf(fake({ '.xterm': {} })), 'terminal')
  assert.equal(regionOf(fake({ '.xterm': {}, 'input': {} })), 'terminal', 'a terminal input still belongs to the terminal')
})

test('an input field is editable, not a page', () => {
  assert.equal(regionOf(fake({ 'input, textarea, select, [contenteditable="true"], [contenteditable=""]': {} })), 'editable')
  assert.equal(regionOf(fake({})), 'page')
  assert.equal(regionOf(null), 'page')
})
