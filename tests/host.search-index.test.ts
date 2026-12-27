/**
 * Host-side session content index (src/search-index.ts).
 *
 * The index deliberately bypasses the persistence migration pipeline: real
 * profiles contain logs a strict reader refuses (old artifacts with newer event
 * types, crash-truncated v4 logs), and the Host's own provider aborts the whole
 * build on the first one. These tests pin the two promises that replace it:
 * a broken log is skipped instead of failing the build, and CJK substrings are
 * searchable because each ideograph gets its own FTS token.
 */
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { test } from 'node:test'
import { zstdCompressSync } from 'node:zlib'

import { collapseSnippet, createSessionSearchIndex, decodeZstdContainer, queryExpression, spaceCjk, zstdFrameRanges } from '../src/search-index.ts'

const HEADER = (id: string): unknown => ({ type: 'session', version: 4, id, createdAt: 1, cwd: '/tmp/project' })
const USER = (text: string, seq: number, time = 1_000): unknown => ({ type: 'user/message', seq, time, data: { content: [{ type: 'text', text }] } })
const ASSISTANT = (text: string, seq: number, time = 1_001): unknown => ({ type: 'assistant/message', seq, time, data: { message: { role: 'assistant', content: [{ type: 'text', text }] } } })

interface Fixture {
  root: string
  dbPath: string
  write(workspace: string, sessionId: string, records: unknown[], options?: { logName?: string; zstd?: boolean }): string
  cleanup(): void
}

const fixture = (): Fixture => {
  const root = mkdtempSync(join(tmpdir(), 'wsp-search-index-'))
  return {
    root,
    dbPath: join(root, 'index.db'),
    write(workspace, sessionId, records, options = {}) {
      const dir = join(root, 'sessions', workspace, sessionId)
      mkdirSync(dir, { recursive: true })
      const logName = options.logName ?? 'session.v4.jsonl'
      const path = join(dir, logName)
      const body = records.map((record) => JSON.stringify(record)).join('\n') + '\n'
      writeFileSync(path, options.zstd === true ? zstdCompressSync(Buffer.from(body, 'utf8')) : body)
      return path
    },
    cleanup() { rmSync(root, { recursive: true, force: true }) },
  }
}

const indexFor = (f: Fixture) => createSessionSearchIndex({
  sessionsRoot: join(f.root, 'sessions'),
  dbPath: f.dbPath,
  logger: { warn: () => {} },
})

test('spaceCjk gives each ideograph its own token and leaves latin words alone', () => {
  assert.equal(spaceCjk('这个模型很好'), '这 个 模 型 很 好')
  assert.equal(spaceCjk('model 测试'), 'model 测 试')
  assert.equal(queryExpression('模型'), '"模 型"')
  assert.equal(queryExpression('say "hi"'), '"say ""hi"""')
  assert.equal(collapseSnippet('这 个 模 型 很 好 model ok'), '这个模型很好 model ok')
  assert.equal(collapseSnippet('我 试 了 下 ， 会 话'), '我试了下，会话', 'CJK punctuation keeps no artificial spaces')
  assert.equal(collapseSnippet('会 话 [ x ] 模 型'), '会话[ x ]模型', 'latin words inside brackets keep their real spaces')
})

test('a stored log is a concatenation of frames; every frame is decoded', () => {
  const first = zstdCompressSync(Buffer.from('{"type":"session","id":"session-a"}\n', 'utf8'))
  const second = zstdCompressSync(Buffer.from('{"type":"user/message","seq":1,"data":{"content":[{"type":"text","text":"模型"}]}}\n', 'utf8'))
  // The JSONL writer appends one frame per batch: a whole-file one-shot decoder
  // would return only the header and silently index nothing.
  const container = Buffer.concat([first, second])
  assert.equal(zstdFrameRanges(container).length, 2)
  const text = decodeZstdContainer(container)
  assert.match(text, /user\/message/)
  assert.match(text, /模型/)
  // A torn final frame (a writer still appending) is ignored, not fatal.
  const torn = Buffer.concat([container, Buffer.from([0x28, 0xb5, 0x2f])])
  assert.equal(zstdFrameRanges(torn).length, 2)
  assert.equal(decodeZstdContainer(torn).includes('模型'), true)
})

test('build indexes message text and answers CJK substrings', async () => {
  const f = fixture()
  try {
    f.write('obsidian', 'session-a', [HEADER('session-a'), USER('补充：飞猪出行页怎么没有写进去', 1), ASSISTANT('The model works fine', 2)])
    f.write('work', 'session-b', [HEADER('session-b'), USER('这个模型很好', 1)], { logName: 'session.jsonl.zstd', zstd: true })
    // A .zstd artifact whose bytes are not a zstd stream: reading it throws, and
    // the build must skip that one session instead of failing the whole pass.
    f.write('broken', 'session-c', [HEADER('session-c')], { logName: 'session.v4.jsonl.zstd', zstd: true })
    writeFileSync(join(f.root, 'sessions', 'broken', 'session-c', 'session.v4.jsonl.zstd'), Buffer.from([0, 1, 2, 3]))

    const index = indexFor(f)
    await index.build()
    assert.equal(index.status().state, 'ready')
    assert.ok(index.status().skipped >= 1, 'the malformed log is skipped, not fatal')

    const cjk = index.search('飞猪出行页', 20)
    assert.equal(cjk.state, 'ready')
    if (cjk.state !== 'ready') return
    assert.deepEqual(cjk.items.map((hit) => hit.sessionId), ['session-a'])
    assert.match(cjk.items[0].snippet, /飞猪出行页/)
    // Every hit names the message it came from, so the panel can group it under
    // its session and jump to it.
    assert.equal(cjk.items[0].role, 'user')
    assert.equal(cjk.items[0].seq, 1)

    const substring = index.search('模型', 20)
    assert.equal(substring.state, 'ready')
    if (substring.state !== 'ready') return
    assert.deepEqual(substring.items.map((hit) => hit.sessionId), ['session-b'], 'a CJK substring inside a longer run matches')
    // Matches keep their FTS5 markers so the panel can highlight them; the
    // artificial CJK spaces are still collapsed around the marked run.
    assert.equal(substring.items[0].snippet, '这个\u0001模型\u0002很好')

    const latin = index.search('model', 20)
    assert.equal(latin.state, 'ready')
    if (latin.state !== 'ready') return
    assert.deepEqual(latin.items.map((hit) => hit.sessionId), ['session-a'])

    index.close()
  } finally {
    f.cleanup()
  }
})

test('at most three passages per session come back from one query', async () => {
  const f = fixture()
  try {
    f.write('ws', 'session-a', [
      HEADER('session-a'),
      USER('deploy 第一步', 1),
      USER('deploy 第二步', 2),
      USER('deploy 第三步', 3),
      USER('deploy 第四步', 4),
    ])
    const index = indexFor(f)
    await index.build()
    const result = index.search('deploy', 20)
    assert.equal(result.state, 'ready')
    if (result.state !== 'ready') return
    assert.equal(result.items.length, 3, 'the per-session cap keeps a group readable')
    assert.deepEqual(result.items.map((hit) => hit.seq).sort((left, right) => left - right), [1, 2, 3], 'the first three messages matched')
    index.close()
  } finally {
    f.cleanup()
  }
})

test('one session with many matches does not starve the others', async () => {
  const f = fixture()
  try {
    const many = [HEADER('session-big')]
    for (let seq = 1; seq <= 200; seq += 1) many.push(USER('deploy 第 ' + seq + ' 步', seq))
    f.write('ws', 'session-big', many)
    f.write('ws', 'session-small', [HEADER('session-small'), USER('deploy 小结', 1)])
    const index = indexFor(f)
    await index.build()
    const result = index.search('deploy', 20)
    assert.equal(result.state, 'ready')
    if (result.state !== 'ready') return
    assert.deepEqual(Array.from(new Set(result.items.map((hit) => hit.sessionId))).sort(), ['session-big', 'session-small'], 'the small session is still returned')
    assert.equal(result.items.filter((hit) => hit.sessionId === 'session-big').length, 3, 'per-session cap still holds')
    index.close()
  } finally {
    f.cleanup()
  }
})

test('a v1 index database is dropped and rebuilt with the role column', async () => {
  const f = fixture()
  try {
    const require = createRequire(import.meta.url)
    const { DatabaseSync } = require('node:sqlite') as { DatabaseSync: new (path: string) => any }
    const legacy = new DatabaseSync(f.dbPath)
    legacy.exec("CREATE TABLE session_files (path TEXT PRIMARY KEY, session_id TEXT NOT NULL, mtime_ms INTEGER NOT NULL, size INTEGER NOT NULL, indexed_at INTEGER NOT NULL)")
    legacy.exec("CREATE VIRTUAL TABLE docs USING fts5(session_id UNINDEXED, seq UNINDEXED, time UNINDEXED, text, tokenize = 'unicode61')")
    legacy.exec("INSERT INTO docs (session_id, seq, time, text) VALUES ('stale', 1, 100, '旧 模 型')")
    legacy.close()

    f.write('ws', 'session-a', [HEADER('session-a'), USER('迁移后的模型', 7)])
    const index = indexFor(f)
    await index.build()
    const result = index.search('模型', 20)
    assert.equal(result.state, 'ready')
    if (result.state !== 'ready') return
    assert.deepEqual(result.items.map((hit) => hit.sessionId), ['session-a'], 'stale rows are gone after the rebuild')
    assert.equal(result.items[0].role, 'user')
    assert.equal(result.items[0].seq, 7)
    index.close()
  } finally {
    f.cleanup()
  }
})

test('a rebuild only re-reads changed sessions and drops removed ones', async () => {
  const f = fixture()
  try {
    const first = f.write('ws', 'session-a', [HEADER('session-a'), USER('alpha 第一版', 1)])
    f.write('ws', 'session-b', [HEADER('session-b'), USER('beta 第二版', 1)])
    const index = indexFor(f)
    await index.build()
    const initial = index.search('第一版', 20)
    assert.equal(initial.state, 'ready')
    if (initial.state !== 'ready') return
    assert.deepEqual(initial.items.map((hit) => hit.sessionId), ['session-a'])

    // Append a new message with an empty extra line so mtime/size both move.
    writeFileSync(first, [HEADER('session-a'), USER('alpha 第一版', 1), USER('gamma 新增内容', 2)].map((record) => JSON.stringify(record)).join('\n') + '\n')
    rmSync(join(f.root, 'sessions', 'ws', 'session-b'), { recursive: true, force: true })
    await index.build()

    const added = index.search('新增内容', 20)
    assert.equal(added.state, 'ready')
    if (added.state !== 'ready') return
    assert.deepEqual(added.items.map((hit) => hit.sessionId), ['session-a'], 'appended messages become searchable')

    const removed = index.search('第二版', 20)
    assert.equal(removed.state, 'ready')
    if (removed.state !== 'ready') return
    assert.deepEqual(removed.items, [], 'deleted sessions disappear from the index')

    const old = index.search('第一版', 20)
    assert.equal(old.state, 'ready')
    if (old.state !== 'ready') return
    assert.deepEqual(old.items.map((hit) => hit.sessionId), ['session-a'], 'unchanged session content stays indexed')
    index.close()
  } finally {
    f.cleanup()
  }
})

test('the first query reports building, then polls until the index is ready', async () => {
  const f = fixture()
  try {
    f.write('ws', 'session-a', [HEADER('session-a'), USER('ready 内容', 1)])
    const index = indexFor(f)
    const first = index.search('内容', 20)
    assert.equal(first.state, 'building', 'an idle index kicks a background build')
    await index.build()
    const second = index.search('内容', 20)
    assert.equal(second.state, 'ready')
    if (second.state !== 'ready') return
    assert.deepEqual(second.items.map((hit) => hit.sessionId), ['session-a'])
    index.close()
  } finally {
    f.cleanup()
  }
})

test('#24 search filters to allowedSessionIds before counting toward limit', async () => {
  const f = fixture()
  try {
    f.write('ws', 'hidden-1', [HEADER('hidden-1'), USER('shared-token alpha', 1)])
    f.write('ws', 'hidden-2', [HEADER('hidden-2'), USER('shared-token beta', 1)])
    f.write('ws', 'visible-1', [HEADER('visible-1'), USER('shared-token gamma', 1)])
    const index = indexFor(f)
    await index.build()

    const restricted = index.search('shared-token', 1, new Set(['visible-1']))
    assert.equal(restricted.state, 'ready')
    if (restricted.state !== 'ready') return
    assert.deepEqual(restricted.items.map((hit) => hit.sessionId), ['visible-1'])

    const empty = index.search('shared-token', 5, new Set())
    assert.equal(empty.state, 'ready')
    if (empty.state !== 'ready') return
    assert.deepEqual(empty.items, [])
    assert.equal(empty.hasMore, false)
    index.close()
  } finally {
    f.cleanup()
  }
})

test('#25 surfaceOp replacement shadows old messages and omits log-only events', async () => {
  const f = fixture()
  try {
    f.write('ws', 'session-surface', [
      HEADER('session-surface'),
      { type: 'user/message', seq: 1, time: 1000, surfaceOp: 'append', data: { content: [{ type: 'text', text: 'old-shadowed-text' }] } },
      { type: 'assistant/message', seq: 2, time: 1001, surfaceOp: 'append', data: { message: { content: [{ type: 'text', text: 'old-reply-text' }] } } },
      { type: 'user/message', seq: 3, time: 1002, data: { content: [{ type: 'text', text: 'log-only-secret' }] } },
      { type: 'user/message', seq: 4, time: 1003, surfaceOp: { op: 'replace', startSeq: 1, endSeq: 2 }, data: { content: [{ type: 'text', text: 'new-current-text' }] } },
    ])
    const index = indexFor(f)
    await index.build()

    const oldHit = index.search('old-shadowed-text', 10)
    assert.equal(oldHit.state, 'ready')
    if (oldHit.state === 'ready') assert.deepEqual(oldHit.items, [], 'replaced user message is excluded')

    const oldReply = index.search('old-reply-text', 10)
    assert.equal(oldReply.state, 'ready')
    if (oldReply.state === 'ready') assert.deepEqual(oldReply.items, [], 'replaced assistant message is excluded')

    const logOnly = index.search('log-only-secret', 10)
    assert.equal(logOnly.state, 'ready')
    if (logOnly.state === 'ready') assert.deepEqual(logOnly.items, [], 'log-only message without surfaceOp is excluded')

    const currentHit = index.search('new-current-text', 10)
    assert.equal(currentHit.state, 'ready')
    if (currentHit.state === 'ready') assert.deepEqual(currentHit.items.map((h) => h.sessionId), ['session-surface'])
    index.close()
  } finally {
    f.cleanup()
  }
})

test('#24 resolveVisibleSessionIds enforces cwd and primary origin', async () => {
  const { resolveVisibleSessionIds, sanitizeSearchQuery } = await import('../src/index.ts')
  const warn = () => {}
  const fromQuery = await resolveVisibleSessionIds({
    logger: { info: () => {}, warn },
    get: (name: string) => name === 'sessionQuery' ? {
      listSessions: async () => [
        { header: { id: 'ok-1', cwd: '/proj', origin: 'user' } },
        { header: { id: 'ok-branch', cwd: '/proj', origin: 'rewind' } },
        { header: { id: 'no-cwd', origin: 'user' } },
        { header: { id: 'child', cwd: '/proj', origin: 'subagent' } },
        { header: { id: 'side', cwd: '/proj', origin: 'side' } },
      ],
    } : undefined,
  })
  assert.deepEqual(Array.from(fromQuery ?? []).sort(), ['ok-1', 'ok-branch'])

  // Surrogate pair boundary + NUL stripping (#8)
  assert.equal(sanitizeSearchQuery('a\0b'), 'ab')
  const emoji = '😀' // 2 UTF-16 code units
  const clamped = sanitizeSearchQuery('a'.repeat(499) + emoji)
  assert.equal(clamped.length, 499, 'must not split a trailing surrogate pair at 500')
})

test('#26/#28 indexes assistant tool-call blocks and preserves tails of long messages', async () => {
  const f = fixture()
  try {
    f.write('ws', 'session-tools', [
      HEADER('session-tools'),
      {
        type: 'assistant/message',
        seq: 1,
        time: 1000,
        data: {
          message: {
            content: [
              { type: 'reasoning', text: 'hiddenReasoningSecret' },
              { type: 'tool-call', name: 'uniqueToolName', arguments: '{"target":"alphaArg"}' },
            ],
          },
        },
      },
      {
        type: 'tool/result',
        seq: 2,
        time: 1001,
        data: { message: { content: [{ type: 'text', text: 'independentToolResultSecret' }] } },
      },
      USER('x'.repeat(20_500) + ' tailwordMarker', 3),
    ])
    const index = indexFor(f)
    await index.build()

    const toolHit = index.search('uniqueToolName', 10)
    assert.equal(toolHit.state, 'ready')
    if (toolHit.state === 'ready') assert.deepEqual(toolHit.items.map((h) => h.sessionId), ['session-tools'])

    const argHit = index.search('alphaArg', 10)
    assert.equal(argHit.state, 'ready')
    if (argHit.state === 'ready') assert.deepEqual(argHit.items.map((h) => h.sessionId), ['session-tools'])

    const reasoningHit = index.search('hiddenReasoningSecret', 10)
    assert.equal(reasoningHit.state, 'ready')
    if (reasoningHit.state === 'ready') assert.deepEqual(reasoningHit.items, [])

    const resultHit = index.search('independentToolResultSecret', 10)
    assert.equal(resultHit.state, 'ready')
    if (resultHit.state === 'ready') assert.deepEqual(resultHit.items, [])

    const tailHit = index.search('tailwordMarker', 10)
    assert.equal(tailHit.state, 'ready')
    if (tailHit.state === 'ready') assert.deepEqual(tailHit.items.map((h) => h.sessionId), ['session-tools'])
    index.close()
  } finally {
    f.cleanup()
  }
})
