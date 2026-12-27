/**
 * Dispatch for the workspace commands the replaced browser can no longer
 * receive.
 *
 * The shipped browser owns `session.search` / `workspace.add` / `session.new`
 * and routes them through its own request store; replacing that browser makes
 * the keys look dead. Two input paths reach those commands, so both are covered
 * here — they are mutually exclusive in practice, never both:
 *
 *  - Web: the shell's DOM adapter dispatches on window bubbling. This listener
 *    matches the LIVE catalog binding in the capture phase, runs the sidebar's
 *    action, and consumes the event so the shipped handler does not run too
 *    (⌘N would otherwise open two Sessions).
 *  - Desktop: the Electron main process intercepts catalog bindings in
 *    `before-input-event`, calls `preventDefault()` and forwards the gesture
 *    over the preload bridge, so the page never sees a keydown. The plugin
 *    subscribes to the same bridge (window.dshDesktop.keyboard) and takes
 *    ⌘K / ⌘O. It must NOT take ⌘N: the shipped native command already opens
 *    exactly one Session, and handling it again would open two.
 *
 * Arbitration mirrors the shell's adapter (dsh-client-shortcuts
 * `src/client/dom.ts` + `native.ts`): a terminal owns its keys, a modal/menu
 * that is not this sidebar blocks the command, a held key repeats nothing, and
 * composition, AltGraph or a dead key are not commands.
 */
import { commandOfGesture } from './core/shortcuts.ts'
import type { ShortcutRowLike } from './core/shortcuts.ts'

/** What the three commands do on this sidebar. */
export interface SidebarShortcutActions {
  /** Omit to let the host or another plugin own `session.search` (⌘K / Ctrl+K). */
  search?: () => void
  add: () => void
  newSession: () => void
}

/** Options the shell's own arbitration is copied from. */
export interface ShortcutDispatchOptions {
  /**
   * The shell's modal selector (`ui.modalSelector`). Falls back to the same
   * literal the shipped adapter uses, so a host without the export still
   * arbitrates like one.
   */
  modalSelector?: string
  /** Modal kinds this sidebar still serves (the shipped commands declare `sidebar`). */
  allowedModals?: readonly string[]
  /**
   * Accepted shortcut revision, read per native gesture. The desktop bridge
   * replays gestures from an older revision after a rebind; the shipped
   * adapter drops them, and so must this one.
   */
  readRevision?: () => string | undefined
}

/** What an open modal means to the shipped commands. */
const DEFAULT_MODAL_SELECTOR = '[role="dialog"][aria-modal="true"], [role="menu"]'
const DEFAULT_ALLOWED_MODALS: readonly string[] = ['sidebar']
const EDITABLE_SELECTOR = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]'

/** One main-frame gesture as the desktop preload delivers it. */
interface NativeGesture {
  kind?: string
  revision?: string
  code?: string
  secondCode?: string
  repeat?: boolean
  control?: boolean
  alt?: boolean
  shift?: boolean
  meta?: boolean
}

/** The preload bridge the shipped shortcut service also uses. */
interface DesktopKeyboard {
  subscribe(listener: (input: NativeGesture) => void): () => void
}

/** The input region of one event, by the shipped adapter's own classification. */
export const regionOf = (element: Element | null): 'terminal' | 'editable' | 'page' => {
  if (element === null) return 'page'
  if (element.closest('.xterm') !== null) return 'terminal'
  if (element.closest(EDITABLE_SELECTOR) !== null) return 'editable'
  return 'page'
}

/**
 * Install both dispatchers for as long as the sidebar is mounted.
 * @param readCatalog - latest catalog rows (the key can be rebound at runtime).
 * @param actions - the sidebar's handlers.
 * @param options - arbitration overrides from the host primitives.
 * @returns the disposer removing both listeners.
 */
export function installShortcutDispatch(
  readCatalog: () => readonly ShortcutRowLike[] | null | undefined,
  actions: SidebarShortcutActions,
  options: ShortcutDispatchOptions = {},
): () => void {
  const modalSelector = options.modalSelector || DEFAULT_MODAL_SELECTOR
  const allowedModals = options.allowedModals || DEFAULT_ALLOWED_MODALS
  /**
   * True when the topmost layer is not one this sidebar serves. Only asked
   * AFTER a stroke matched a command: an unmatched key belongs to the focused
   * field, and a menu or dialog must not lose it.
   */
  const modalBlocked = (): boolean => {
    const modals = document.querySelectorAll<HTMLElement>(modalSelector)
    const top = modals[modals.length - 1]
    return top !== undefined && !allowedModals.includes(top.dataset.shortcutModal ?? 'other')
  }
  /** The desktop bridge's arbitration: a terminal and a foreign layer take the gesture. */
  const blocked = (): boolean => {
    const active = document.activeElement
    if (regionOf(active instanceof Element ? active : null) === 'terminal') return true
    return modalBlocked()
  }
  const onKey = (event: KeyboardEvent): void => {
    // A held key repeats: the host's registry skips repeats, and without this a
    // long ⌘N press opens one empty Session per repeat event.
    if (event.defaultPrevented || event.isComposing || event.repeat) return
    // Composition input, AltGraph and dead keys are text, not commands.
    if (event.key === 'Dead' || event.getModifierState('AltGraph')) return
    const path = typeof event.composedPath === 'function' ? event.composedPath() : []
    const target = path.find((value): value is Element => value instanceof Element)
      || document.activeElement
    // A terminal keeps its own keys: the shipped commands are not registered
    // there, so the sidebar must not take them either.
    if (regionOf(target instanceof Element ? target : null) === 'terminal') return
    // Match BEFORE arbitrating. An unmatched key is ordinary text (a letter in
    // the menu's search field, Backspace, ⌘V) and must reach the focused input;
    // consuming it here is what made every field inside a layer dead.
    const command = commandOfGesture(readCatalog(), {
      code: event.code,
      metaKey: event.metaKey,
      ctrlKey: event.ctrlKey,
      altKey: event.altKey,
      shiftKey: event.shiftKey,
    })
    if (command === null) return
    const handler = actions[command]
    if (typeof handler !== 'function') return
    // From here on the stroke is ours, exactly like the shipped adapter: it is
    // consumed so the host does not run the same command again (⌘N would open
    // two Sessions). A foreign layer still keeps the command from running and
    // from stacking a second layer on top.
    event.preventDefault()
    event.stopPropagation()
    if (modalBlocked()) return
    handler()
  }
  window.addEventListener('keydown', onKey, true)

  // Desktop: the same gestures arrive through the preload bridge, because the
  // main process suppressed the DOM event. ⌘N stays with the shipped command.
  const keyboard = (window as unknown as { dshDesktop?: { keyboard?: DesktopKeyboard } }).dshDesktop?.keyboard
  let disposeNative: (() => void) | null = null
  if (keyboard !== undefined && typeof keyboard.subscribe === 'function') {
    disposeNative = keyboard.subscribe((input) => {
      if (!input || input.kind !== 'keyboard' || input.repeat === true) return
      if (typeof input.code !== 'string' || input.secondCode !== undefined) return
      if (options.readRevision !== undefined && input.revision !== undefined) {
        const revision = options.readRevision()
        if (revision !== undefined && input.revision !== revision) return
      }
      if (blocked()) return
      const command = commandOfGesture(readCatalog(), {
        code: input.code,
        metaKey: input.meta === true,
        ctrlKey: input.control === true,
        altKey: input.alt === true,
        shiftKey: input.shift === true,
      })
      if (command !== 'search' && command !== 'add') return
      const handler = actions[command]
      if (typeof handler === 'function') handler()
    })
  }
  return () => {
    window.removeEventListener('keydown', onKey, true)
    if (typeof disposeNative === 'function') disposeNative()
  }
}
