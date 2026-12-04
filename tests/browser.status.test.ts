/**
 * B9 status system — the fourth state, the chip filter, the collapsed-container
 * totals and the "needs you" list.
 *
 * These are the pure halves of the feature: the state machine that decides what
 * a row shows, the failure fact the host projects, and the model projection the
 * sidebar renders. The bubbles and CSS are covered by the render smoke test.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { failedTurnOf } from '../src/client/core/view.ts'
import {
  STATE_ORDER, PULSE_RANK, PULSE_COLORS, countsText, countsTotal, emptyCounts, mergeCounts,
  relayStateOf, sessionStateOf, tallyState,
} from '../src/client/rows.ts'
import { createBrowserModel } from '../src/client/browser/model.ts'

const t = (key: string): string => key

// ------------------------------------------------------------ failure fact
test('failedTurnOf reads the host continuation projection, not a guess', () => {
  assert.equal(failedTurnOf({ projectionValues: { conversationContinuation: 42 } }), true)
  assert.equal(failedTurnOf({ projectionValues: { conversationContinuation: null } }), false)
  assert.equal(failedTurnOf({ projectionValues: {} }), false)
  assert.equal(failedTurnOf({}), false)
  assert.equal(failedTurnOf(null), false)
  // A projection that is not a seq must not read as a failure.
  assert.equal(failedTurnOf({ projectionValues: { conversationContinuation: '42' } }), false)
})

// ------------------------------------------------------------ state machine
test('a failed turn is the fourth state and outranks the unread reminder', () => {
  assert.equal(sessionStateOf({ failed: true }), 'failed')
  assert.equal(sessionStateOf({ failed: true, completed: true }), 'failed')
  // Waiting and running still come first: they are live, the failure is not.
  assert.equal(sessionStateOf({ failed: true, pending: 'approval' }), 'warning')
  assert.equal(sessionStateOf({ failed: true, running: true }), 'ongoing')
  assert.equal(sessionStateOf({ completed: true }), 'done')
  assert.equal(sessionStateOf({}), null)
})

test('the relay now carries the failed state outward but still hides running', () => {
  assert.equal(relayStateOf({ failed: true }), 'failed')
  assert.equal(relayStateOf({ running: true }), null)
  assert.equal(relayStateOf({ pending: 'question' }), 'warning')
})

test('every state has a rank and a colour for the pills and the glow', () => {
  assert.deepEqual(STATE_ORDER, ['warning', 'ongoing', 'failed', 'done'])
  for (const state of STATE_ORDER) {
    assert.equal(typeof PULSE_RANK[state], 'number')
    assert.match(PULSE_COLORS[state], /^#[0-9a-f]{6}$/)
  }
  // Attention order: waiting > running > failed > done.
  assert.ok(PULSE_RANK.warning > PULSE_RANK.ongoing)
  assert.ok(PULSE_RANK.ongoing > PULSE_RANK.failed)
  assert.ok(PULSE_RANK.failed > PULSE_RANK.done)
})

// ------------------------------------------------------------ count helpers
test('counts accumulate, merge and render in state order', () => {
  const counts = emptyCounts()
  tallyState(counts, 'warning')
  tallyState(counts, 'warning')
  tallyState(counts, 'failed')
  tallyState(counts, null)
  assert.equal(countsTotal(counts), 3)
  assert.equal(countsText(counts, t), '2 state.short.warning · 1 state.short.failed')
  mergeCounts(counts, { warning: 0, ongoing: 1, failed: 0, done: 2 })
  assert.equal(countsTotal(counts), 6)
  assert.equal(countsText(counts, t), '2 state.short.warning · 1 state.short.ongoing · 1 state.short.failed · 2 state.short.done')
  assert.equal(countsText(emptyCounts(), t), '')
})

// ------------------------------------------------------------ model
const session = (id: string, extra: Record<string, unknown> = {}) => ({
  id, displayTitle: id, title: id, blank: false, updatedAt: 1000, ...extra,
})

const statusStore = (records: Record<string, any>) => ({ get: (id: string) => records[id] })

function modelOf(options: any = {}) {
  const list = options.list || {
    ids: ['a', 'b', 'c'],
    byId: {
      a: session('a', { failedTurn: true }),
      b: session('b'),
      c: session('c'),
      // c is the session on screen: its unread reminder is suppressed.
    },
  }
  const statuses = options.statuses || statusStore({
    a: { running: false, completionUnread: false, pendingInteraction: undefined },
    b: { running: true, completionUnread: false, pendingInteraction: undefined },
    c: { running: false, completionUnread: true, pendingInteraction: undefined },
  })
  // The default fixture: one failed turn, one running session, one unread.
  if (list.byId.a) list.byId.a.projectionValues = { conversationContinuation: 7 }
  return createBrowserModel({
    items: options.items || [{ workspaceId: 'ws1', title: 'ws1', path: '/tmp/ws1', sessionIds: ['a', 'b', 'c'] }],
    list,
    archivedSet: options.archivedSet || new Set<string>(),
    archivedFilter: options.archivedFilter || 'hide',
    subCounts: new Map(),
    pending: null,
    statuses,
    t,
    sessionSectionOf: () => null,
    drag: null,
    sortOrder: 'manual',
    viewMode: 'projects',
    storeFolders: [],
    compactChains: true,
    workspaceGroupOf: () => '',
    statusPulse: true,
    expandedMap: null,
    sessionsExpandedMap: options.sessionsExpandedMap || null,
    sessionGroupsMap: null,
    stateFilter: options.stateFilter || null,
    pendingArchived: options.pendingArchived === true,
    resolveArchived: options.resolveArchived,
    hasArchivedOverride: options.hasArchivedOverride,
    pinnedWorkspaces: options.pinnedWorkspaces,
  })
}

test('the model exposes the failed flag and counts every state once', () => {
  const model = modelOf()
  assert.equal(model.sessionRowOf('a')!.failed, true)
  assert.equal(model.sessionRowOf('b')!.failed, false)
  assert.deepEqual(model.stateCounts, { warning: 0, ongoing: 1, failed: 1, done: 1 })
})

test('a state chip narrows the tree but keeps the chip counts', () => {
  const model = modelOf({ stateFilter: 'failed' })
  assert.equal(model.sessionRowOf('a')!.id, 'a')
  assert.equal(model.sessionRowOf('b'), null)
  assert.equal(model.sessionRowOf('c'), null)
  // Empty branches disappear with their last matching session.
  assert.equal(model.visibleItems.length, 1)
  // The chips must keep their own numbers while one of them is active.
  assert.deepEqual(model.stateCounts, { warning: 0, ongoing: 1, failed: 1, done: 1 })
})

test('the needs-you list holds waiting and failed sessions, attention first', () => {
  const failed = { projectionValues: { conversationContinuation: 3 } }
  const list = {
    ids: ['w1', 'f1', 'f2', 'ok'],
    byId: {
      w1: session('w1'),
      f1: session('f1', { updatedAt: 5000, ...failed }),
      f2: session('f2', { updatedAt: 9000, projectionValues: { conversationContinuation: 4 } }),
      ok: session('ok'),
    },
  }
  const model = modelOf({
    list,
    statuses: statusStore({ w1: { running: false, completionUnread: false, pendingInteraction: { kind: 'approval' } } }),
    items: [{ workspaceId: 'ws1', title: 'ws1', path: '/tmp/ws1', sessionIds: ['w1', 'f1', 'f2', 'ok'] }],
  })
  assert.deepEqual(model.pendingRows.map((row: any) => row.id), ['w1', 'f2', 'f1'])
})

test('the needs-you list leaves archived sessions out, whatever the tree filter does', () => {
  const failed = { projectionValues: { conversationContinuation: 9 } }
  const list = {
    ids: ['open', 'put-away'],
    byId: {
      open: session('open', { updatedAt: 2000, ...failed }),
      'put-away': session('put-away', { updatedAt: 9000, ...failed }),
    },
  }
  const archivedSet = new Set(['put-away'])
  const items = [{ workspaceId: 'ws1', title: 'ws1', path: '/tmp/ws1', sessionIds: ['open', 'put-away'] }]
  // The tree is set to show archived rows: that is a request about the tree,
  // not permission for the needs-you list to resurface what was put away.
  const shown = modelOf({ list, archivedSet, archivedFilter: 'show', items })
  assert.deepEqual(shown.pendingRows.map((row: any) => row.id), ['open'])
  assert.equal(shown.sessionRowOf('put-away')!.archived, true, 'the tree still shows it')
  // Explicit opt-in is the only way archived conversations come back.
  const withArchived = modelOf({ list, archivedSet, archivedFilter: 'show', items, pendingArchived: true })
  assert.deepEqual(withArchived.pendingRows.map((row: any) => row.id), ['put-away', 'open'])
})

test('a state chip narrows the needs-you list the same way', () => {
  const failed = { projectionValues: { conversationContinuation: 5 } }
  const list = {
    ids: ['waiting', 'broken'],
    byId: { waiting: session('waiting'), broken: session('broken', { ...failed }) },
  }
  const model = modelOf({
    list,
    statuses: statusStore({ waiting: { running: false, completionUnread: false, pendingInteraction: { kind: 'question' } } }),
    items: [{ workspaceId: 'ws1', title: 'ws1', path: '/tmp/ws1', sessionIds: ['waiting', 'broken'] }],
    stateFilter: 'failed',
  })
  assert.deepEqual(model.pendingRows.map((row: any) => row.id), ['broken'])
})

// ------------------------------------------- B10: per-workspace archive filter
test('one workspace can show its archive while the rest of the tree hides it', () => {
  const list = {
    ids: ['kept', 'put', 'plain'],
    byId: { kept: session('kept'), put: session('put'), plain: session('plain') },
  }
  const items = [
    { workspaceId: 'ws1', title: 'ws1', path: '/tmp/ws1', sessionIds: ['kept'] },
    { workspaceId: 'ws2', title: 'ws2', path: '/tmp/ws2', sessionIds: ['put', 'plain'] },
  ]
  const archivedSet = new Set(['put'])
  // Global 'hide', ws2 overridden to 'show': only ws2 surfaces its archived row.
  const model = modelOf({
    list, items, archivedSet, archivedFilter: 'hide',
    resolveArchived: (workspaceId: string | null | undefined) => (workspaceId === 'ws2' ? 'show' : 'hide'),
  })
  assert.ok(model.sessionRowOf('kept'), 'the ordinary row stays')
  assert.ok(model.sessionRowOf('put'), 'the override shows the archived row')
  assert.ok(model.sessionRowOf('plain'), 'an unarchived row in the same workspace stays too')

  // The reverse: global 'show' with ws2 pinned to 'only' keeps just its
  // archived row and hides the unarchived one.
  const only = modelOf({
    list, items, archivedSet, archivedFilter: 'show',
    resolveArchived: (workspaceId: string | null | undefined) => (workspaceId === 'ws2' ? 'only' : 'show'),
  })
  assert.ok(only.sessionRowOf('put'), 'the archived row survives')
  assert.equal(only.sessionRowOf('plain'), null, "'only' hides the unarchived row")
  assert.ok(only.sessionRowOf('kept'), 'the other workspace keeps its global filter')
})

// --------------------------------------------------- B10: pinned workspaces
test('a workspace whose own override hides everything stays visible', () => {
  // The reviewer's P1: 'only' on a workspace with no archived session must not
  // remove the row, because that row is the only way back to "follow global".
  const list = { ids: ['a'], byId: { a: session('a') } }
  const items = [{ workspaceId: 'ws1', title: 'ws1', path: '/tmp/ws1', sessionIds: ['a'] }]
  const model = modelOf({
    list, items,
    archivedFilter: 'hide',
    resolveArchived: () => 'only',
    hasArchivedOverride: () => true,
  })
  assert.deepEqual(model.visibleItems.map((workspace: any) => workspace.workspaceId), ['ws1'], 'the empty branch stays for unsetting the override')
  assert.equal(model.sessionRowOf('a'), null, 'its unarchived session is still hidden')

  // A global 'only' with no override (or a workspace without one) still hides
  // branches that have nothing archived.
  const globalOnly = modelOf({ list, items, archivedFilter: 'only' })
  assert.deepEqual(globalOnly.visibleItems.map((workspace: any) => workspace.workspaceId), [])
})

test('empty and all-archived workspaces stay visible under hide', () => {
  const list = { ids: ['put'], byId: { put: session('put') } }
  const items = [
    { workspaceId: 'empty', title: 'empty', path: '/tmp/empty', sessionIds: [] },
    { workspaceId: 'all-put', title: 'all-put', path: '/tmp/all-put', sessionIds: ['put'] },
  ]
  const model = modelOf({ list, items, archivedSet: new Set(['put']), archivedFilter: 'hide' })
  assert.deepEqual(model.visibleItems.map((workspace: any) => workspace.workspaceId), ['empty', 'all-put'], 'a newly created or fully archived workspace keeps its row')
})

test('a pinned workspace leaves the tree but keeps its session rows', () => {
  const model = modelOf({ pinnedWorkspaces: ['ws1'] })
  assert.deepEqual(model.visibleItems.map((workspace: any) => workspace.workspaceId), [], 'the pinned workspace left the tree')
  assert.deepEqual(model.pinnedWorkspaceRows.map((workspace: any) => workspace.workspaceId), ['ws1'])
  assert.deepEqual(model.sessionsOf(model.pinnedWorkspaceRows[0] as any).map((row: any) => row.id), ['a', 'b', 'c'])
})

test('collapsed containers roll their sessions up; open ones show dots instead', () => {
  const open = modelOf()
  assert.equal(open.wsCountsOf(open.visibleItems[0]), null)
  assert.deepEqual(open.wsAllCountsOf(open.visibleItems[0]), { warning: 0, ongoing: 1, failed: 1, done: 1 })
  const closed = modelOf({ sessionsExpandedMap: { ws1: false } })
  assert.deepEqual(closed.wsCountsOf(closed.visibleItems[0]), { warning: 0, ongoing: 1, failed: 1, done: 1 })
})
