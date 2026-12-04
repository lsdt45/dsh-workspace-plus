/**
 * Pure appearance helpers: the colour palette and the stable auto-colour a
 * newly created workspace or folder receives.
 *
 * No React and no platform handles (tests/architecture.test.ts enforces it):
 * the dialogs and the create flows both read from here.
 */

/** Swatch palette; the empty string means "no colour". */
export const SWATCHES = ['', '#5b8def', '#3fb950', '#d29922', '#f85149', '#a371f7', '#39c5cf', '#ec6cb9', '#ff9f45', '#6e7681']

/**
 * Stable colour for a newly created workspace / folder.
 *
 * The same key always gets the same swatch, so a reload never repaints the
 * tree, and different keys spread across the palette instead of all sharing
 * one colour. The empty swatch is skipped: "no colour" is not a new-item
 * decoration. Callers write the result through the normal styling entry, which
 * the appearance dialog can then override or clear.
 */
export const autoColorFor = (key: string): string => {
  const palette = SWATCHES.filter(swatch => swatch !== '')
  let hash = 0
  for (let index = 0; index < key.length; index += 1) hash = (hash * 31 + key.charCodeAt(index)) >>> 0
  return palette[hash % palette.length]
}
