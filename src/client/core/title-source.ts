/**
 * Title-source rules (pure): which Session titles may be read as a "/"
 * hierarchy.
 *
 * A Session title has two owners. The Host generates one from the first prompt
 * (`source.kind = 'fallback' | 'provider'`) — that text is prose and its
 * slashes are punctuation, not folders: "修复 a/b 的报错" must stay ONE row.
 * Only an explicit user rename (`source.kind = 'user'`) is a naming decision,
 * so only it splits into levels.
 *
 * The client list snapshot carries just the title string, so the source comes
 * from two places: this plugin's own rename action (remembered in the view
 * store) and the host route that folds the persisted `session/title` record
 * (which covers renames made through the shipped menu, other windows and
 * older installs). An answer is cached WITH the title it described: when the
 * title changes afterwards, the row is asked about again — a rename made
 * outside this plugin must not stay flat until the next reload.
 */

/** One cached answer: the title it described plus the owner the host reported. */
export interface TitleSourceAnswer {
  /** The title text the answer was computed for. */
  title: string
  /** 'user' | 'auto', or 'unknown' when the host found no record for it. */
  kind: string
}

/** The subset of a session row these rules read. */
export interface TitledRowLike {
  id?: string
  title?: string
  displayTitle?: string
}

/** The row's effective title text (the same precedence the rows render). */
export const titleTextOf = (row: TitledRowLike | null | undefined): string => {
  if (!row) return ''
  return String(row.displayTitle || row.title || '')
}

/** Whether the title contains a slash at all — only these rows need a source. */
export const needsTitleSource = (row: TitledRowLike | null | undefined): boolean => titleTextOf(row).includes('/')

/**
 * Ids whose remembered title still matches the visible one: the user renamed
 * the Session through this plugin and nothing has retitled it since. A title
 * that changed afterwards is no longer trusted (a later automatic title must
 * not inherit the old hierarchy).
 */
export const userTitleIdsOf = (
  remembered: Record<string, string | undefined> | null | undefined,
  rows: Iterable<TitledRowLike | null | undefined>,
): Set<string> => {
  const ids = new Set<string>()
  const map = remembered || {}
  for (const row of rows) {
    if (!row || typeof row.id !== 'string' || row.id === '') continue
    const title = titleTextOf(row)
    if (title !== '' && map[row.id] === title) ids.add(row.id)
  }
  return ids
}

/**
 * Ids still lacking an answer for their CURRENT title: never asked, or the
 * title changed since the cached answer. Only slashed titles are worth asking
 * about; an 'unknown' answer counts as answered (it is not re-asked forever).
 */
export const pendingTitleSourceIds = (
  known: ReadonlyMap<string, TitleSourceAnswer> | null | undefined,
  rows: Iterable<TitledRowLike | null | undefined>,
): string[] => {
  const ids: string[] = []
  const seen = new Set<string>()
  for (const row of rows) {
    if (!row || typeof row.id !== 'string' || row.id === '' || seen.has(row.id)) continue
    seen.add(row.id)
    if (!needsTitleSource(row)) continue
    const answer = known ? known.get(row.id) : undefined
    if (answer !== undefined && answer.title === titleTextOf(row)) continue
    ids.push(row.id)
  }
  return ids
}

/**
 * Merge one route answer into the cache. Every requested id is recorded — a
 * missing entry becomes 'unknown' — so the row is not asked about again until
 * its title changes.
 *
 * @returns whether the cache changed.
 */
export const mergeTitleSources = (
  known: Map<string, TitleSourceAnswer>,
  sources: Record<string, unknown> | null | undefined,
  requested: readonly string[],
  titleOf: (id: string) => string,
): boolean => {
  if (!sources || typeof sources !== 'object') return false
  let changed = false
  for (const id of requested) {
    const raw = sources[id]
    const kind = raw === 'user' || raw === 'auto' ? raw : 'unknown'
    const title = titleOf(id)
    const previous = known.get(id)
    if (previous !== undefined && previous.title === title && previous.kind === kind) continue
    known.set(id, { title, kind })
    changed = true
  }
  return changed
}

/** Ids the title memory holds but the authoritative Session list no longer has. */
export const staleTitleIds = (
  stored: Record<string, unknown> | null | undefined,
  rows: Iterable<TitledRowLike | null | undefined>,
): string[] => {
  const live = new Set<string>()
  for (const row of rows) if (row && typeof row.id === 'string') live.add(row.id)
  return Object.keys(stored || {}).filter(id => !live.has(id))
}
