/**
 * core/search.ts — pure projections behind the search overlay: candidate rows,
 * local title/workspace matches, recent rows, and the merge with the Host's
 * full-text content page.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CONTENT_QUERY_MIN_CODE_POINTS, createSearchPageCache, groupContentHits, isContentQueryReady, isContentSearchUnavailable, localSearch, matchCommands, mergeSearchResults, normalizeQuery, recentSearchRows, searchCandidates, searchFailure, snippetParts } from '../src/client/core/search.ts'

const list = {
  ids: ['a', 'b', 'c', 'd'],
  byId: {
    a: { id: 'a', title: 'Git commit and push', updatedAt: 300 },
    b: { id: 'b', displayTitle: 'Plan review', updatedAt: 500 },
    c: { id: 'c', blank: true, title: 'New session', updatedAt: 100 },
    d: { id: 'd', title: 'Ordinary chat', updatedAt: 400 },
  },
}
const labelOf = (id: string): string => ({ a: 'web-frontend', b: 'mobile-app', c: 'web-frontend', d: '' } as Record<string, string>)[id] || ''

test('searchCandidates skips blank rows and keeps the list order with workspace labels', () => {
  const rows = searchCandidates(list, labelOf)
  assert.deepEqual(rows.map((row) => row.id), ['a', 'b', 'd'])
  assert.deepEqual(rows[0], { id: 'a', title: 'Git commit and push', workspace: 'web-frontend', updatedAt: 300 })
  assert.equal(rows[1].title, 'Plan review', 'displayTitle wins over title')
})

test('searchCandidates tolerates a missing list or byId lookup', () => {
  assert.deepEqual(searchCandidates(null, labelOf), [])
  assert.deepEqual(searchCandidates({ ids: ['missing'] } as any, labelOf), [])
})

test('normalizeQuery trims and stringifies', () => {
  assert.equal(normalizeQuery('  git  '), 'git')
  assert.equal(normalizeQuery(null), '')
  assert.equal(normalizeQuery(undefined), '')
})

test('localSearch matches the title case-insensitively, newest first', () => {
  const rows = searchCandidates(list, labelOf)
  assert.deepEqual(localSearch(rows, 'GIT').map((row) => row.id), ['a'])
  assert.deepEqual(localSearch(rows, 'plan').map((row) => row.id), ['b'])
  assert.deepEqual(localSearch(rows, 'chat').map((row) => row.id), ['d'])
})

test('localSearch matches the workspace label and rejects an empty query', () => {
  const rows = searchCandidates(list, labelOf)
  assert.deepEqual(localSearch(rows, 'mobile').map((row) => row.id), ['b'])
  assert.deepEqual(localSearch(rows, 'web-front').map((row) => row.id), ['a'])
  assert.deepEqual(localSearch(rows, ''), [])
  assert.deepEqual(localSearch(rows, '   '), [])
})

test('localSearch keeps one row per session when both title and workspace match', () => {
  const rows = [{ id: 'x', title: 'web-frontend notes', workspace: 'web-frontend', updatedAt: 1 }]
  assert.deepEqual(localSearch(rows, 'web-front').map((row) => row.id), ['x'])
})

test('recentSearchRows sorts newest first and caps the count', () => {
  const rows = searchCandidates(list, labelOf)
  assert.deepEqual(recentSearchRows(rows, 2).map((row) => row.id), ['b', 'd'])
  assert.deepEqual(recentSearchRows(rows, 0), [])
})

test('mergeSearchResults leads with local matches and appends content-only hits in backend order', () => {
  const rows = searchCandidates(list, labelOf)
  const byId = (id: string) => rows.find((row) => row.id === id)
  const local = localSearch(rows, 'git')
  const merged = mergeSearchResults(local, [
    { sessionId: 'd', snippet: '…ordinary chat…' },
    { sessionId: 'b', snippet: '…plan review…' },
  ], byId, 20)
  assert.deepEqual(merged.items.map((row) => row.id), ['a', 'd', 'b'])
  assert.equal(merged.items[0].snippet, undefined, 'title-only matches carry no snippet')
  assert.equal(merged.items[1].snippet, '…ordinary chat…')
  assert.equal(merged.hasMore, false)
})

test('mergeSearchResults attaches the snippet to a session already matched locally', () => {
  const rows = searchCandidates(list, labelOf)
  const byId = (id: string) => rows.find((row) => row.id === id)
  const merged = mergeSearchResults(localSearch(rows, 'git'), [
    { sessionId: 'a', snippet: 'git commit and push workflow' },
    { sessionId: 'a', snippet: 'duplicate hit' },
  ], byId, 20)
  assert.deepEqual(merged.items.map((row) => row.id), ['a'])
  assert.equal(merged.items[0].snippet, 'git commit and push workflow')
})

test('mergeSearchResults skips content hits for sessions outside the candidates', () => {
  const rows = searchCandidates(list, labelOf)
  const byId = (id: string) => rows.find((row) => row.id === id)
  const merged = mergeSearchResults([], [{ sessionId: 'vanished', snippet: 'x' }], byId, 20)
  assert.deepEqual(merged.items, [])
})

test('mergeSearchResults reports hasMore when the merged list exceeds the limit', () => {
  const rows = searchCandidates(list, labelOf)
  const byId = (id: string) => rows.find((row) => row.id === id)
  const merged = mergeSearchResults(localSearch(rows, 'plan'), [
    { sessionId: 'd', snippet: 'x' },
  ], byId, 1)
  assert.deepEqual(merged.items.map((row) => row.id), ['b'])
  assert.equal(merged.hasMore, true)
})

test('mergeSearchResults ignores malformed content items', () => {
  const rows = searchCandidates(list, labelOf)
  const byId = (id: string) => rows.find((row) => row.id === id)
  const merged = mergeSearchResults([], [{ sessionId: '' } as any, null as any], byId, 20)
  assert.deepEqual(merged.items, [])
})


test('isContentQueryReady needs two code points and ignores surrounding blanks', () => {
  assert.equal(CONTENT_QUERY_MIN_CODE_POINTS, 2)
  assert.equal(isContentQueryReady(''), false)
  assert.equal(isContentQueryReady('   '), false)
  assert.equal(isContentQueryReady('a'), false)
  assert.equal(isContentQueryReady(' a '), false)
  assert.equal(isContentQueryReady('ab'), true)
  assert.equal(isContentQueryReady('git'), true)
  // A single CJK character is a complete word (#22) and is ready for content search.
  assert.equal(isContentQueryReady('模'), true)
  assert.equal(isContentQueryReady('模型'), true)
})

test('searchFailure keeps the Host error code and message', () => {
  const failure = searchFailure({ ok: false, error: { code: 'SESSION_QUERY_SEARCH_DISABLED', message: 'disabled here' } })
  assert.equal(failure.message, 'disabled here')
  assert.equal((failure as any).code, 'SESSION_QUERY_SEARCH_DISABLED')
  assert.equal(searchFailure({ error: 'plain text failure' }).message, 'plain text failure')
  assert.equal(searchFailure({ message: 'envelope message' }).message, 'envelope message')
  assert.equal(searchFailure(null).message, 'session search failed')
})

test('isContentSearchUnavailable recognizes the disabled index but not transient errors', () => {
  assert.equal(isContentSearchUnavailable({ code: 'SESSION_QUERY_SEARCH_DISABLED' }), true)
  assert.equal(isContentSearchUnavailable(new Error('session search is disabled: openAt "never"')), true)
  assert.equal(isContentSearchUnavailable('session search is unavailable: not mounted'), true)
  assert.equal(isContentSearchUnavailable(new Error('socket closed')), false)
  assert.equal(isContentSearchUnavailable(null), false)
  assert.equal(isContentSearchUnavailable(undefined), false)
})

test('createSearchPageCache serves hits, expires by TTL and evicts the oldest', () => {
  let now = 1_000
  const cache = createSearchPageCache({ max: 2, ttlMs: 100, now: () => now })
  const page = { items: [{ sessionId: 'a', snippet: 'x' }], hasMore: false }
  cache.set('plan', page)
  assert.equal(cache.get('plan'), page)
  assert.equal(cache.get('  plan  '), page, 'keys are normalized')
  now = 1_101
  assert.equal(cache.get('plan'), undefined, 'a stale page is dropped')
  assert.equal(cache.size, 0)
})

test('createSearchPageCache keeps the most recently read entry (LRU)', () => {
  const cache = createSearchPageCache({ max: 2, ttlMs: 60_000, now: () => 0 })
  const page = { items: [], hasMore: false }
  cache.set('a', page)
  cache.set('b', page)
  assert.equal(cache.get('a'), page, 'reading a refreshes its position')
  cache.set('c', page)
  assert.equal(cache.get('b'), undefined, 'the untouched entry is evicted')
  assert.equal(cache.get('a'), page)
  assert.equal(cache.get('c'), page)
})

test('createSearchPageCache can be disabled and cleared', () => {
  const disabled = createSearchPageCache({ ttlMs: 0 })
  disabled.set('plan', { items: [], hasMore: false })
  assert.equal(disabled.get('plan'), undefined)
  assert.equal(disabled.size, 0)
  const cache = createSearchPageCache()
  cache.set('git', { items: [], hasMore: false })
  cache.clear()
  assert.equal(cache.size, 0)
})

// ------------------------------------------- message hits and the panel layers
test('snippetParts turns FTS markers into highlighted runs', () => {
  assert.deepEqual(snippetParts('see \u0001plan\u0002 now'), [
    { text: 'see ' },
    { text: 'plan', mark: true },
    { text: ' now' },
  ])
  assert.deepEqual(snippetParts('plain text'), [{ text: 'plain text' }])
  assert.deepEqual(snippetParts(''), [])
  assert.deepEqual(snippetParts('trailing \u0001open'), [
    { text: 'trailing ' },
    { text: 'open', mark: true },
  ], 'an unterminated mark still renders highlighted')
})

test('groupContentHits groups passages by session, in rank order, hits by seq', () => {
  const byId = (id: string) => searchCandidates(list, labelOf).find((row) => row.id === id)
  const grouped = groupContentHits([
    { sessionId: 'b', seq: 9, time: 900, role: 'assistant', snippet: 'answer b' },
    { sessionId: 'a', seq: 4, time: 400, role: 'assistant', snippet: 'answer a' },
    { sessionId: 'b', seq: 3, time: 300, role: 'user', snippet: 'question b' },
    { sessionId: 'missing', seq: 1, role: 'user', snippet: 'gone' },
    { sessionId: 'a', seq: 2, time: 200, role: 'user', snippet: 'question a' },
  ], byId, 10)
  assert.deepEqual(grouped.groups.map((group) => group.session.id), ['b', 'a'], 'sessions keep backend rank order and unknown ids are dropped')
  assert.deepEqual(grouped.groups[0].hits.map((hit) => hit.seq), [3, 9], 'hits inside a session are ordered by seq')
  assert.equal(grouped.groups[1].hits[0].role, 'user')
  assert.equal(grouped.hasMore, false)
})

test('groupContentHits caps the session groups and reports more', () => {
  const byId = (id: string) => searchCandidates(list, labelOf).find((row) => row.id === id)
  const grouped = groupContentHits([
    { sessionId: 'a', seq: 1, role: 'user', snippet: 'a' },
    { sessionId: 'b', seq: 2, role: 'user', snippet: 'b' },
    { sessionId: 'd', seq: 3, role: 'user', snippet: 'd' },
  ], byId, 2)
  assert.deepEqual(grouped.groups.map((group) => group.session.id), ['a', 'b'])
  assert.equal(grouped.hasMore, true)
})

test('matchCommands matches labels and keywords and honours the cap', () => {
  const commands = [
    { id: 'dense', label: 'Row density · Dense', keywords: 'appearance 密度', run: () => {} },
    { id: 'compact', label: 'Row density · Compact', keywords: 'appearance 密度', run: () => {} },
    { id: 'refresh', label: 'Refresh', run: () => {} },
  ]
  assert.deepEqual(matchCommands(commands, '密度', 5).map((command) => command.id), ['dense', 'compact'])
  assert.deepEqual(matchCommands(commands, 'refr', 5).map((command) => command.id), ['refresh'])
  assert.deepEqual(matchCommands(commands, '', 5), [], 'an empty query is not a command search')
  assert.deepEqual(matchCommands(commands, 'density', 1).map((command) => command.id), ['dense'], 'the cap keeps the first matches')
})

test('#8/#10/#14/#15/#17/#18/#19/#20 official local search parity matrix', () => {
  const parityList = {
    ids: ['w1', 'w2', 'a7b9', 'ws-hier', 'orphan', 'refactor', 'side-1', 'sub-1', 'branch-1'],
    byId: {
      w1: { id: 'w1', title: 'Weekly sync notes', updatedAt: 2000 },
      w2: { id: 'w2', title: 'Sync dashboard', updatedAt: 1000 },
      a7b9: { id: 'a7b9', title: 'Café ＡＢＣ', updatedAt: 1500 },
      'ws-hier': { id: 'ws-hier', title: 'Landing page', updatedAt: 1200 },
      orphan: { id: 'orphan', title: 'Inbox', cwd: '/Users/dev/projectX/', updatedAt: 1100 },
      refactor: { id: 'refactor', title: 'Refactor build', updatedAt: 1050 },
      'side-1': { id: 'side-1', title: 'SideNote', origin: 'side', updatedAt: 3000 },
      'sub-1': { id: 'sub-1', title: 'ChildNote', origin: 'subagent', updatedAt: 3000 },
      'branch-1': { id: 'branch-1', title: 'BranchNote', origin: 'rewind', updatedAt: 3000 },
    },
  }
  const rows = searchCandidates(parityList, (id) => {
    if (id === 'w1' || id === 'w2') return 'ops'
    if (id === 'ws-hier') return '前端'
    return ''
  }).map((row) => row.id === 'ws-hier' ? { ...row, workspaceFull: 'web/前端' } : row)

  // #10 origin filtering: side & subagent excluded, rewind branch kept.
  assert.deepEqual(localSearch(rows, 'SideNote'), [])
  assert.deepEqual(localSearch(rows, 'ChildNote'), [])
  assert.deepEqual(localSearch(rows, 'BranchNote').map((r) => r.id), ['branch-1'])

  // #20 relevance ranking: older prefix match beats newer substring match.
  assert.deepEqual(localSearch(rows, 'sync').map((r) => r.id), ['w2', 'w1'])

  // #17 word-start fuzzy subsequence: wksn hits Weekly sync notes, fab does NOT match Refactor build.
  assert.deepEqual(localSearch(rows, 'wksn').map((r) => r.id), ['w1'])
  assert.deepEqual(localSearch(rows, 'fab'), [])

  // #18 multi-term cross-field AND.
  assert.deepEqual(localSearch(rows, 'ops weekly').map((r) => r.id), ['w1'])
  assert.deepEqual(localSearch(rows, 'ops missing'), [])

  // #15 session ID contiguous substring only.
  assert.deepEqual(localSearch(rows, '7B9').map((r) => r.id), ['a7b9'])
  assert.deepEqual(localSearch(rows, '79'), [])

  // #19 diacritic & width folding.
  assert.deepEqual(localSearch(rows, 'cafe').map((r) => r.id), ['a7b9'])
  assert.deepEqual(localSearch(rows, 'abc').map((r) => r.id), ['a7b9'])

  // #14 full hierarchical workspace name and unassigned cwd leaf.
  assert.deepEqual(localSearch(rows, 'web').map((r) => r.id), ['ws-hier'])
  assert.deepEqual(localSearch(rows, '前端').map((r) => r.id), ['ws-hier'])
  assert.deepEqual(localSearch(rows, 'projectX').map((r) => r.id), ['orphan'])

  // #8 NUL removal & 500 UTF-16 clamp without splitting surrogate pairs.
  assert.equal(normalizeQuery('  a\0b  '), 'ab')
  const clamped = normalizeQuery('a'.repeat(499) + '😀')
  assert.equal(clamped.length, 499)
})
