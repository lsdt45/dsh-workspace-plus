/**
 * Module-level bridge between the sidebar (which owns the session snapshot and
 * the plugin's own dialogs) and the Session-menu contribution this plugin
 * registers with the shared `ctx.contextMenus` registry.
 *
 * The contribution lives at plugin scope so the menu keeps its actions while
 * the sidebar re-renders (and so the registry can call it long after a row has
 * unmounted); the sidebar publishes the facts it alone owns — the row lookup,
 * the group list, the dialogs — and the contribution reads them on demand when
 * the menu opens. Same pattern as ui/search-host.ts: no React context crosses
 * the slot boundary.
 */

import type { Translate } from './core/time.ts'

/** The row facts the official Session menu reads. */
export interface SessionMenuRow {
  id: string
  title: string
  leaf: string
  cwd?: string
  blank?: boolean
  archived?: boolean
}

/** A workspace group as the Session menu lists it. */
export interface SessionMenuGroup {
  id: string
  name: string
}

/** Everything the plugin's own Session-menu contribution reads from the sidebar. */
export interface SessionMenuHostState {
  /** The row for one session, or null while it is not part of the visible tree. */
  rowOf: ((sessionId: string) => SessionMenuRow | null) | null
  /** Whether the session is bound to a workspace (the "follow workspace" choice applies). */
  hasWorkspace: ((sessionId: string) => boolean) | null
  /** Groups, in display order, as the submenu lists them. */
  groups: ReadonlyArray<SessionMenuGroup>
  /** Current section of a session: a group id, '' for Projects, null for "follow workspace". */
  sectionOf: ((sessionId: string) => string | null) | null
  /** Move a session into a section; null means "follow its workspace". */
  assignSection: ((sessionId: string, groupId: string | null) => void) | null
  /** Delete is offered only when the host service can do it. */
  deleteAvailable: boolean
  /** A delete is already in flight. */
  deleting: boolean
  /** Host capability probe: may this session be deleted at all? */
  checkDelete: (() => Promise<unknown>) | null
  copyText: ((text: string, doneKey: string) => void) | null
  openDirectory: ((path: string) => unknown) | null
  /** Switch the main view to a session (tab actions land here after a close). */
  openSession: ((sessionId: string) => unknown) | null
  openDialog: ((dialog: unknown) => void) | null
  openCustomize: ((target: unknown) => void) | null
  fail: ((reason: unknown) => void) | null
  refreshPage: (() => unknown) | null
  t: Translate | null
}

const emptyHost: SessionMenuHostState = {
  rowOf: null,
  hasWorkspace: null,
  groups: [],
  sectionOf: null,
  assignSection: null,
  deleteAvailable: false,
  deleting: false,
  checkDelete: null,
  copyText: null,
  openDirectory: null,
  openSession: null,
  openDialog: null,
  openCustomize: null,
  fail: null,
  refreshPage: null,
  t: null,
}

let currentHost: SessionMenuHostState = emptyHost

/** The sidebar publishes on every render; the menu contribution reads on opening. */
export const sessionMenuBridge = {
  state: (): SessionMenuHostState => currentHost,
  publish(next: SessionMenuHostState): void {
    currentHost = next
  },
}
