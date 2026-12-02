/**
 * The plugin's Session-menu contribution — the actions the shipped popup must
 * show beside its own (group assignment, delete, working directory, appearance,
 * refresh) and the registration that puts them there.
 *
 * Source-level: the builder is pure and the registration only needs three
 * service methods, so this runs without a React stub or the bundle.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildSessionMenuActions, registerSessionMenu, SESSION_MENU_ICONS, SESSION_MENU_ID, SESSION_MENU_ORDER } from '../src/client/session-menu.ts'
import { sessionMenuBridge } from '../src/client/menu-host.ts'
import { saveTabs, setTabPinned } from '../src/client/tabs.ts'
import type { SessionMenuHostState } from '../src/client/menu-host.ts'

const t = (key: string): string => key

const host = (patch: Partial<SessionMenuHostState> = {}): SessionMenuHostState => ({
  rowOf: (id: string) => (id === 's1' ? { id: 's1', title: 'web/title', leaf: 'title', cwd: '/repos/app' } : null),
  hasWorkspace: (id: string) => id === 's1',
  groups: [{ id: 'g1', name: 'group one' }, { id: 'g2', name: 'group two' }],
  sectionOf: () => 'g1',
  assignSection: () => {},
  deleteAvailable: true,
  deleting: false,
  checkDelete: null,
  copyText: () => {},
  openDirectory: () => {},
  openSession: () => {},
  openDialog: () => {},
  openCustomize: () => {},
  fail: () => {},
  refreshPage: () => {},
  t,
  ...patch,
})

/** Ids of one action level, children included. */
const idsOf = (actions: readonly any[]): string[] => actions.flatMap(action => [action.id, ...idsOf(action.children || [])])

test('the contribution lists every plugin-owned action the shipped menu lacks', () => {
  const actions = buildSessionMenuActions(host(), { sessionId: 's1', displayTitle: 'web/title' }, true)
  assert.deepEqual(actions.map(action => action.id), ['group', 'delete', 'open-directory', 'copy-directory', 'customize', 'refresh'])
  assert.deepEqual(idsOf([actions[0]]), ['group', 'group:g1', 'group:g2', 'group:', 'group:follow', 'group:new'])
  const deleteAction = actions.find(action => action.id === 'delete')
  assert.equal(deleteAction?.danger, true)
  assert.equal(deleteAction?.disabled, false)
  for (const action of actions) assert.ok(action.label.startsWith('menu.') || action.label.startsWith('custom.') || action.label.startsWith('wgroup.'), action.label)
})

test('the section submenu marks the current section and offers Projects plus follow-workspace', () => {
  const actions = buildSessionMenuActions(host(), { sessionId: 's1', displayTitle: '' }, true)
  const children = actions[0].children as any[]
  assert.deepEqual(children.map(child => child.icon?.key), ['bw-menu.check', 'bw-menu.blank', 'bw-menu.blank', 'bw-menu.blank', 'bw-menu.plus'])
  assert.equal(children[2].label, 'wgroup.unassigned')
  assert.equal(children[3].label, 'wgroup.followWorkspace')
  assert.equal(children[4].separatorBefore, true)
})

test('delete is refused while the host probe says so or the session is blank', () => {
  const unavailable = buildSessionMenuActions(host(), { sessionId: 's1', displayTitle: '' }, false)
  assert.equal(unavailable.find(action => action.id === 'delete')?.disabled, true)
  const blank = buildSessionMenuActions(host({ rowOf: () => ({ id: 's1', title: '', leaf: '', blank: true }) }), { sessionId: 's1', displayTitle: '' }, true)
  assert.equal(blank.find(action => action.id === 'delete')?.disabled, true)
})

test('working-directory actions are disabled when the session has no directory', () => {
  const actions = buildSessionMenuActions(host({ rowOf: () => ({ id: 's1', title: 't', leaf: 't' }) }), { sessionId: 's1', displayTitle: '' }, true)
  assert.equal(actions.find(action => action.id === 'open-directory')?.disabled, true)
  assert.equal(actions.find(action => action.id === 'copy-directory')?.disabled, true)
})

test('nothing is contributed before the sidebar publishes', () => {
  assert.deepEqual(buildSessionMenuActions({ ...host(), t: null }, { sessionId: 's1', displayTitle: '' }, true), [])
  assert.deepEqual(buildSessionMenuActions({ ...host(), rowOf: null }, { sessionId: 's1', displayTitle: '' }, true), [])
})

test('registration occupies the session menu and every icon key', async () => {
  sessionMenuBridge.publish(host())
  // The icon occupants come through the injected generator; the slot stub
  // records every registration so the key list can be checked.
  const injectedIcons: string[] = []
  const slots = {
    register: (options: any) => {
      if (options.name === 'contextMenu.icon') injectedIcons.push(options.key)
      return () => {}
    },
    inject: (_hole: string, factory: () => any) => {
      const iterator = factory()
      for (const entry of iterator) { /* consume: the registrations are recorded above */ void entry }
    },
  }
  const umbrellas: any[] = []
  const contributions: any[] = []
  const ctx = {
    contextMenus: { register: (options: any) => { contributions.push(options); return () => {} } },
    effect: (factory: () => any) => { umbrellas.push(factory()) },
  }
  registerSessionMenu(ctx, slots)
  assert.equal(contributions.length, 1)
  assert.equal(contributions[0].id, SESSION_MENU_ID)
  assert.equal(contributions[0].target, 'session')
  assert.equal(contributions[0].order, SESSION_MENU_ORDER)
  assert.deepEqual(injectedIcons.sort(), SESSION_MENU_ICONS.map(entry => entry.key).sort())
  assert.equal(umbrellas.length, 1)
  const resolved = await contributions[0].resolve({ sessionId: 's1', displayTitle: 'web/title' })
  assert.deepEqual(resolved.map((action: any) => action.id), ['group', 'delete', 'open-directory', 'copy-directory', 'customize', 'refresh'])
})

test('registration resolves the host delete probe before offering delete', async () => {
  let probes = 0
  sessionMenuBridge.publish(host({ checkDelete: async () => { probes += 1; return true } }))
  const contributions: any[] = []
  const ctx = {
    contextMenus: { register: (options: any) => { contributions.push(options); return () => {} } },
    effect: (factory: () => any) => { factory() },
  }
  registerSessionMenu(ctx, { inject: () => {}, register: () => () => {} })
  const actions = await contributions[0].resolve({ sessionId: 's1', displayTitle: '' })
  assert.equal(probes, 1)
  assert.equal(actions.find((action: any) => action.id === 'delete')?.disabled, false)
})

test('the menu offers tab actions while the session has an open tab', () => {
  saveTabs(['s1', 's2'])
  try {
    const open = buildSessionMenuActions(host(), { sessionId: 's1', displayTitle: 'web/title' }, true)
    const tabs: any = open.find(action => action.id === 'tabs')
    assert.ok(tabs, 'an open tab must expose the tab actions')
    assert.deepEqual(tabs.children.map((action: any) => action.id), ['tabs:pin', 'tabs:close', 'tabs:close-others', 'tabs:close-history'])
    // A pinned tab: closing is disabled, unpinning is offered instead.
    setTabPinned('s1', true)
    const pinned: any = buildSessionMenuActions(host(), { sessionId: 's1', displayTitle: 'web/title' }, true)
      .find(action => action.id === 'tabs')
    assert.equal(pinned.children.find((action: any) => action.id === 'tabs:close').disabled, true)
    assert.equal(pinned.children.find((action: any) => action.id === 'tabs:pin').label, 'tabs.unpin')
  } finally {
    setTabPinned('s1', false)
    saveTabs([])
  }
})
