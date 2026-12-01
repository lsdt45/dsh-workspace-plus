/** Pure probes for the host directory-picker capability behind the add-workspace flow. */

/**
 * Whether a native directory-pick rejection says the host only serves the
 * in-app `browse` interaction.
 *
 * DSH's directory-picker seam refuses a verb its composition cannot serve and
 * reports the served kind in a stable wire message:
 * `directoryPicker.pick needs the native capability; the composed picker serves "browse"`.
 * `uiWorkspace.pickDirectory()` wraps that message in a plain Error, so the
 * flow matches the two stable fragments rather than probing every host version
 * for a capability API the wire does not expose yet.
 */
export const isBrowseOnlyPicker = (reason: unknown): boolean => {
  const message = reason instanceof Error ? reason.message : String(reason)
  return /needs the native capability/i.test(message) && /serves\s+["']?browse["']?/i.test(message)
}

/**
 * Operator-facing text for a browse primitive failure. The workspace client
 * throws `DirectoryBrowseError`, whose `rpcError.message` is the Host's
 * business message; anything else falls back to the error's own message.
 */
export const browseFailureText = (reason: unknown): string => {
  if (reason !== null && typeof reason === 'object' && 'rpcError' in reason) {
    const rpcError = (reason as { rpcError?: unknown }).rpcError
    if (rpcError !== null && typeof rpcError === 'object' && 'message' in rpcError) {
      const message = (rpcError as { message?: unknown }).message
      if (typeof message === 'string' && message !== '') return message
    }
  }
  return reason instanceof Error ? reason.message : String(reason)
}

/** The shipped hole whose occupant is the composed directory-picking surface. */
export const DIRECTORY_FLOW_HOLE = 'sidebar.workspaces.directoryFlow'

/**
 * One shipped directory-flow occupant, ready to render: the component the
 * host's picker package registered into the hole, plus the inject face it
 * expects (`pick` for the native chooser, `listDirectory`/`createDirectory`/
 * `t` for the in-app browse dialog).
 *
 * The face is built by a zero-argument `inject()`, which is complete for
 * every occupant shipped today: none of them declares a `store` and the hole
 * is root-scoped, so the renderer would pass no extra arguments either. A
 * future occupant that declared a store would receive its actions as a second
 * argument and this zero-argument call would miss them.
 */
export interface OfficialFlow {
  component: any
  face: Record<string, unknown>
}

/**
 * Read the shipped picking surface off the slot ledger, or null when this
 * composition has none (no picker package mounted, an older host, or a
 * ledger whose entry carries no renderable component).
 *
 * Why the ledger and not the hole renderer: the child declaration belongs to
 * the shipped browser — this plugin's `sidebar.workspaces` registration tried
 * to declare the same children, lost that race on the real host and fell back
 * to a registration without children. Without the declaration the seat has no
 * `renderSlot` face for the hole (the renderer refuses a key the entry does
 * not declare), and the ctx-level entry only renders `'root'`. Registering an
 * occupant is still allowed, though, so rendering that occupant's component
 * with this seat's owner conversation is the one way the replaced sidebar can
 * hand the pick to the host's own surface: the OS chooser on a native host,
 * the shipped in-app dialog on a browse host.
 *
 * The per-entry face cache is not an optimisation. `entry.inject()` builds
 * fresh closures; the shipped browse dialog keys its open/reset effect on
 * `listDirectory`, so a face rebuilt on every re-render (any session or
 * status snapshot tick) re-ran that effect, reset the panes and re-listed the
 * home directory — the add-workspace panel jumping back to `~` while the
 * operator browses, and a folder created inside it losing its selection.
 * Entry objects are stable between ledger mutations ("stable reference
 * between mutations" — SlotRegistry.entries), so a WeakMap keyed by the entry
 * is exactly the official renderer's own cache axis: one face per
 * registration, dropped with it. A face that fails to build is not cached, so
 * a later read retries.
 *
 * @param entriesOf - ledger read for one hole (normally `slots.entries`).
 * @param options - alternative hole key; the sidebar one by default.
 * @returns a reader returning the live occupant or null.
 */
export function createOfficialFlowReader(
  entriesOf: (hole: string) => unknown,
  options: { hole?: string } = {},
): () => OfficialFlow | null {
  const hole = options.hole || DIRECTORY_FLOW_HOLE
  const faces = new WeakMap<object, OfficialFlow>()
  return () => {
    let list: unknown
    try { list = entriesOf(hole) } catch { return null }
    if (!Array.isArray(list)) return null
    for (const candidate of list) {
      if (candidate === null || typeof candidate !== 'object') continue
      const entry = candidate as { component?: unknown; inject?: unknown }
      if (typeof entry.component !== 'function' || typeof entry.inject !== 'function') continue
      const cached = faces.get(entry)
      if (cached !== undefined) return cached
      let face: unknown
      try { face = (entry.inject as () => unknown)() } catch { continue }
      if (face === null || typeof face !== 'object') continue
      const flow: OfficialFlow = { component: entry.component, face: face as Record<string, unknown> }
      faces.set(entry, flow)
      return flow
    }
    return null
  }
}
