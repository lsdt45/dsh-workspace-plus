/**
 * Workspace-switch hook.
 *
 * A Workspace switch is invisible once it happens: the host creates or reuses a
 * blank Session in the target Workspace and navigates to it, which is the exact
 * shape of "new session" (see {@link reconcileTabs}). The gesture itself is only
 * visible at the navigation call, so this module records it there.
 *
 * The shell's Workspace chip reaches navigation through
 * `uiWorkspace.openWorkspace`; "new session" reaches the same method *indirectly*
 * (uiWorkspace.startSession calls it), so the wrapper records only calls made
 * from the outside and a new session stays an "open a tab" gesture.
 *
 * The service the plugin receives is a cordis traceable proxy: every method read
 * comes back as a fresh wrapper, so identity checks against it never hold and
 * the wrapper has to be installed on the underlying service object
 * (`Symbol.for('cordis.original')`) instead. Uninstalling deletes it again rather
 * than reassigning, so a prototype-hosted method is not left shadowed.
 * Hosts without openWorkspace (older DSH releases) install nothing and keep the
 * previous "one more tab" behaviour.
 */

import { clearWorkspaceSwitch, markWorkspaceSwitch } from './tabs.ts'

/** Key cordis uses to expose the raw object behind a traceable service proxy. */
const ORIGINAL = Symbol.for('cordis.original')

/** The subset of the shell's uiWorkspace service this hook needs. */
export interface WorkspaceNavigator {
  openWorkspace?: (...args: any[]) => any
  startSession?: (...args: any[]) => any
}

/** The plain object mutations must land on: the service itself, not its proxy. */
function rawServiceOf(value: any): any {
  const raw = value === null || value === undefined ? undefined : value[ORIGINAL]
  return raw !== null && typeof raw === 'object' ? raw : value
}

/**
 * Record the next Workspace switch on the shell's navigation service.
 * @param uiWorkspace - the shell's `uiWorkspace` service (untyped at this boundary).
 * @returns an uninstall function that restores the service.
 */
export function installWorkspaceSwitchHook(uiWorkspace: WorkspaceNavigator): () => void {
  if (uiWorkspace === null || typeof uiWorkspace !== 'object') return () => {}
  const raw = rawServiceOf(uiWorkspace)
  if (typeof raw.openWorkspace !== 'function') return () => {}
  // The host methods are read once, through the proxy, so the plugin calls
  // exactly what the shell would have called. Each read comes back as a cordis
  // shadow-method wrapper whose receiver decides which context the call runs
  // under, so the wrapper below forwards its own `this` instead of binding one
  // captured at install time.
  const callOpen = uiWorkspace.openWorkspace!
  const callStart = typeof uiWorkspace.startSession === 'function' ? uiWorkspace.startSession : null
  const ownOpen = Object.hasOwn(raw, 'openWorkspace') ? raw.openWorkspace : null
  const ownStart = Object.hasOwn(raw, 'startSession') ? raw.startSession : null
  // Depth counter rather than a boolean: a nested navigation inside startSession
  // must not leak the "new session" gesture into a later, independent switch.
  let starting = 0
  const wrappedOpen = function (this: any, ...args: any[]): any {
    if (starting === 0) markWorkspaceSwitch()
    return callOpen.apply(this, args)
  }
  const wrappedStart = callStart === null
    ? null
    : function (this: any, ...args: any[]): any {
      // "New session" is the gesture that must NOT take over a tab, so it
      // revokes any intent recorded earlier: an aborted switch must not be
      // resolved by the next new session.
      clearWorkspaceSwitch()
      starting += 1
      try {
        return callStart.apply(this, args)
      } finally {
        starting -= 1
      }
    }
  raw.openWorkspace = wrappedOpen
  if (wrappedStart !== null) raw.startSession = wrappedStart
  let installed = true
  return () => {
    if (!installed) return
    installed = false
    if (raw.openWorkspace === wrappedOpen) {
      if (ownOpen === null) delete raw.openWorkspace
      else raw.openWorkspace = ownOpen
    }
    if (wrappedStart !== null && raw.startSession === wrappedStart) {
      if (ownStart === null) delete raw.startSession
      else raw.startSession = ownStart
    }
  }
}
