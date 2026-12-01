/**
 * Title-source rules (src/client/core/title-source.ts).
 *
 * A "/" in a title is a folder separator only when the user named it. These
 * tests pin the gate (only slashed titles are asked about, only a matching
 * remembered rename counts) and the cache rules (an answer belongs to the title
 * it described, an 'unknown' answer is still an answer, and a title that
 * changed afterwards is asked about again).
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { mergeTitleSources, needsTitleSource, pendingTitleSourceIds, staleTitleIds, titleTextOf, userTitleIdsOf } from '../src/client/core/title-source.ts'

test('a row title prefers the rendered display title', () => {
  assert.equal(titleTextOf({ id: 'a', title: 'raw', displayTitle: 'shown' }), 'shown')
  assert.equal(titleTextOf({ id: 'a', title: 'raw' }), 'raw')
  assert.equal(titleTextOf(null), '')
})

test('only titles carrying a slash need an owner', () => {
  assert.equal(needsTitleSource({ id: 'a', title: '修复 a/b 的报错' }), true)
  assert.equal(needsTitleSource({ id: 'a', title: '没有斜杠' }), false)
  assert.equal(needsTitleSource({ id: 'a', title: '' }), false)
})

test('a remembered rename owns the title only while the title still matches', () => {
  const ids = userTitleIdsOf({ s1: '项目/前端', s2: '旧名字' }, [
    { id: 's1', title: '项目/前端' },
    { id: 's2', title: '一个新标题' },
    { id: 's3', title: '项目/后端' },
  ])
  assert.deepEqual([...ids], ['s1'], 'a retitled session loses its old ownership and an unknown one has none')
})

test('pending asks only about unanswered or retitled slashed titles', () => {
  const known = new Map([
    ['s1', { title: '项目/前端', kind: 'user' }],
    ['s2', { title: '旧标题', kind: 'auto' }],
    ['s3', { title: 'a/b', kind: 'unknown' }],
  ])
  const pending = pendingTitleSourceIds(known, [
    { id: 's1', title: '项目/前端' },
    { id: 's2', title: '项目/后端' },
    { id: 's3', title: 'a/b' },
    { id: 's4', title: '没有斜杠' },
    { id: 's5', title: 'a/b' },
  ])
  assert.deepEqual(pending, ['s2', 's5'], 'an answered title is skipped, a retitled one and an unanswered one are asked')
  assert.deepEqual(pendingTitleSourceIds(undefined, [{ id: 's6', title: 'a/b' }]), ['s6'])
})

test('merging records every requested id, unknown included', () => {
  const known = new Map()
  const titles: Record<string, string> = { s1: 'a/b', s2: 'c/d' }
  assert.equal(mergeTitleSources(known, { s2: 'user' }, ['s1', 's2'], id => titles[id]), true)
  assert.deepEqual(known.get('s1'), { title: 'a/b', kind: 'unknown' }, 'a missing answer is still an answer')
  assert.deepEqual(known.get('s2'), { title: 'c/d', kind: 'user' })
  assert.equal(mergeTitleSources(known, { s2: 'user' }, ['s1', 's2'], id => titles[id]), false, 'a repeat answer changes nothing')
  assert.equal(mergeTitleSources(known, null, ['s1'], id => titles[id]), false, 'a null answer never writes')
})

test('a retitled row asks again with its new title', () => {
  const known = new Map()
  mergeTitleSources(known, { s1: 'auto' }, ['s1'], () => '旧/标题')
  assert.deepEqual(pendingTitleSourceIds(known, [{ id: 's1', title: '新/标题' }]), ['s1'])
  mergeTitleSources(known, { s1: 'user' }, ['s1'], () => '新/标题')
  assert.deepEqual(pendingTitleSourceIds(known, [{ id: 's1', title: '新/标题' }]), [])
  assert.equal(known.get('s1')?.kind, 'user')
})

test('the memory drops ids the list no longer has', () => {
  assert.deepEqual(staleTitleIds({ s1: 'a', s2: 'b', s3: 'c' }, [{ id: 's1' }, { id: 's2' }]), ['s3'])
  assert.deepEqual(staleTitleIds({}, [{ id: 's1' }]), [])
  assert.deepEqual(staleTitleIds(undefined, []), [])
})
