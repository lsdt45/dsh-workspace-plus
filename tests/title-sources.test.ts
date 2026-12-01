/**
 * Session title ownership (src/title-sources.ts).
 *
 * The sidebar may only split a title on "/" when the user renamed it, and that
 * fact lives in the persisted session/title log record. These tests pin the
 * fold (last record wins), the tail read (a rename sits at the end even in a
 * large log), and the fallbacks (a log without a title, an unknown session and
 * an unreadable root all answer conservatively instead of inventing a source).
 */
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

import { createTitleSourceReader } from '../src/title-sources.ts'

const HEADER = (id: string): unknown => ({ type: 'session', version: 4, id, createdAt: 1, cwd: '/tmp/project' })
const USER = (text: string, seq: number): unknown => ({ type: 'user/message', seq, time: 1_000, data: { content: [{ type: 'text', text }] } })
const TITLE = (title: string, kind: string, seq: number): unknown => ({
  type: 'session/title', seq, time: 2_000, data: { title, messageSeqs: [], source: { kind } },
})

const fixture = () => {
  const root = mkdtempSync(join(tmpdir(), 'wsp-title-source-'))
  const sessionsRoot = join(root, 'sessions')
  return {
    sessionsRoot,
    write(sessionId: string, records: unknown[]): string {
      const dir = join(sessionsRoot, 'ws-a', sessionId)
      mkdirSync(dir, { recursive: true })
      const path = join(dir, 'session.v4.jsonl')
      writeFileSync(path, records.map(record => JSON.stringify(record)).join('\n') + '\n')
      return path
    },
    cleanup() { rmSync(root, { recursive: true, force: true }) },
  }
}

test('the last title record decides the owner', () => {
  const fx = fixture()
  try {
    fx.write('session-auto', [HEADER('session-auto'), USER('修复 a/b 的报错', 1), TITLE('修复 a/b 的报错', 'provider', 2)])
    fx.write('session-user', [HEADER('session-user'), USER('hi', 1), TITLE('项目/前端', 'provider', 2), TITLE('项目/前端', 'user', 3)])
    const reader = createTitleSourceReader(() => fx.sessionsRoot)
    assert.deepEqual(reader.read(['session-auto', 'session-user']), { 'session-auto': 'auto', 'session-user': 'user' })
  } finally { fx.cleanup() }
})

test('a rename near the end is found without decoding the whole log', () => {
  const fx = fixture()
  try {
    const filler = Array.from({ length: 4_000 }, (_, index) => ({ type: 'assistant/message', seq: index, time: 1, data: { message: { role: 'assistant', content: [{ type: 'text', text: 'x'.repeat(120) }] } } }))
    fx.write('session-big', [HEADER('session-big'), ...filler, TITLE('项目/后端', 'user', 5_000)])
    const reader = createTitleSourceReader(() => fx.sessionsRoot)
    assert.deepEqual(reader.read(['session-big']), { 'session-big': 'user' })
  } finally { fx.cleanup() }
})

test('a title record early in a large log is still found when the tail misses it', () => {
  const fx = fixture()
  try {
    const filler = Array.from({ length: 6_000 }, (_, index) => ({ type: 'assistant/message', seq: index, time: 1, data: { message: { role: 'assistant', content: [{ type: 'text', text: 'y'.repeat(120) }] } } }))
    fx.write('session-early', [HEADER('session-early'), TITLE('项目/归档', 'user', 2), ...filler])
    const reader = createTitleSourceReader(() => fx.sessionsRoot)
    assert.deepEqual(reader.read(['session-early']), { 'session-early': 'user' })
  } finally { fx.cleanup() }
})

test('unknown sessions, missing titles and an absent root answer nothing or "auto"', () => {
  const fx = fixture()
  try {
    fx.write('session-plain', [HEADER('session-plain'), USER('no title yet', 1)])
    const reader = createTitleSourceReader(() => fx.sessionsRoot)
    assert.deepEqual(reader.read(['session-plain', 'session-missing']), { 'session-plain': 'auto' })
    const offline = createTitleSourceReader(() => null)
    assert.deepEqual(offline.read(['session-plain']), {})
  } finally { fx.cleanup() }
})
