/** Tests for the shipped directory-flow reader: the add flow renders the host's own picking surface. */
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { createOfficialFlowReader, DIRECTORY_FLOW_HOLE } from '../src/client/core/picker.ts'

const StubFlow = () => null

function entry(overrides: Record<string, unknown> = {}) {
  return { component: StubFlow, inject: () => ({ listDirectory: async () => ({}) }), ...overrides }
}

test('the reader follows the sidebar hole and returns its occupant component', () => {
  const holes: string[] = []
  const read = createOfficialFlowReader((hole: string) => {
    holes.push(hole)
    return [entry()]
  })
  const flow = read()
  assert.ok(flow)
  assert.equal(flow.component, StubFlow)
  assert.deepEqual(holes, [DIRECTORY_FLOW_HOLE])
})

test('the inject face is built once per ledger entry, not once per read', () => {
  let faces = 0
  const first = entry({ inject: () => { faces += 1; return { listDirectory: () => null } } })
  const second = entry({ inject: () => { faces += 1; return { listDirectory: () => null } } })
  let list: any[] = [first]
  const read = createOfficialFlowReader(() => list)

  const a = read()
  const b = read()
  assert.ok(a !== null && b !== null, 'the composed entry reads')
  assert.equal(a, b, 'the same entry answers with the same flow object')
  assert.equal(faces, 1, 'entry.inject() ran once')
  assert.equal(a.face.listDirectory, b.face.listDirectory, 'the browse dialog keeps one listDirectory identity')

  list = [second]
  const c = read()
  assert.ok(c !== null, 'the replacement entry reads')
  assert.equal(faces, 2, 'a replacement entry builds its own face')
  assert.notEqual(c.face.listDirectory, a.face.listDirectory)
})

test('entries without a component or a usable face are skipped', () => {
  const blank = { inject: () => ({}) }
  const brokenInject = { component: StubFlow, inject: () => { throw new Error('no face') } }
  const noFace = { component: StubFlow, inject: () => null }
  const read = createOfficialFlowReader(() => [blank, brokenInject, noFace, entry()])
  const flow = read()
  assert.ok(flow)
  assert.equal(flow.component, StubFlow)
  assert.equal(typeof flow.face.listDirectory, 'function')
})

test('a ledger read failure or an empty hole reads as "no shipped surface"', () => {
  assert.equal(createOfficialFlowReader(() => { throw new Error('no ledger') })(), null)
  assert.equal(createOfficialFlowReader(() => [])(), null)
  assert.equal(createOfficialFlowReader(() => null)(), null)
  assert.equal(createOfficialFlowReader(() => [{ component: StubFlow }])(), null)
})
