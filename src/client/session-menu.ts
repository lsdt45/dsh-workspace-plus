/**
 * The plugin's own Session-menu actions, contributed to the shared
 * `ctx.contextMenus` registry instead of drawn by a private panel.
 *
 * Why: DSH 0.2.2 owns one Web popup for every explicit object menu. It renders
 * the shipped actions (pin / rename / fork / copy id / archive), every other
 * plugin's contributions, and — through its `contextMenu.content` seat — the
 * legacy `sidebar.workspaces.session.menu.item` entries. A replacement sidebar
 * that drew its own panel for Session rows could never show any of those, so
 * the row menu now opens the shared popup and this plugin contributes the
 * actions the shipped menu does not have: the workspace-group submenu, delete,
 * open / copy working directory, appearance, refresh.
 *
 * The contribution resolves on opening and reads the sidebar through
 * menu-host.ts (the registry lives at plugin scope, the data at component
 * scope). Icon keys resolve through the shared `contextMenu.icon` slot, which
 * this module also occupies.
 */

import { CheckIcon16, icon } from './icons.ts'
import { sessionMenuBridge } from './menu-host.ts'
import type { SessionMenuHostState } from './menu-host.ts'

/**
 * Order inside the Session menu: after the shipped copy/open-with entries
 * (100–500) and before the archive footer (600 with `afterContent`).
 */
export const SESSION_MENU_ORDER = 700

/** Key of the contribution (the popup namespaces every action id with it). */
export const SESSION_MENU_ID = 'workspace-plus.session'

/** One keyed icon the popup renders through `contextMenu.icon`. */
interface MenuIconEntry {
  key: string
  render: () => unknown
}

/** Icon keys this contribution uses; all of them must be registered. */
export const SESSION_MENU_ICONS: ReadonlyArray<MenuIconEntry> = [
  { key: 'bw-menu.group', render: () => icon('IconListPenOutline16', 14) },
  { key: 'bw-menu.check', render: () => CheckIcon16({ size: 14 }) },
  { key: 'bw-menu.blank', render: () => null },
  { key: 'bw-menu.trash', render: () => icon('IconTrashOutline16', 14) },
  { key: 'bw-menu.folder', render: () => icon('IconFolderOpenOutline16', 14) },
  { key: 'bw-menu.copy', render: () => icon('IconCopyOutline16', 14) },
  { key: 'bw-menu.style', render: () => icon('IconPersonalizationOutline16', 14) },
  { key: 'bw-menu.refresh', render: () => icon('IconRefreshOutline16', 14) },
  { key: 'bw-menu.plus', render: () => icon('IconPlusOutline16', 14) },
]

/** A menu action as the shared registry accepts it (callbacks stay local). */
interface MenuAction {
  id: string
  label: string
  icon?: { key: string }
  disabled?: boolean
  danger?: boolean
  separatorBefore?: boolean
  children?: MenuAction[]
  run?: () => void
}

const checkIcon = (on: boolean): { key: string } => ({ key: on ? 'bw-menu.check' : 'bw-menu.blank' })

/**
 * Section submenu: the same choices the private panel offered — every group,
 * Projects, "follow workspace" for a bound session, and "new group…".
 * @param host - sidebar facts.
 * @param sessionId - row the menu belongs to.
 * @returns the submenu entries.
 */
function sectionActions(host: SessionMenuHostState, sessionId: string): MenuAction[] {
  const t = host.t
  if (t === null) return []
  const raw = host.sectionOf === null ? null : host.sectionOf(sessionId)
  const follows = raw === null && host.hasWorkspace !== null && host.hasWorkspace(sessionId)
  const current = follows ? null : (raw === null ? '' : raw)
  const actions: MenuAction[] = host.groups.map(group => ({
    id: 'group:' + group.id,
    label: group.name,
    icon: checkIcon(current === group.id),
    run: () => { if (host.assignSection !== null) host.assignSection(sessionId, group.id) },
  }))
  actions.push({
    id: 'group:',
    label: t('wgroup.unassigned'),
    icon: checkIcon(current === ''),
    run: () => { if (host.assignSection !== null) host.assignSection(sessionId, '') },
  })
  if (host.hasWorkspace !== null && host.hasWorkspace(sessionId)) {
    actions.push({
      id: 'group:follow',
      label: t('wgroup.followWorkspace'),
      icon: checkIcon(follows),
      run: () => { if (host.assignSection !== null) host.assignSection(sessionId, null) },
    })
  }
  actions.push({
    id: 'group:new',
    label: t('wgroup.new'),
    icon: { key: 'bw-menu.plus' },
    separatorBefore: true,
    run: () => { if (host.openDialog !== null) host.openDialog({ kind: 'wgroup-new', sessionId }) },
  })
  return actions
}

/**
 * Build this plugin's Session-menu actions for one captured row.
 * @param host - sidebar facts published through the bridge.
 * @param target - captured menu target (`{ sessionId, displayTitle }`).
 * @param deleteAvailable - result of the host delete probe (or the published default).
 * @returns actions in popup order; empty while the sidebar has not published yet.
 */
export function buildSessionMenuActions(
  host: SessionMenuHostState,
  target: { sessionId: string; displayTitle: string },
  deleteAvailable: boolean,
): MenuAction[] {
  const t = host.t
  if (t === null || host.rowOf === null) return []
  const found = host.rowOf(target.sessionId)
  const row = found === null
    ? { id: target.sessionId, title: target.displayTitle, leaf: target.displayTitle, cwd: '', blank: false, archived: false }
    : found
  const title = target.displayTitle !== '' ? target.displayTitle : (row.title || row.leaf)
  const actions: MenuAction[] = []
  if (host.sectionOf !== null && host.assignSection !== null) {
    actions.push({ id: 'group', label: t('wgroup.menu'), icon: { key: 'bw-menu.group' }, children: sectionActions(host, target.sessionId) })
  }
  actions.push({
    id: 'delete',
    label: t('menu.deleteSession'),
    icon: { key: 'bw-menu.trash' },
    danger: true,
    separatorBefore: true,
    disabled: !deleteAvailable || row.blank === true || host.deleting,
    run: () => {
      if (host.openDialog !== null) host.openDialog({ kind: 'sess-delete', session: row })
    },
  })
  const cwd = typeof row.cwd === 'string' ? row.cwd : ''
  actions.push({
    id: 'open-directory',
    label: t('menu.openDirectory'),
    icon: { key: 'bw-menu.folder' },
    disabled: cwd === '' || host.openDirectory === null,
    run: () => {
      if (host.openDirectory === null) return
      try {
        Promise.resolve(host.openDirectory(cwd)).catch(error => { if (host.fail !== null) host.fail(error) })
      } catch (error) {
        if (host.fail !== null) host.fail(error)
      }
    },
  })
  actions.push({
    id: 'copy-directory',
    label: t('menu.copyDirectory'),
    icon: { key: 'bw-menu.copy' },
    disabled: cwd === '' || host.copyText === null,
    run: () => { if (host.copyText !== null) host.copyText(cwd, 'copy.directory.done') },
  })
  actions.push({
    id: 'customize',
    label: t('custom.title'),
    icon: { key: 'bw-menu.style' },
    separatorBefore: true,
    run: () => {
      if (host.openCustomize !== null) host.openCustomize({ kind: 'session', entryKey: 'session:' + target.sessionId, name: title })
    },
  })
  actions.push({
    id: 'refresh',
    label: t('menu.refresh'),
    icon: { key: 'bw-menu.refresh' },
    disabled: host.refreshPage === null,
    run: () => { if (host.refreshPage !== null) host.refreshPage() },
  })
  return actions
}

/**
 * Register the plugin's icon occupants and Session-menu contribution.
 * Called from an injected scope that owns `contextMenus`, so the entries
 * withdraw when that plugin unloads.
 * @param ctx - context whose `contextMenus` service is available.
 * @param slots - the slot service (icon keys render through it).
 */
export function registerSessionMenu(ctx: any, slots: any): void {
  const menus = ctx.contextMenus
  if (menus === undefined || typeof menus.register !== 'function') return
  try {
    slots.inject('contextMenu.icon', function* () {
      for (const entry of SESSION_MENU_ICONS) {
        yield slots.register({ name: 'contextMenu.icon', key: entry.key }, entry.render)
      }
    })
  } catch (error) {
    console.warn('[dsh-workspace-plus] context-menu icons unavailable', error)
  }
  try {
    ctx.effect(() => menus.register({
      id: SESSION_MENU_ID,
      target: 'session',
      order: SESSION_MENU_ORDER,
      resolve: (target: { sessionId: string; displayTitle: string }) => {
        const host = sessionMenuBridge.state()
        if (typeof host.checkDelete !== 'function') {
          return buildSessionMenuActions(host, target, host.deleteAvailable)
        }
        // The host decides per session whether deleting is possible at all
        // (0.2.x deletes through a service that may be absent on old hosts).
        return host.checkDelete().then(
          (available: unknown) => buildSessionMenuActions(sessionMenuBridge.state(), target, available === true),
          () => buildSessionMenuActions(sessionMenuBridge.state(), target, false),
        )
      },
    }), 'better-workspace: session menu')
  } catch (error) {
    console.warn('[dsh-workspace-plus] session menu contribution failed', error)
  }
}
