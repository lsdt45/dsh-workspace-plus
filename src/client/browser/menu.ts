/** Context menu: the per-kind item model, the pick handler and the rendered panel. */

import { ARCHIVED_FILTERS, VIEW_MODES } from '../core/view.ts'
import type { ArchivedFilter, TimeDirection, ViewMode } from '../core/view.ts'
import { E } from '../platform.ts'
import { PinIcon16, icon } from '../icons.ts'
import { messageOf } from '../host.ts'

/** One context-menu entry: a separator, a heading, or an action/radio item. */
export interface CtxItem {
  id?: string
  label?: string
  heading?: string
  sep?: boolean
  role?: string
  checked?: boolean
  disabled?: boolean
  danger?: boolean
  sub?: boolean
  submenu?: boolean
  shortcut?: string
  hint?: string
  groupChoice?: boolean
  /** A rendered leading node (a glyph element). */
  leading?: any
  /** A primitives icon component rendered at 14px. */
  leadingIcon?: any
}

/**
 * Everything the context menu receives from BetterBrowser. Host-injected
 * actions and state stay untyped (the shell's contracts are feature-probed);
 * the view preferences and store data carry their canonical types.
 */
export interface MenuInput {
  actions: any
  archiveSession: any
  archivedFilter: ArchivedFilter
  assignSessionSection: any
  assignWorkspaceGroup: any
  automaticSort: boolean
  copySessionText: any
  ctx: any
  deleteAvailable: boolean
  deleting: boolean
  fail: any
  forkSession: any
  items: any
  keyOf: any
  openDirectory: any
  /** Whether the "needs you" overview lists archived sessions too. */
  pendingArchived: boolean
  /** Whether the "needs you" overview is shown at all. */
  pendingOverview: boolean
  pinnedSet: ReadonlySet<string>
  refreshPage: any
  renameSession: any
  restoreSession: any
  setCtx: any
  setCtxSubmenu: any
  setCustomize: any
  /** Host pin toggle (the shipped row/menu pin); null on hosts without it. */
  toggleSessionPin: any
  setDialog: any
  setDrag: any
  setFlowOpen: any
  setFlowParent: any
  storeFolders: ReadonlyArray<string>
  t: any
  timeDirection: TimeDirection
  timeSorted: boolean
  togglePendingArchived: () => void
  togglePendingOverview: () => void
  unarchiveSession: any
  viewMode: ViewMode
  /** This workspace's archive-filter override, or null when it follows the global filter. */
  workspaceArchivedOf: (workspaceId: string) => ArchivedFilter | null
  /** Workspace pin membership, and its toggle. */
  pinnedWorkspaceSet: ReadonlySet<string>
  toggleWorkspacePin?: (workspaceId: string) => void
}

export function createMenu(input: MenuInput) {
  const {
    actions, archiveSession, archivedFilter, assignSessionSection, assignWorkspaceGroup, automaticSort, copySessionText, ctx, deleteAvailable, deleting, fail, forkSession, items, keyOf, openDirectory, pendingArchived, pendingOverview, pinnedSet, refreshPage, renameSession, restoreSession, setCtx, setCtxSubmenu, setCustomize, setDialog, setDrag, setFlowOpen, setFlowParent, storeFolders, t, timeDirection, timeSorted, togglePendingArchived, togglePendingOverview, toggleSessionPin, unarchiveSession, viewMode,
    workspaceArchivedOf, pinnedWorkspaceSet, toggleWorkspacePin,
  } = input

/* ------------------------- context menu ------------------------ */

/** Pin membership of one session in the tray (the host pin, plus any not-yet-migrated legacy pin). */
const isPinnedSession = (id: string): boolean => pinnedSet.has(String(id))

const ctxItems = (): CtxItem[] => {
  if (ctx === null) return []
  if (ctx.kind === 'view') {
    const choice = (id: string, label: string, checked: boolean, disabled = false): CtxItem => ({
      id, label: t(label), role: 'menuitemradio', checked, disabled,
      leading: checked ? icon('IconCheckOutline16', 14) : null,
    })
    const items: CtxItem[] = [{ heading: t('view.grouping') }]
    for (const mode of VIEW_MODES) items.push(choice('view-' + mode, 'view.' + mode, viewMode === mode))
    items.push({ sep: true }, { heading: t('view.sort') })
    items.push(choice('view-sort-manual', 'view.sort.manual', !automaticSort, timeSorted))
    items.push(choice('view-sort-latest', 'view.sort.latest', automaticSort, timeSorted))
    if (timeSorted) {
      for (const dir of ['latest', 'oldest']) items.push(choice('view-dir-' + dir, 'view.time.' + dir, timeDirection === dir))
    }
    items.push({ sep: true }, { heading: t('view.filter') })
    for (const filter of ARCHIVED_FILTERS) items.push(choice('view-filter-' + filter, 'view.filter.' + filter, archivedFilter === filter))
    // The overview is a view surface, not a preference buried in settings: the
    // × that hides it has to leave a way back, and this is it.
    items.push({ sep: true }, {
      id: 'view-pending', label: t('view.pending'), role: 'menuitemcheckbox', checked: pendingOverview,
      leading: pendingOverview ? icon('IconCheckOutline16', 14) : null,
    })
    // The needs-you block has its own archive rule: an archived conversation is
    // one the user already put away, so it stays out until asked for here.
    items.push({
      id: 'view-pending-archived', label: t('view.pendingArchived'), role: 'menuitemcheckbox', checked: pendingArchived,
      leading: pendingArchived ? icon('IconCheckOutline16', 14) : null,
    })
    return items
  }
  if (ctx.kind === 'folder') {
    const items: CtxItem[] = [
      { id: 'new-subfolder', label: t('menu.newSubfolder') },
      { id: 'new-subworkspace', label: t('menu.newSubWorkspace') },
      { id: 'rename-folder', label: t('menu.renameFolder') },
    ]
    if (storeFolders.includes(ctx.payload.path)) items.push({ id: 'remove-folder', label: t('menu.removeFolder'), danger: true })
    items.push({ sep: true })
    items.push({ id: 'customize', label: t('custom.title') })
    return items
  }
  if (ctx.kind === 'workspace') {
    const workspaceId = String(ctx.payload.workspaceId)
    const pinned = pinnedWorkspaceSet.has(workspaceId)
    const override = workspaceArchivedOf(workspaceId)
    const wsChoice = (id: string, label: string, checked: boolean): CtxItem => ({
      id, label: t(label), role: 'menuitemradio', checked,
      leading: checked ? icon('IconCheckOutline16', 14) : null,
    })
    const menu: CtxItem[] = [
      { id: 'rename', label: t('menu.rename'), leading: icon('IconEditOutline16', 14) },
      { id: 'group-workspace', label: t('wgroup.menu'), leading: icon('IconFolderOpenOutline16', 14), submenu: true },
    ]
    if (typeof toggleWorkspacePin === 'function') {
      menu.push({ id: 'pin-workspace', label: pinned ? t('menu.unpinWorkspace') : t('menu.pinWorkspace'), leading: E(PinIcon16, { size: 14 }) })
    }
    menu.push(
      { sep: true },
      { heading: t('view.filter') },
      wsChoice('ws-filter-follow', 'wsFilter.follow', override === null),
      wsChoice('ws-filter-hide', 'view.filter.hide', override === 'hide'),
      wsChoice('ws-filter-show', 'view.filter.show', override === 'show'),
      wsChoice('ws-filter-only', 'view.filter.only', override === 'only'),
      { sep: true },
      { id: 'delete', label: t('menu.delete'), leading: icon('IconTrashOutline16', 14), danger: true },
      { id: 'customize', label: t('custom.title'), leading: icon('IconPersonalizationOutline16', 14) },
    )
    return menu
  }
  if (ctx.kind === 'wgroup') {
    const items: CtxItem[] = [{ id: 'new-workspace-group', label: t('wgroup.new'), leading: icon('IconPlusOutline16', 14) }]
    if (ctx.payload.id) items.push(
      { sep: true },
      { id: 'rename-workspace-group', label: t('wgroup.rename'), leading: icon('IconEditOutline16', 14) },
      { id: 'delete-workspace-group', label: t('wgroup.delete'), leading: icon('IconTrashOutline16', 14), danger: true },
    )
    return items
  }
  if (ctx.kind === 'session') {
    const isPinned = pinnedSet.has(ctx.payload.id)
    const items: CtxItem[] = []
    if (ctx.payload.archived) items.push({ id: 'unarchive', label: t('menu.unarchive'), leading: icon('IconArchiveOutline20', 14), disabled: typeof unarchiveSession !== 'function' })
    else items.push(
      { id: 'rename', label: t('menu.renameSession'), leading: icon('IconEditOutline16', 14), disabled: typeof renameSession !== 'function' },
      { id: 'archive', label: t('menu.archiveSession'), leading: icon('IconArchiveOutline20', 14), disabled: typeof archiveSession !== 'function' },
    )
    items.push(
      { id: 'group-session', label: t('wgroup.menu'), leading: icon('IconListPenOutline16', 14), submenu: true },
      { id: 'delete-session', label: t('menu.deleteSession'), leading: icon('IconTrashOutline16', 14), danger: true, disabled: !deleteAvailable || ctx.payload.blank || deleting, hint: !deleteAvailable ? t('menu.deleteUnavailable') : undefined },
      { sep: true },
      { id: 'open-directory', label: t('menu.openDirectory'), leading: icon('IconFolderOpenOutline16', 14), disabled: !ctx.payload.cwd || typeof openDirectory !== 'function' },
      { id: 'copy-directory', label: t('menu.copyDirectory'), leading: icon('IconCopyOutline16', 14), disabled: !ctx.payload.cwd },
      { id: 'copy-id', label: t('menu.copySessionId'), leading: icon('IconLinkOutline16', 14) },
    )
    // This branch only renders on a host whose shared context-menu registry is
    // absent; on the current host the row menu is the shipped popup and the pin
    // is the shipped contribution. Either way the pin is the HOST's pin — the
    // plugin's own pin store is migrated into it at mount (see index.ts).
    if (!ctx.payload.archived) items.push(
      { sep: true },
      { id: 'fork', label: t('menu.fork'), leading: icon('IconBranchOutline16', 14), disabled: ctx.payload.blank || typeof forkSession !== 'function' },
    )
    if (!ctx.payload.archived && typeof toggleSessionPin === 'function') items.push(
      { id: 'pin', label: isPinned ? t('menu.unpin') : t('menu.pin'), leading: E(PinIcon16, { size: 14 }) },
    )
    items.push({ sep: true }, { id: 'customize', label: t('custom.title'), leading: icon('IconPersonalizationOutline16', 14) },
      { sep: true }, { id: 'refresh', label: t('menu.refresh'), leading: icon('IconRefreshOutline16', 14), shortcut: 'Ctrl+R', disabled: typeof refreshPage !== 'function' })
    return items
  }
  return [
    { id: 'rename-sgroup', label: t('menu.renameSgroup') },
    { sep: true },
    { id: 'customize', label: t('custom.title') },
  ]
}
const handleCtxPick = (id: string) => {
  const current = ctx
  if (current === null) return
  if (id.startsWith('assign-workspace-group:') && current.kind === 'workspace') {
    assignWorkspaceGroup(current.payload.workspaceId, id.slice('assign-workspace-group:'.length))
    setCtxSubmenu(null)
    setCtx(null)
    return
  }
  if (id.startsWith('assign-session-section:') && current.kind === 'session') {
    assignSessionSection(current.payload.id, id.slice('assign-session-section:'.length))
    setCtxSubmenu(null)
    setCtx(null)
    return
  }
  if (id === 'follow-workspace' && current.kind === 'session') {
    assignSessionSection(current.payload.id, null)
    setCtxSubmenu(null)
    setCtx(null)
    return
  }
  if (id === 'new-workspace-group') {
    setDialog({ kind: 'wgroup-new',
      workspaceId: current.kind === 'workspace' ? current.payload.workspaceId : undefined,
      sessionId: current.kind === 'session' ? current.payload.id : undefined,
    })
    setCtxSubmenu(null)
    setCtx(null)
    return
  }
  setCtxSubmenu(null)
  if (current.kind === 'view' && id === 'view-pending') {
    togglePendingOverview()
    setCtx(null)
    return
  }
  if (current.kind === 'view' && id === 'view-pending-archived') {
    togglePendingArchived()
    setCtx(null)
    return
  }
  if (current.kind === 'view' && id.startsWith('view-')) {
    const mode = id.slice('view-'.length)
    if ((VIEW_MODES as readonly string[]).includes(mode)) actions.setViewMode(mode)
    else if (id.startsWith('view-dir-')) actions.setTimeDirection(id.slice('view-dir-'.length))
    else if (id.startsWith('view-sort-') && !timeSorted) actions.setSortOrder(id.slice('view-sort-'.length))
    else if (id.startsWith('view-filter-')) actions.setArchivedFilter(id.slice('view-filter-'.length))
    setCtx(null)
    setDrag(null)
    return
  }
  if (current.kind === 'workspace' && id === 'pin-workspace') {
    if (typeof toggleWorkspacePin === 'function') toggleWorkspacePin(String(current.payload.workspaceId))
    setCtx(null)
    return
  }
  if (current.kind === 'workspace' && id.startsWith('ws-filter-')) {
    const kind = id.slice('ws-filter-'.length)
    actions.setWorkspaceArchived(String(current.payload.workspaceId), kind === 'follow' ? null : kind)
    setCtx(null)
    return
  }
  if (id === 'customize') {
    const payload = current.payload
    let name = payload.name
    if (current.kind === 'workspace') name = payload.title || payload.leaf
    else if (current.kind === 'session') name = payload.title
    setCustomize({ kind: current.kind, entryKey: keyOf(current.kind, payload), name })
    setCtx(null)
    return
  }
  const { kind, payload } = current
  setCtx(null)
  if (kind === 'folder' && id === 'new-subfolder') setDialog({ kind: 'folder-new', parentPath: payload.path })
  else if (kind === 'folder' && id === 'new-subworkspace') { setFlowParent(payload.path); setFlowOpen(true) }
  else if (kind === 'folder' && id === 'rename-folder') setDialog({ kind: 'folder-rename', path: payload.path })
  else if (kind === 'folder' && id === 'remove-folder') setDialog({ kind: 'folder-delete', path: payload.path })
  else if (kind === 'workspace' && id === 'rename') setDialog({ kind: 'ws-rename', workspace: payload })
  else if (kind === 'workspace' && id === 'delete') setDialog({ kind: 'ws-delete', workspace: payload })
  else if (kind === 'wgroup' && id === 'rename-workspace-group') setDialog({ kind: 'wgroup-rename', groupId: payload.id, name: payload.name })
  else if (kind === 'wgroup' && id === 'delete-workspace-group') setDialog({ kind: 'wgroup-delete', group: payload })
  else if (kind === 'sgroup' && id === 'rename-sgroup') setDialog({ kind: 'sgroup-rename', target: payload })
  else if (kind === 'session' && id === 'pin' && typeof toggleSessionPin === 'function') toggleSessionPin(payload.id, isPinnedSession(payload.id))
  else if (kind === 'session' && id === 'rename') setDialog({ kind: 'sess-rename', session: payload })
  else if (kind === 'session' && id === 'fork') { Promise.resolve().then(() => forkSession(payload.id)).catch(error => fail(messageOf(error))) }
  else if (kind === 'session' && id === 'unarchive') restoreSession(payload.id)
  else if (kind === 'session' && id === 'archive') { Promise.resolve().then(() => archiveSession(payload.id)).catch(fail) }
  else if (kind === 'session' && id === 'delete-session' && deleteAvailable && !payload.blank && !deleting) setDialog({ kind: 'sess-delete', session: payload })
  else if (kind === 'session' && id === 'open-directory' && payload.cwd) { Promise.resolve().then(() => openDirectory(payload.cwd)).catch(error => fail(messageOf(error))) }
  else if (kind === 'session' && id === 'copy-directory' && payload.cwd) copySessionText(payload.cwd, 'copy.directory.done')
  else if (kind === 'session' && id === 'copy-id') copySessionText(payload.id, 'copy.sessionId.done')
  else if (kind === 'session' && id === 'refresh' && typeof refreshPage === 'function') refreshPage()
}


  return { ctxItems, handleCtxPick }
}
