/**
 * Live shortcut catalog rules (pure).
 *
 * DSH registers the window commands `session.search` (⌘K), `workspace.add`
 * (⌘O) and `session.new` (⌘N) in the SHIPPED workspace browser and hands the
 * request to that browser through its own private store. This plugin replaces
 * the browser, so those requests land nowhere: the keys read as dead. The
 * shell's catalog still describes the live binding (and any user override made
 * in Settings → Shortcuts), so the plugin matches the same physical keys and
 * dispatches them itself, and prints the accepted keycaps in the button
 * tooltips.
 *
 * Everything here is a pure function of the catalog rows plus a key gesture, so
 * both the dispatcher and the tooltip labels are unit-tested without a DOM.
 */

/** Command ids the sidebar buttons stand for (registered by the shipped browser). */
export const SHORTCUT_IDS = {
  search: 'session.search',
  add: 'workspace.add',
  newSession: 'session.new',
} as const

/** A normalized binding as the catalog publishes it. */
export interface ShortcutBindingLike {
  code?: string
  secondCode?: string
  modifiers?: readonly string[]
}

/** The catalog row fields this plugin reads. */
export interface ShortcutRowLike {
  id?: string
  keys?: readonly string[]
  binding?: ShortcutBindingLike | null
  issue?: string | null
  conflicts?: readonly string[]
}

/** The key fields of a DOM KeyboardEvent this plugin matches against. */
export interface KeyGestureLike {
  code?: string
  metaKey?: boolean
  ctrlKey?: boolean
  altKey?: boolean
  shiftKey?: boolean
}

const isEnabled = (row: ShortcutRowLike | undefined): row is ShortcutRowLike =>
  row !== undefined && row.binding != null && !row.issue && (row.conflicts === undefined || row.conflicts.length === 0)

/** The binding a command currently accepts, or null when it is unbound/disabled. */
export const shortcutBindingOf = (rows: readonly ShortcutRowLike[] | null | undefined, id: string): ShortcutBindingLike | null => {
  const row = (rows || []).find(candidate => candidate.id === id)
  return isEnabled(row) ? row.binding as ShortcutBindingLike : null
}

/**
 * The keycaps to print in a tooltip ("⌘K"), or '' when the command is missing,
 * disabled or unbound — a hint must never advertise a key that does nothing.
 */
export const shortcutHintOf = (rows: readonly ShortcutRowLike[] | null | undefined, id: string): string => {
  const row = (rows || []).find(candidate => candidate.id === id)
  if (!isEnabled(row) || row.keys === undefined) return ''
  return row.keys.filter(part => typeof part === 'string' && part !== '').join('')
}

/**
 * Exact physical match of one keydown against a normalized binding: the same
 * modifiers (all four are significant) and the same key. Two-key chords are
 * not dispatched — the registration that owns them does not survive a region
 * replacement, and a chord needs its own state machine.
 */
export const gestureMatches = (binding: ShortcutBindingLike | null | undefined, gesture: KeyGestureLike | null | undefined): boolean => {
  if (!binding || !gesture) return false
  if (typeof binding.code !== 'string' || binding.code === '') return false
  if (binding.secondCode !== undefined && binding.secondCode !== '') return false
  if (gesture.code !== binding.code) return false
  const modifiers = binding.modifiers || []
  const wants = (name: string): boolean => modifiers.includes(name)
  return wants('meta') === (gesture.metaKey === true)
    && wants('control') === (gesture.ctrlKey === true)
    && wants('alt') === (gesture.altKey === true)
    && wants('shift') === (gesture.shiftKey === true)
}

/** The command a gesture dispatches, or null when no sidebar command matches. */
export const commandOfGesture = (
  rows: readonly ShortcutRowLike[] | null | undefined,
  gesture: KeyGestureLike | null | undefined,
): keyof typeof SHORTCUT_IDS | null => {
  if (!rows) return null
  for (const key of ['search', 'add', 'newSession'] as const) {
    if (gestureMatches(shortcutBindingOf(rows, SHORTCUT_IDS[key]), gesture)) return key
  }
  return null
}
