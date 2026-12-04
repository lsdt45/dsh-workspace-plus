/** core/appearance.ts — the palette and the stable new-item colour. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SWATCHES, autoColorFor } from '../src/client/core/appearance.ts'

test('autoColorFor is stable per key and never returns "no colour"', () => {
  assert.equal(autoColorFor('workspace:abc'), autoColorFor('workspace:abc'), 'the same row keeps its colour')
  assert.notEqual(autoColorFor('workspace:abc'), '', 'a new item always receives a swatch')
  assert.ok(SWATCHES.includes(autoColorFor('folder:a/b')), 'the colour comes from the palette')
})

test('autoColorFor spreads different keys across the palette', () => {
  const colours = new Set<string>()
  for (let index = 0; index < 24; index += 1) colours.add(autoColorFor('workspace:' + index))
  assert.ok(colours.size >= 4, 'different rows are not all painted the same colour (got ' + colours.size + ')')
})
