/**
 * Session deletion behind the shared context menu.
 *
 * The shared menu probes the host's delete route itself before it offers the
 * action. That probe does not update the sidebar's fallback-menu availability
 * state, so the confirmation handler must not depend on that cached flag.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createActions } from '../src/client/browser/actions.ts'
import type { BrowserActionsInput } from '../src/client/browser/actions.ts'
import { saveTabs, setActiveTab, tabsActive, tabsSnapshot } from '../src/client/tabs.ts'

type Effects = {
  deleting: boolean[]
  dialog: unknown[]
  notices: unknown[]
  errors: string[]
  failed: string[]
  assigned: Array<[string, unknown]>
  refreshed: number
  deleted: string[]
}

function harness(overrides: Partial<BrowserActionsInput> = {}, effects: Partial<Effects> = {}) {
  const seen: Effects = {
    deleting: [], dialog: [], notices: [], errors: [], failed: [], assigned: [], refreshed: 0, deleted: [],
    ...effects,
  }
  const input: BrowserActionsInput = {
    actions: {
      assignSessionSection: (id: string, section: unknown) => { seen.assigned.push([id, section]) },
      setExpanded: () => {},
      setSessionsExpanded: () => {},
      addFolder: () => {},
      removeFolder: () => {},
      renameFolder: () => {},
      createWorkspaceGroup: () => {},
      renameWorkspaceGroup: () => {},
      deleteWorkspaceGroup: () => {},
      forgetWorkspace: () => {},
    },
    deleteSession: async (sessionId: string) => {
      seen.deleted.push(sessionId)
      return { ok: true, removed: true, detached: false, warnings: [] }
    },
    deleteWorkspace: async () => {},
    deletingRef: { current: false },
    fail: (text: string) => { seen.failed.push(text) },
    items: [],
    list: { byId: {}, ids: [] },
    pinnedList: [],
    refreshSessions: async () => { seen.refreshed += 1 },
    renameByUser: () => {},
    renameWorkspace: async () => {},
    sessionsOf: () => [],
    setDeleting: (value: boolean) => { seen.deleting.push(value) },
    setDialog: (value: unknown) => { seen.dialog.push(value) },
    setErrorText: (value: string) => { seen.errors.push(value) },
    setNotice: (value: unknown) => { seen.notices.push(value) },
    storeFolders: [],
    t: (key: string) => key,
    tree: { path: '', folders: [], workspaces: [] },
    workspaceGroupIds: new Set(),
    workspaceGroupOf: () => '',
    workspaceGroups: [],
    workspaceIndexOf: new Map(),
    ...overrides,
  }
  return { actions: createActions(input), input, seen }
}

test('confirming a shared-menu delete runs without the sidebar fallback-menu flag', async () => {
  saveTabs(['s1', 's2'])
  setActiveTab('s1')
  try {
    const { actions, seen } = harness()
    await actions.submitSessionDelete({ id: 's1', blank: false })
    assert.deepEqual(seen.deleted, ['s1'], 'the confirmed delete must reach the host')
    assert.deepEqual(seen.deleting, [true, false])
    assert.deepEqual(seen.notices, ['session.delete.done'])
    assert.equal(seen.refreshed, 1)
    assert.deepEqual(seen.errors, [])
    assert.deepEqual(seen.failed, [])
    assert.deepEqual(seen.dialog, [null])
    assert.deepEqual(seen.assigned, [['s1', null]])
    assert.deepEqual(tabsSnapshot(), ['s2'])
    assert.equal(tabsActive(), 's2')
  } finally {
    saveTabs([])
    setActiveTab(null)
  }
})

test('blank sessions and a missing host delete function stay no-ops', async () => {
  const blank = harness()
  await blank.actions.submitSessionDelete({ id: 's1', blank: true })
  assert.deepEqual(blank.seen.deleted, [])
  assert.deepEqual(blank.seen.deleting, [])

  const missing = harness({ deleteSession: undefined })
  await missing.actions.submitSessionDelete({ id: 's1' })
  assert.deepEqual(missing.seen.deleted, [])
  assert.deepEqual(missing.seen.deleting, [])
})
