/** User actions behind dialogs and menus: rename, create, delete, section moves, clipboard and delete. */

import { buildSessionTree, collectSessionRows, countWorkspaces, findSessionGroup } from '../core/tree.ts'
import type { WorkspaceInput } from '../core/tree.ts'
import { messageOf, writeClipboardText } from '../host.ts'
import type { DeleteSessionResult } from '../host.ts'
import { normPath, splitTitleSegs } from '../core/text.ts'
import { autoColorFor } from '../core/appearance.ts'
import { ui } from '../platform.ts'
import { forgetTab, saveTabs } from '../tabs.ts'
import type { Translate } from '../core/time.ts'
import type { BrowserSessionList, BrowserSessionRow, BrowserTreeNode, BrowserWorkspaceGroup } from './model.ts'

/** The workspace-group dialog payload (new-group and rename carry different ids). */
export interface WorkspaceGroupTarget {
  groupId?: string | null
  workspaceId?: string
  sessionId?: string
}

/** The session-group dialog payload: the group's path plus the workspace it lives in. */
export interface SessionGroupTarget {
  workspaceId: string
  path: string
  name: string
}

/** Everything the handlers read: shell actions, host callbacks, snapshots and stores. */
export interface BrowserActionsInput {
  actions: any
  deleteSession?: ((sessionId: string) => Promise<DeleteSessionResult | null | undefined>) | null
  deleteWorkspace?: ((workspaceId: string) => unknown) | null
  deletingRef: { current: boolean }
  fail: (text: string) => void
  items?: ReadonlyArray<WorkspaceInput> | null
  list?: BrowserSessionList | null
  pinnedList: ReadonlyArray<unknown>
  refreshSessions?: (() => Promise<unknown>) | null
  renameByUser: (sessionId: string, title: string) => unknown
  renameWorkspace?: ((workspaceId: string, title: string) => unknown) | null
  sessionsOf: (workspace: WorkspaceInput, includeSectioned?: boolean) => BrowserSessionRow[]
  setDeleting: (value: boolean) => void
  setDialog: (dialog: any) => void
  setErrorText: (text: string) => void
  setNotice: (text: string | null) => void
  storeFolders: ReadonlyArray<string | null | undefined>
  t: Translate
  tree: BrowserTreeNode
  workspaceGroupIds: ReadonlySet<string>
  workspaceGroupOf: (workspaceId: string) => string
  workspaceGroups: ReadonlyArray<BrowserWorkspaceGroup>
  workspaceIndexOf: ReadonlyMap<string, string>
  /** Give newly created folders a stable colour from the palette. */
  autoColor?: boolean
}

export function createActions(input: BrowserActionsInput) {
  const {
    actions, deleteSession, deleteWorkspace, deletingRef, fail, items, list, pinnedList, refreshSessions, renameByUser, renameWorkspace, sessionsOf, setDeleting, setDialog, setErrorText, setNotice, storeFolders, t, tree, workspaceGroupIds, workspaceGroupOf, workspaceGroups, workspaceIndexOf, autoColor
  } = input

/* --------------------------- actions --------------------------- */

const assignWorkspaceGroup = (workspaceId: string, groupId: string | null): void => {
  const workspace = (items || []).find(workspace => workspace.workspaceId === workspaceId)
  if (!workspace) return
  if (groupId && !workspaceGroupIds.has(groupId)) return
  actions.assignWorkspaceGroup(workspaceId, groupId)
  for (const sessionId of workspace.sessionIds || []) actions.assignSessionSection(sessionId, null)
  if (groupId) actions.setExpanded('workspace-group:' + groupId, true)
}
const assignSessionSection = (sessionId: string, groupId: string | null): void => {
  if (!list || !list.byId || !list.byId[sessionId]) return
  if (groupId && !workspaceGroupIds.has(groupId)) return
  actions.assignSessionSection(sessionId, groupId)
  if (groupId) actions.setExpanded('workspace-group:' + groupId, true)
  if (groupId === null) {
    const workspaceId = workspaceIndexOf.get(sessionId)
    const workspaceGroup = workspaceGroupOf(workspaceId!)
    if (workspaceGroup) actions.setExpanded('workspace-group:' + workspaceGroup, true)
    if (workspaceId) actions.setSessionsExpanded(workspaceId, true)
  }
}
const submitWorkspaceGroup = (target: WorkspaceGroupTarget, rawName: string): void => {
  const name = String(rawName || '').trim()
  if (!name) { setErrorText(t('wgroup.error.empty')); return }
  if (workspaceGroups.some(group => group.id !== target.groupId && group.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
    setErrorText(t('wgroup.error.exists')); return
  }
  if (target.groupId) actions.renameWorkspaceGroup(target.groupId, name)
  else {
    const groupId = crypto.randomUUID()
    const workspaceId = (items || []).some(workspace => workspace.workspaceId === target.workspaceId) ? target.workspaceId : undefined
    actions.createWorkspaceGroup(groupId, name, workspaceId)
    if (workspaceId) {
      const workspace = (items || []).find(workspace => workspace.workspaceId === workspaceId)
      for (const sessionId of workspace!.sessionIds || []) actions.assignSessionSection(sessionId, null)
    }
    if (target.sessionId && list && list.byId && list.byId[target.sessionId]) actions.assignSessionSection(target.sessionId, groupId)
    actions.setExpanded('workspace-group:' + groupId, true)
  }
  setDialog(null)
}

const submitWorkspaceRename = (workspace: WorkspaceInput, nextTitle: string): void => {
  const title = String(nextTitle || '').trim()
  if (title === '' || title === workspace.title) { setDialog(null); return }
  Promise.resolve()
    .then(() => renameWorkspace!(workspace.workspaceId, title))
    .then(() => setDialog(null))
    .catch(fail)
}

const submitWorkspaceDelete = (workspace: WorkspaceInput): void => {
  Promise.resolve()
    .then(() => deleteWorkspace!(workspace.workspaceId))
    .then(() => {
      // Drop the plugin's per-workspace keys with the workspace itself.
      if (actions && typeof actions.forgetWorkspace === 'function') actions.forgetWorkspace(workspace.workspaceId)
      setDialog(null)
    })
    .catch(fail)
}

const submitSessionRename = (session: { id: string; title?: string }, nextTitle: string): void => {
  const title = String(nextTitle || '').trim()
  if (title === '' || title === session.title) { setDialog(null); return }
  Promise.resolve()
    .then(() => renameByUser(session.id, title))
    .then(() => setDialog(null))
    .catch(fail)
}
const submitSessionDelete = async (session: { id: string; blank?: boolean }): Promise<void> => {
  // The shared context menu probes delete availability before it opens this
  // dialog, but that probe does not update the sidebar's fallback-menu flag.
  // Do not let that cached flag veto a confirmation the host already offered;
  // the delete request itself is authoritative and reports failures via fail().
  if (deletingRef.current || typeof deleteSession !== 'function' || session.blank) return
  deletingRef.current = true
  setDeleting(true)
  try {
    const result = await deleteSession(session.id)
    // The Session is gone, so its chip could only navigate nowhere: drop it
    // (and its pin) instead of leaving a dead tab in the strip.
    saveTabs(forgetTab(session.id).tabs)
    actions.assignSessionSection(session.id, null)
    setDialog(null)
    setNotice(t('session.delete.done'))
    try {
      if (typeof refreshSessions === 'function') await refreshSessions()
    } catch (error) {
      setErrorText(t('session.delete.cleanupWarning') + '\n' + messageOf(error))
    }
    if (result && Array.isArray(result.warnings) && result.warnings.length > 0) setErrorText(t('session.delete.cleanupWarning'))
  } catch (error) {
    fail(t('session.delete.failed', { reason: messageOf(error) }))
  } finally {
    deletingRef.current = false
    setDeleting(false)
  }
}
const copySessionText = async (text: string, successKey: string): Promise<void> => {
  try {
    if (!await writeClipboardText(text, ui.writeClipboard)) throw new Error(t('copy.failed'))
    setNotice(t(successKey))
  } catch (error) { fail(messageOf(error)) }
}

/** Rename one session sub-group: rewrite the title prefix of every member. */
const submitSessionGroupRename = (target: SessionGroupTarget, rawName: string): void => {
  const name = normPath(rawName)
  if (name === '') { setErrorText(t('folder.error.empty')); return }
  if (name === target.name) { setDialog(null); return }
  const workspace = (items || []).find(w => w.workspaceId === target.workspaceId)
  if (!workspace) { setDialog(null); return }
  const node = findSessionGroup(buildSessionTree(sessionsOf(workspace)), target.path)
  if (!node) { setDialog(null); return }
  const parentPath = target.path.includes('/') ? target.path.slice(0, target.path.lastIndexOf('/')) : ''
  const nextPath = parentPath !== '' ? parentPath + '/' + name : name
  const affected = collectSessionRows(node)
  Promise.resolve()
    .then(async () => {
      for (const row of affected) {
        if (row.blank) continue
        const nextTitle = nextPath + row.title!.slice(target.path.length)
        await renameByUser(row.id!, nextTitle)
      }
    })
    .then(() => setDialog(null))
    .catch(fail)
}

const findTreeNode = (node: BrowserTreeNode, path: string): BrowserTreeNode | null => {
  if (node.path === path) return node
  for (const folder of node.folders) {
    const hit = findTreeNode(folder, path)
    if (hit) return hit
  }
  return null
}

const submitFolderNew = (parentPath: string, rawPath: string): void => {
  const parent = normPath(parentPath)
  const sub = normPath(rawPath)
  if (sub === '') { setErrorText(t('folder.error.empty')); return }
  const p = parent !== '' ? parent + '/' + sub : sub
  // Existence check covers explicit folders AND every folder derived
  // from workspace titles, so "already exists" means either kind.
  const derived = new Set<string>()
  for (const w of items || []) {
    const segs = splitTitleSegs(w.title)
    for (let i = 1; i < segs.length; i++) derived.add(segs.slice(0, i).join('/'))
  }
  if (storeFolders.includes(p) || derived.has(p)) { setErrorText(t('folder.error.exists')); return }
  actions.addFolder(p)
  // New-item auto colour: only the folders this dialog creates get a colour,
  // and only while the preference is on. It is an ordinary styling entry, so
  // the appearance dialog can change or clear it later.
  if (autoColor) {
    try { actions.setStyling('folder:' + p, { color: autoColorFor('folder:' + p) }) } catch { /* styling is decoration */ }
  }
  setDialog(null)
}

const submitFolderRename = (oldPath: string, rawPath: string): void => {
  const newPath = normPath(rawPath)
  if (newPath === '') { setErrorText(t('folder.error.empty')); return }
  if (newPath === oldPath) { setDialog(null); return }
  const node = findTreeNode(tree, oldPath)
  const hasChildren = node ? countWorkspaces(node) > 0 : false
  const prefix = oldPath + '/'
  const affected = hasChildren
    ? (items || []).filter(w => !workspaceGroupOf(w.workspaceId) && String(w.title || '').startsWith(prefix))
    : []
  Promise.resolve()
    .then(async () => {
      for (const w of affected) {
        const nextTitle = newPath + String(w.title).slice(oldPath.length)
        await renameWorkspace!(w.workspaceId, nextTitle)
      }
    })
    .then(() => { actions.renameFolder(oldPath, newPath); setDialog(null) })
    .catch(fail)
}

const submitFolderDelete = (path: string): void => {
  const node = findTreeNode(tree, path)
  if (node && countWorkspaces(node) > 0) { setErrorText(t('folder.error.notEmpty')); return }
  actions.removeFolder(path)
  setDialog(null)
}


  return { assignSessionSection, assignWorkspaceGroup, copySessionText, findTreeNode, submitFolderDelete, submitFolderNew, submitFolderRename, submitSessionDelete, submitSessionGroupRename, submitSessionRename, submitWorkspaceDelete, submitWorkspaceGroup, submitWorkspaceRename }
}
