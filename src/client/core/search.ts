/**
 * Pure projections behind the search overlay: candidate rows, local
 * title/workspace matches, and the merge with the Host's full-text content page.
 *
 * No React and no platform handles (tests/architecture.test.ts enforces it): the
 * overlay component feeds snapshots in and renders what these functions return.
 */

import type { SessionListLike } from './view.ts'

/** One content hit as the Host search page returns it. */
export interface SearchContentItem {
  /** Session the matching event belongs to. */
  sessionId: string
  /** Plain-text excerpt around the strongest match, when the backend supplies it. */
  snippet?: string
  /** Event sequence of the matching message, when the backend reports one. */
  seq?: number
  /** Event timestamp of the matching message. */
  time?: number
  /** Which side of the conversation matched. */
  role?: 'user' | 'assistant'
}

/** One row the overlay renders. */
export interface SearchResultRow {
  id: string
  title: string
  workspace: string
  updatedAt: number
  /** Host content excerpt; only rows that matched history text carry one. */
  snippet?: string
}

/** One session eligible for search (already filtered by blank/origin/archive rules). */
export interface SearchCandidate {
  id: string
  title: string
  workspace: string
  updatedAt: number
  /** True when the session is currently archived (must not open directly). */
  archived?: boolean
  /** Full hierarchical workspace title (e.g. `web/前端`) when `workspace` is leaf-only. */
  workspaceFull?: string
  /** Last path segment of `summary.cwd` when the session is unassigned to a workspace. */
  cwdLeaf?: string
  /** Raw `summary.title` when distinct from `displayTitle`. */
  rawTitle?: string
  /** True when this session is the one currently open in the main view (#40). */
  isCurrent?: boolean
  /** Primary live status of the session (#40). */
  status?: 'warning' | 'ongoing' | 'failed' | 'done'
}

/** Maximum UTF-16 code units accepted for a search query (matches official DSH). */
export const SEARCH_QUERY_MAX_UNITS = 500

/** Strip NUL characters and clamp to `maxUnits` UTF-16 code units without splitting a surrogate pair. */
export function sanitizeQuery(text: unknown, maxUnits: number = SEARCH_QUERY_MAX_UNITS): string {
  const cleaned = String(text ?? '').replace(/\0/g, '')
  if (cleaned.length <= maxUnits) return cleaned
  const cut = cleaned.charCodeAt(maxUnits - 1)
  const end = cut >= 0xd800 && cut <= 0xdbff ? maxUnits - 1 : maxUnits
  return cleaned.slice(0, end)
}

/** Sanitized, whitespace-trimmed query; every matcher below treats '' as "no query". */
export const normalizeQuery = (text: unknown): string => sanitizeQuery(text).trim()

/** Extract the final path segment of a working directory, ignoring trailing slashes. */
function basenameOfCwd(cwd: unknown): string {
  if (typeof cwd !== 'string') return ''
  const trimmed = cwd.trim().replace(/[\\/]+$/, '')
  if (trimmed === '') return ''
  const slash = Math.max(trimmed.lastIndexOf('/'), trimmed.lastIndexOf('\\'))
  return slash >= 0 ? trimmed.slice(slash + 1) : trimmed
}

/** Build candidates from the session snapshot, in the caller's visibility order. */
export function searchCandidates(list: SessionListLike | null | undefined, workspaceLabelOf: (id: string) => string): SearchCandidate[] {
  const ids: string[] = Array.isArray(list && list.ids) ? (list!.ids as string[]) : Object.keys((list && list.byId) || {})
  const byId: Record<string, any> = (list && list.byId) || {}
  const out: SearchCandidate[] = []
  for (const id of ids) {
    const summary = byId[id]
    if (!summary || summary.blank === true) continue
    if (summary.origin === 'subagent' || summary.origin === 'side') continue
    const sid = String(id)
    const workspace = workspaceLabelOf(sid)
    const title = String(summary.displayTitle || summary.title || '') || sid
    const candidate: SearchCandidate = {
      id: sid,
      title,
      workspace,
      updatedAt: Number(summary.updatedAt) || 0,
    }
    if (typeof summary.title === 'string' && summary.title !== '' && summary.title !== title) {
      candidate.rawTitle = summary.title
    }
    if (workspace === '') {
      const leaf = basenameOfCwd(summary.cwd)
      if (leaf !== '') candidate.cwdLeaf = leaf
    }
    out.push(candidate)
  }
  return out
}

/* --------------- multilingual text folding & ranked local search --------------- */

const PRINTABLE_ASCII = /^[\x20-\x7e]*$/
const DIACRITIC = /[\u0300-\u036f]/gu
const STROKED: Readonly<Record<string, string>> = {
  'ø': 'o', 'Ø': 'O', 'ł': 'l', 'Ł': 'L', 'đ': 'd', 'Đ': 'D', 'ð': 'd', 'Ð': 'D', 'ı': 'i', 'ħ': 'h', 'Ħ': 'H', 'ŧ': 't', 'Ŧ': 'T',
}
const STROKED_CHAR = /[øØłŁđĐðÐıħĦŧŦ]/gu
const WORD_CHAR = /[\p{L}\p{N}]/u
const UPPER = /\p{Lu}/u
const LOWER = /\p{Ll}/u
const UNSPACED = /[\p{scx=Han}\p{scx=Hira}\p{scx=Kana}\p{scx=Hang}]/u

const TIER_FUZZY_PREFIX = 4
const TIER_FUZZY_SUBSTRING = 3
const TIER_FUZZY_SUBSEQUENCE = 2
const TIER_SUBSTRING_ID = 1

/** Width- and diacritic-insensitive form preserving case for camelCase word starts. */
export function stripDiacritics(value: string): string {
  if (PRINTABLE_ASCII.test(value)) return value
  return value.normalize('NFKD').replace(DIACRITIC, '').normalize('NFKC').replace(STROKED_CHAR, ch => STROKED[ch] || ch)
}

/** Case-, width-, and diacritic-insensitive form used for matching. */
export function foldText(value: string): string {
  return stripDiacritics(value).toLowerCase()
}

function codePointAtOffset(text: string, index: number): string {
  const cp = text.codePointAt(index)
  return cp === undefined ? '' : String.fromCodePoint(cp)
}

function codePointBeforeOffset(text: string, index: number): string {
  const low = text.charCodeAt(index - 1)
  const start = low >= 0xdc00 && low <= 0xdfff && index >= 2 ? index - 2 : index - 1
  return codePointAtOffset(text, start)
}

/** True when UTF-16 offset `index` begins a word (after separator, camelCase hump, or CJK). */
function isWordStart(text: string, index: number): boolean {
  if (index === 0) return true
  const char = codePointAtOffset(text, index)
  const prev = codePointBeforeOffset(text, index)
  return !WORD_CHAR.test(prev) || UNSPACED.test(char) || (UPPER.test(char) && LOWER.test(prev))
}

/**
 * Word-start subsequence matcher over `stripped` / `folded`.
 * The match must begin at a word start whose folded character matches the first
 * character of `termFolded`; remaining characters match in order, preferring
 * word starts and contiguous runs. Returns a score in (0, 0.99] or undefined.
 */
function wordStartFuzzyScore(termFolded: string, stripped: string, folded: string): number | undefined {
  if (termFolded.length === 0 || termFolded.length > folded.length) return undefined
  // Quick in-order precheck.
  let scan = 0
  for (const ch of termFolded) {
    scan = folded.indexOf(ch, scan)
    if (scan < 0) return undefined
    scan += ch.length
  }
  const termChars = Array.from(termFolded)
  const starts: number[] = []
  let offset = 0
  for (const ch of stripped) {
    if (isWordStart(stripped, offset)) starts.push(offset)
    offset += ch.length
  }
  let best: number | undefined
  const firstChar = termChars[0]
  for (const start of starts) {
    if (codePointAtOffset(folded, start) !== firstChar) continue
    // Greedy alignment from this word start, preferring word-start hits for subsequent chars.
    let pos = start + firstChar.length
    let prevPos = start
    let consecutive = 0
    let wordHits = 1
    let matched = true
    for (let i = 1; i < termChars.length; i += 1) {
      const target = termChars[i]
      // Prefer a contiguous next char, then a word-start match, else earliest occurrence.
      let nextPos = -1
      if (pos < folded.length && codePointAtOffset(folded, pos) === target) {
        nextPos = pos
      } else {
        for (const ws of starts) {
          if (ws < pos) continue
          if (codePointAtOffset(folded, ws) === target) { nextPos = ws; break }
        }
        if (nextPos < 0) nextPos = folded.indexOf(target, pos)
      }
      if (nextPos < 0) { matched = false; break }
      if (nextPos === prevPos + codePointAtOffset(folded, prevPos).length) consecutive += 1
      if (isWordStart(stripped, nextPos)) wordHits += 1
      prevPos = nextPos
      pos = nextPos + target.length
    }
    if (!matched) continue
    const span = Math.max(1, pos - start)
    const compactness = termFolded.length / span
    const bonus = (wordHits / termChars.length) * 0.45 + (consecutive / Math.max(1, termChars.length - 1)) * 0.3 + compactness * 0.24
    const score = Math.min(0.99, Math.max(0.01, bonus))
    if (best === undefined || score > best) best = score
  }
  return best
}

/** Score one folded query term against one candidate's fuzzy & substring keys. */
function scoreCandidateTerm(termFolded: string, fuzzyKeys: readonly string[], substringKeys: readonly string[]): number | undefined {
  let best: number | undefined
  const take = (score: number): void => { if (best === undefined || score > best) best = score }
  for (const raw of fuzzyKeys) {
    if (!raw) continue
    const stripped = stripDiacritics(raw)
    const folded = stripped.toLowerCase()
    const at = folded.indexOf(termFolded)
    if (at === 0) take(TIER_FUZZY_PREFIX)
    else if (at > 0) take(TIER_FUZZY_SUBSTRING)
    else {
      const fuzzy = wordStartFuzzyScore(termFolded, stripped, folded)
      if (fuzzy !== undefined) take(TIER_FUZZY_SUBSEQUENCE + fuzzy)
    }
  }
  for (const raw of substringKeys) {
    if (!raw) continue
    if (foldText(raw).includes(termFolded)) take(TIER_SUBSTRING_ID)
  }
  return best
}

/**
 * Ranked local search matching official DSH semantics:
 * - width/diacritic/case folding (#19)
 * - multi-term cross-field AND (#18)
 * - word-start fuzzy subsequence on title & workspace (#17)
 * - contiguous substring on session ID (#15)
 * - full workspace name + unassigned cwd leaf fallback (#14)
 * - relevance tiering (prefix > substring > fuzzy > ID), newest first on ties (#20)
 */
export function localSearch(candidates: ReadonlyArray<SearchCandidate>, query: string): SearchCandidate[] {
  const normalized = normalizeQuery(query)
  if (normalized === '') return []
  const terms = normalized.split(/\s+/u).map(foldText).filter(term => term !== '')
  if (terms.length === 0) return []
  const ranked: Array<{ candidate: SearchCandidate; score: number }> = []
  for (const candidate of candidates) {
    const fuzzyKeys: string[] = [candidate.title]
    if (candidate.rawTitle) fuzzyKeys.push(candidate.rawTitle)
    if (candidate.workspaceFull) fuzzyKeys.push(candidate.workspaceFull)
    if (candidate.workspace) fuzzyKeys.push(candidate.workspace)
    if (candidate.cwdLeaf) fuzzyKeys.push(candidate.cwdLeaf)
    const substringKeys: string[] = [candidate.id]
    let total = 0
    let ok = true
    for (const term of terms) {
      const score = scoreCandidateTerm(term, fuzzyKeys, substringKeys)
      if (score === undefined) { ok = false; break }
      total += score
    }
    if (ok) ranked.push({ candidate, score: total })
  }
  ranked.sort((a, b) => b.score - a.score || b.candidate.updatedAt - a.candidate.updatedAt)
  return ranked.map(entry => entry.candidate)
}

/** Newest-first candidates, for the overlay's initial (empty-query) list. */
export function recentSearchRows(candidates: ReadonlyArray<SearchCandidate>, limit: number): SearchCandidate[] {
  const max = Math.max(0, Math.trunc(limit))
  return candidates.slice().sort((a, b) => b.updatedAt - a.updatedAt).slice(0, max)
}

/**
 * Merge local matches (leading, newest first) with the Host's ranked content
 * page (backend order, deduplicated by session). A session present in both keeps
 * its local position and receives the content snippet in place.
 */
export function mergeSearchResults(
  local: ReadonlyArray<SearchCandidate>,
  content: ReadonlyArray<SearchContentItem> | null | undefined,
  byId: (id: string) => SearchCandidate | undefined,
  limit: number,
): { items: SearchResultRow[]; hasMore: boolean } {
  const max = Math.max(0, Math.trunc(limit))
  const items: SearchResultRow[] = []
  const indexOf = new Map<string, number>()
  const include = (row: SearchCandidate, snippet?: string): void => {
    const existing = indexOf.get(row.id)
    if (existing !== undefined) {
      if (snippet && items[existing].snippet === undefined) items[existing].snippet = snippet
      return
    }
    indexOf.set(row.id, items.length)
    items.push(snippet === undefined ? { ...row } : { ...row, snippet })
  }
  for (const row of local) include(row)
  for (const hit of content || []) {
    if (!hit || typeof hit.sessionId !== 'string') continue
    const row = byId(hit.sessionId)
    if (row) include(row, typeof hit.snippet === 'string' && hit.snippet !== '' ? hit.snippet : undefined)
  }
  const hasMore = items.length > max
  return { items: items.slice(0, max), hasMore }
}


/* ------------------- per-message hits: grouping for the panel --------------- */

/** FTS5 snippet delimiters: \u0001 opens a marked run, \u0002 closes it. */
const MARK_OPEN = '\u0001'
const MARK_CLOSE = '\u0002'

/** One run of snippet text, marked when it matched the query. */
export interface SearchSnippetPart {
  text: string
  mark?: boolean
}

/** Split a marked FTS5 snippet into plain / highlighted runs. */
export function snippetParts(snippet: string): SearchSnippetPart[] {
  const parts: SearchSnippetPart[] = []
  let rest = String(snippet ?? '')
  while (rest !== '') {
    const open = rest.indexOf(MARK_OPEN)
    if (open < 0) { if (rest !== '') parts.push({ text: rest }); break }
    if (open > 0) parts.push({ text: rest.slice(0, open) })
    const close = rest.indexOf(MARK_CLOSE, open + 1)
    const text = close < 0 ? rest.slice(open + 1) : rest.slice(open + 1, close)
    if (text !== '') parts.push({ text, mark: true })
    rest = close < 0 ? '' : rest.slice(close + 1)
  }
  return parts
}

/** One message-level hit, ready to render. */
export interface SearchHit {
  /** Stable row identity: the same message can only match once per page. */
  id: string
  sessionId: string
  seq: number
  time: number
  role: 'user' | 'assistant' | 'unknown'
  snippet: string
  parts: SearchSnippetPart[]
}

/** One session with its matching messages (the "content" layer of the panel). */
export interface SearchSessionGroup {
  session: SearchCandidate
  hits: SearchHit[]
}

/**
 * Group message hits under their session, in the backend's ranking order.
 *
 * The backend already caps passages per session; this function adds the two
 * rules the panel needs: unknown / archived-out sessions are dropped (their
 * title is not on screen, so a hit would open a row the tree does not show),
 * and at most `limit` sessions are returned so the group headers stay usable.
 * Hits inside one session are ordered by seq, which is reading order.
 */
export function groupContentHits(
  content: ReadonlyArray<SearchContentItem> | null | undefined,
  byId: (id: string) => SearchCandidate | undefined,
  limit: number,
): { groups: SearchSessionGroup[]; hasMore: boolean } {
  const max = Math.max(0, Math.trunc(limit))
  const groups: SearchSessionGroup[] = []
  const indexOf = new Map<string, number>()
  const seenHits = new Set<string>()
  let hasMore = false
  for (const item of content || []) {
    if (!item || typeof item.sessionId !== 'string') continue
    const session = byId(item.sessionId)
    if (!session) continue
    let index = indexOf.get(item.sessionId)
    if (index === undefined) {
      if (groups.length >= max) { hasMore = true; continue }
      index = groups.length
      indexOf.set(item.sessionId, index)
      groups.push({ session, hits: [] })
    }
    const group = groups[index]
    const seq = Number(item.seq) || 0
    const id = item.sessionId + ':' + String(seq) + ':' + String(item.role || '')
    if (seenHits.has(id)) continue
    seenHits.add(id)
    const snippet = typeof item.snippet === 'string' ? item.snippet : ''
    const role: 'user' | 'assistant' | 'unknown' = item.role === 'user'
      ? 'user'
      : item.role === 'assistant'
        ? 'assistant'
        : 'unknown'
    group.hits.push({
      id,
      sessionId: item.sessionId,
      seq,
      time: Number(item.time) || 0,
      role,
      snippet,
      parts: snippetParts(snippet),
    })
  }
  for (const group of groups) group.hits.sort((a, b) => a.seq - b.seq || a.time - b.time)
  return { groups, hasMore }
}

/** One searchable command offered by the settings/actions section. */
export interface SearchCommand {
  id: string
  label: string
  /** Optional right-aligned hint (current value, shortcut, …). */
  hint?: string
  /** Optional shortcut keycaps shown on the right. */
  keys?: readonly string[]
  /** Extra match text (keywords the label does not contain). */
  keywords?: string
  run: () => void
}

/** Non-session entity categories shown in the command palette tabs. */
export type SearchEntityCategory = 'project' | 'plugin' | 'skill' | 'shortcut'

/** Active filter tab of the search command palette. */
export type SearchTab = 'all' | 'session' | SearchEntityCategory | 'command'

/** One project / plugin / skill / shortcut row in the command palette. */
export interface SearchPaletteItem {
  id: string
  category: SearchEntityCategory
  title: string
  detail?: string
  keywords?: string
  keys?: readonly string[]
  run: () => void
}

/** Filter and rank palette items using the same multilingual folding & word-start fuzzy matcher. */
export function matchPaletteItems(
  items: ReadonlyArray<SearchPaletteItem> | null | undefined,
  query: string,
  limit: number,
): SearchPaletteItem[] {
  const source = items || []
  const max = Math.max(0, Math.trunc(limit))
  if (max === 0 || source.length === 0) return []
  const normalized = normalizeQuery(query)
  if (normalized === '') return source.slice(0, max)
  const terms = normalized.split(/\s+/u).map(foldText).filter(term => term !== '')
  if (terms.length === 0) return source.slice(0, max)
  const ranked: Array<{ item: SearchPaletteItem; score: number; index: number }> = []
  for (let index = 0; index < source.length; index += 1) {
    const item = source[index]
    const fuzzyKeys = [item.title]
    const substringKeys: string[] = []
    if (item.detail) substringKeys.push(item.detail)
    if (item.keywords) substringKeys.push(item.keywords)
    let total = 0
    let ok = true
    for (const term of terms) {
      const score = scoreCandidateTerm(term, fuzzyKeys, substringKeys)
      if (score === undefined) { ok = false; break }
      total += score
    }
    if (ok) ranked.push({ item, score: total, index })
  }
  ranked.sort((a, b) => b.score - a.score || a.index - b.index)
  return ranked.slice(0, max).map(entry => entry.item)
}

/** Commands whose label or keywords contain the query ('' matches none). */
export function matchCommands(
  commands: ReadonlyArray<SearchCommand> | null | undefined,
  query: string,
  limit: number,
): SearchCommand[] {
  const needle = normalizeQuery(query).toLowerCase()
  if (needle === '') return []
  const max = Math.max(0, Math.trunc(limit))
  const out: SearchCommand[] = []
  for (const command of commands || []) {
    const haystack = (command.label + ' ' + (command.keywords || '')).toLowerCase()
    if (!haystack.includes(needle)) continue
    out.push(command)
    if (out.length >= max) break
  }
  return out
}


/* ---------------------- content-search gates and helpers ------------------- */

/** Minimum code points a query needs before the Host content index is asked. */
export const CONTENT_QUERY_MIN_CODE_POINTS = 2

/**
 * True when a query is long enough for a content search. Single Latin/ASCII
 * letters match too broadly on every keystroke, while a single CJK character
 * (e.g. "猫") is a complete word and should hit the content index (#22).
 */
export function isContentQueryReady(query: string): boolean {
  const normalized = normalizeQuery(query)
  if (normalized === '') return false
  const chars = Array.from(normalized)
  if (chars.length >= CONTENT_QUERY_MIN_CODE_POINTS) return true
  return chars.length === 1 && UNSPACED.test(chars[0])
}

/** One cached Host content page. */
export interface SearchPage {
  items: SearchContentItem[]
  hasMore: boolean
}

/** Small LRU + TTL cache for Host content pages (backspace/repeat are free). */
export interface SearchPageCache {
  get(query: string): SearchPage | undefined
  set(query: string, page: SearchPage): void
  clear(): void
  readonly size: number
}

/** Cache knobs; the clock is injected so tests can advance it. */
export interface SearchPageCacheOptions {
  max?: number
  ttlMs?: number
  now?: () => number
}

/** Build an LRU cache; a non-positive TTL disables caching entirely. */
export function createSearchPageCache(options: SearchPageCacheOptions = {}): SearchPageCache {
  const max = Math.max(1, Math.trunc(options.max ?? 32))
  const ttlMs = Math.trunc(options.ttlMs ?? 60_000)
  const now = options.now ?? Date.now
  const entries = new Map<string, { page: SearchPage; at: number }>()
  const keyOf = (query: string): string => normalizeQuery(query)
  return {
    get(query: string): SearchPage | undefined {
      if (ttlMs <= 0) return undefined
      const key = keyOf(query)
      if (key === '') return undefined
      const entry = entries.get(key)
      if (!entry) return undefined
      if (now() - entry.at > ttlMs) {
        entries.delete(key)
        return undefined
      }
      // Touch: Map insertion order is the LRU order.
      entries.delete(key)
      entries.set(key, entry)
      return entry.page
    },
    set(query: string, page: SearchPage): void {
      if (ttlMs <= 0) return
      const key = keyOf(query)
      if (key === '') return
      entries.delete(key)
      entries.set(key, { page, at: now() })
      while (entries.size > max) {
        const oldest = entries.keys().next()
        if (oldest.done === true) break
        entries.delete(oldest.value)
      }
    },
    clear(): void {
      entries.clear()
    },
    get size(): number {
      return entries.size
    },
  }
}

/** Markers the Host uses when the session index is switched off / not mounted. */
const CONTENT_UNAVAILABLE = /SESSION_QUERY_SEARCH_DISABLED|session search is disabled|session search is unavailable/i

/**
 * True when a Host search rejection means "no content index in this
 * deployment" (as opposed to a transient failure). The panel then stops asking
 * for the rest of the open instead of failing once per keystroke.
 */
export function isContentSearchUnavailable(reason: unknown): boolean {
  if (reason === null || reason === undefined) return false
  const code = (reason as { code?: unknown }).code
  if (typeof code === 'string' && CONTENT_UNAVAILABLE.test(code)) return true
  const message = reason instanceof Error
    ? reason.message
    : typeof reason === 'string'
      ? reason
      : typeof (reason as { message?: unknown }).message === 'string'
        ? String((reason as { message?: string }).message)
        : ''
  return CONTENT_UNAVAILABLE.test(message)
}

/** The Host failure envelope the browser service returns for a rejected search. */
interface SearchFailureEnvelope {
  error?: string | { code?: string; message?: string }
  message?: string
  [key: string]: unknown
}

/**
 * Turn the Host failure envelope into an Error that keeps the stable code, so
 * the overlay can tell "index disabled" from a transient error.
 */
export function searchFailure(result: unknown): Error {
  const envelope = (result || {}) as SearchFailureEnvelope
  const error = envelope.error
  const message = (typeof error === 'object' && error !== null && typeof error.message === 'string' && error.message !== '' ? error.message : undefined)
    || (typeof error === 'string' && error !== '' ? error : undefined)
    || (typeof envelope.message === 'string' && envelope.message !== '' ? envelope.message : undefined)
    || 'session search failed'
  const failure = new Error(message) as Error & { code?: string }
  if (typeof error === 'object' && error !== null && typeof error.code === 'string' && error.code !== '') failure.code = error.code
  return failure
}
