/**
 * Host-side session content index for the floating search panel.
 *
 * DSH's own session-query provider reconciles through the persistence
 * migration pipeline: one stored log that cannot be migrated (older v0
 * artifacts carrying newer event types, a log whose writer crashed mid-turn)
 * aborts the whole index build, so every content search fails. Real profiles
 * accumulate such logs. This module owns a small derived index instead:
 *
 *  - reads the stored logs directly (decompress + JSON lines, no format
 *    validation, no migration), so a newer event inside an old artifact is
 *    harmless;
 *  - skips an unreadable file per session instead of failing the build;
 *  - indexes user/assistant message text into SQLite FTS5 with one token per
 *    CJK ideograph, which makes Chinese substring queries match (the upstream
 *    `unicode61` tokenizer sees a whole CJK run as one token);
 *  - is incremental: unchanged files (path + mtime + size) are skipped, so a
 *    refresh after new messages only re-reads the sessions that changed.
 *
 * The build runs in the background behind a route; queries return immediately
 * with a building status and the browser polls until the index is ready.
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { basename, dirname, join } from 'node:path'
import * as zlib from 'node:zlib'

/** Chars kept per FTS chunk (long messages are split with overlap instead of truncated). */
const MAX_DOCUMENT_CHARS = 20_000
/** Overlap between adjacent chunks of a long message so boundary phrases stay searchable. */
const CHUNK_OVERLAP_CHARS = 128
/** How often a ready index re-scans file metadata for changes. */
const REFRESH_INTERVAL_MS = 5_000
/** Sessions indexed between event-loop yields so the host stays responsive. */
const YIELD_EVERY = 4
/** Rows read per FTS page while filling one result set (see search()). */
const SEARCH_SCAN_BATCH = 400
/** Upper bound on rows scanned per query, so one huge session cannot stall it. */
const SEARCH_SCAN_MAX = 4000

const CJK = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/

/** File names a stored log can use, newest format first. */
const LOG_NAME_PREFERENCE = [
  'session.v4.jsonl.zstd',
  'session.v4.jsonl',
  'session.v3.jsonl.zstd',
  'session.v3.jsonl',
  'session.v2.jsonl.zstd',
  'session.v2.jsonl',
  'session.v1.jsonl.zstd',
  'session.v1.jsonl',
  'session.jsonl.zstd',
  'session.jsonl',
]



/* ---------------------------- zstd container ------------------------------ */

/** Zstandard frame magic (little endian 0xFD2FB528). */
const ZSTD_MAGIC = 0xfd2fb528
/** Skippable-frame magic range (0x184D2A50..0x184D2A5F). */
const ZSTD_SKIPPABLE_MIN = 0x184d2a50
const ZSTD_SKIPPABLE_MAX = 0x184d2a5f

/**
 * Byte ranges of the complete frames in a concatenated Zstandard container.
 *
 * The JSONL persistence appends one frame per write batch, so a stored log is a
 * sequence of frames, not one stream. Node's zstdDecompressSync decodes only
 * the first frame of such a buffer, which would silently index nothing but the
 * session header; walking the frame headers lets every batch be decoded. A torn
 * final frame (a writer still appending) ends the list instead of throwing.
 */
export function zstdFrameRanges(buffer: Buffer): Array<{ start: number; end: number }> {
  const ranges: Array<{ start: number; end: number }> = []
  let offset = 0
  while (offset + 4 <= buffer.length) {
    const magic = buffer.readUInt32LE(offset)
    if (magic >= ZSTD_SKIPPABLE_MIN && magic <= ZSTD_SKIPPABLE_MAX) {
      if (offset + 8 > buffer.length) break
      const end = offset + 8 + buffer.readUInt32LE(offset + 4)
      if (end > buffer.length) break
      offset = end
      continue
    }
    if (magic !== ZSTD_MAGIC) break
    const end = zstdFrameEnd(buffer, offset)
    if (end === null) break
    ranges.push({ start: offset, end })
    offset = end
  }
  return ranges
}

/** End offset of one complete frame, or null when the buffer is torn. */
function zstdFrameEnd(buffer: Buffer, start: number): number | null {
  let cursor = start + 4
  if (cursor >= buffer.length) return null
  const descriptor = buffer[cursor]
  cursor += 1
  const contentSizeFlag = descriptor >> 6
  const singleSegment = (descriptor >> 5) & 1
  const checksum = (descriptor >> 2) & 1
  const dictionaryFlag = descriptor & 3
  if (singleSegment === 0) cursor += 1
  cursor += [0, 1, 2, 4][dictionaryFlag]
  cursor += contentSizeFlag === 0 ? (singleSegment === 1 ? 1 : 0) : [0, 2, 4, 8][contentSizeFlag]
  for (;;) {
    if (cursor + 3 > buffer.length) return null
    const header = buffer[cursor] | (buffer[cursor + 1] << 8) | (buffer[cursor + 2] << 16)
    cursor += 3
    const last = (header & 1) === 1
    const blockType = (header >> 1) & 3
    const blockSize = header >>> 3
    if (blockType === 3) return null
    cursor += blockType === 1 ? 1 : blockSize
    if (cursor > buffer.length) return null
    if (last) break
  }
  if (checksum === 1) cursor += 4
  return cursor <= buffer.length ? cursor : null
}

/** Decode a (possibly multi-frame) Zstandard container into text. */
export function decodeZstdContainer(buffer: Buffer): string {
  const ranges = zstdFrameRanges(buffer)
  const decompress = (zlib as any).zstdDecompressSync
  if (typeof decompress !== 'function') throw new Error('zstd decompression is unavailable in this Node runtime')
  if (ranges.length === 0) throw new Error('not a Zstandard container')
  const chunks: string[] = []
  for (const range of ranges) chunks.push(String(decompress(buffer.subarray(range.start, range.end))))
  return chunks.join('')
}

export type SessionSearchIndexState = 'idle' | 'building' | 'ready' | 'failed'

/** Observable progress of one build. */
export interface SessionSearchIndexProgress {
  state: SessionSearchIndexState
  done: number
  total: number
  /** Sessions the reader could not decode; their content is simply absent. */
  skipped: number
  builtAt: number | null
  error?: string
}

/** One content hit: one indexed message, with enough identity to group and jump to it. */
export interface SessionSearchIndexHit {
  sessionId: string
  /** Event sequence of the message inside its session log. */
  seq: number
  /** Event timestamp (0 when the log did not carry one). */
  time: number
  role: 'user' | 'assistant'
  /** Display snippet; matches are wrapped in \u0001 / \u0002. */
  snippet: string
}

/** Query result vocabulary the route forwards to the browser. */
export type SessionSearchIndexResult =
  | { state: 'ready'; items: SessionSearchIndexHit[]; hasMore: boolean }
  | { state: 'building'; progress: SessionSearchIndexProgress }
  | { state: 'failed'; message: string }

/** Options for {@link createSessionSearchIndex}. */
export interface SessionSearchIndexOptions {
  /** Directory that holds one subdirectory per workspace and one per session. */
  sessionsRoot: string
  /** SQLite file for the derived index (created on first use). */
  dbPath: string
  /** Optional warning sink; one bad session is a warning, not a build failure. */
  logger?: { warn: (message: string, ...args: unknown[]) => void }
  /** Injected clock for tests. */
  now?: () => number
}

/** The host-side index handle. */
export interface SessionSearchIndex {
  status(): SessionSearchIndexProgress
  /** Start (or join) a build; safe to call on every request. */
  kick(): void
  /** Run one build to completion (tests and the route's background job). */
  build(): Promise<void>
  search(query: string, limit: number, allowedSessionIds?: ReadonlySet<string>): SessionSearchIndexResult
  close(): void
}

/** One stored log discovered on disk. */
interface StoredLog {
  sessionId: string
  path: string
  mtimeMs: number
  size: number
}

/** One message document extracted from a log. */
interface ExtractedDocument {
  seq: number
  time: number
  role: 'user' | 'assistant'
  text: string
}

/** A session read back from disk. */
interface ExtractedSession {
  sessionId: string
  documents: ExtractedDocument[]
}

/* ------------------------------ text helpers ------------------------------ */

/** Space each CJK code point so FTS5 gives it its own token (substring search). */
export function spaceCjk(text: string): string {
  let out = ''
  for (const ch of text) out += CJK.test(ch) ? ' ' + ch + ' ' : ch
  return out.replace(/\s+/g, ' ').trim()
}

/** Turn a user query into one FTS5 phrase over the CJK-spaced document text. */
export function queryExpression(query: string): string {
  const spaced = spaceCjk(query)
  if (spaced === '') return ''
  return '"' + spaced.replaceAll('"', '""') + '"'
}

/** A character that reads as CJK text when deciding which artificial spaces to drop. */
const CJK_SNIPPET_CHAR = /[\u0001\u0002\u2018\u2019\u201c\u201d\u2014\u2026\u3000-\u303f\uff00-\uffef\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3040-\u30ff\uac00-\ud7af"'\[\](){},;:!?]/

/**
 * Collapse the artificial spaces between CJK text in an FTS5 snippet.
 *
 * spaceCjk() surrounds every ideograph with spaces, so a snippet reads
 * "我 试 了 下 ， 会 话". Remove a space only when both neighbours read as CJK
 * text (ideographs plus the punctuation that sits inside Chinese sentences), so
 * a real space before or after a latin word survives.
 */
export function collapseSnippet(snippet: string): string {
  let out = ''
  for (let index = 0; index < snippet.length; index += 1) {
    const ch = snippet[index]
    if (ch === ' ' && index > 0 && index + 1 < snippet.length && CJK_SNIPPET_CHAR.test(snippet[index - 1]) && CJK_SNIPPET_CHAR.test(snippet[index + 1])) continue
    out += ch
  }
  return out.replace(/\s+/g, ' ').trim()
}

/** Concatenate the searchable parts of one model content array (text, input-text, and tool-call). */
function contentText(parts: unknown): string {
  if (!Array.isArray(parts)) return ''
  const chunks: string[] = []
  for (const part of parts) {
    if (part === null || typeof part !== 'object') continue
    const typed = part as { type?: unknown; text?: unknown; name?: unknown; arguments?: unknown }
    if (typeof typed.text === 'string' && typed.text !== '' && (typed.type === 'text' || typed.type === 'input-text')) {
      chunks.push(typed.text)
    } else if (typed.type === 'tool-call') {
      if (typeof typed.name === 'string' && typed.name.trim() !== '') chunks.push(typed.name.trim())
      if (typeof typed.arguments === 'string' && typed.arguments.trim() !== '') chunks.push(typed.arguments.trim())
    }
  }
  return chunks.join('\n')
}

/**
 * Extract one searchable message from a log record. Only user and assistant
 * message bodies are indexed; reasoning, tool calls/results and bookkeeping
 * events stay out of the index (matching what the panel should search).
 */
export function documentOfRecord(record: unknown): { role: 'user' | 'assistant'; text: string; seq: number; time: number } | null {
  if (record === null || typeof record !== 'object') return null
  const typed = record as { type?: unknown; seq?: unknown; time?: unknown; data?: any }
  const seq = Number.isInteger(typed.seq) ? Number(typed.seq) : 0
  const time = Number.isFinite(typed.time) ? Number(typed.time) : 0
  if (typed.type === 'user/message') {
    const text = contentText(typed.data && typed.data.content)
    return text === '' ? null : { role: 'user', text, seq, time }
  }
  if (typed.type === 'assistant/message') {
    const text = contentText(typed.data && typed.data.message && typed.data.message.content)
    return text === '' ? null : { role: 'assistant', text, seq, time }
  }
  return null
}

/**
 * Fold `surfaceOp` transitions in a raw session log and return the set of
 * `current` event sequence numbers, or `null` when the log predates surfaceOp
 * metadata (v0–v2 / minimal fixtures) so legacy logs remain searchable.
 */
export function currentSurfaceSeqs(records: ReadonlyArray<unknown>): Set<number> | null {
  let usesSurface = false
  const nodes: number[] = []
  for (const record of records) {
    if (record === null || typeof record !== 'object') continue
    const typed = record as { seq?: unknown; surfaceOp?: unknown }
    const op = typed.surfaceOp
    if (op === undefined) continue
    usesSurface = true
    const seq = Number.isInteger(typed.seq) ? Number(typed.seq) : null
    if (seq === null) continue
    if (op === 'append') {
      nodes.push(seq)
      continue
    }
    if (typeof op === 'object' && op !== null && (op as { op?: unknown }).op === 'replace') {
      const startSeq = Number((op as { startSeq?: unknown }).startSeq)
      const endSeq = Number((op as { endSeq?: unknown }).endSeq)
      const startIdx = nodes.indexOf(startSeq)
      const endIdx = nodes.indexOf(endSeq)
      if (startIdx >= 0 && endIdx >= startIdx) {
        nodes.splice(startIdx, endIdx - startIdx + 1, seq)
      } else {
        nodes.push(seq)
      }
    }
  }
  return usesSurface ? new Set(nodes) : null
}

/** Decode one stored log file into its session id and current-surface message documents. */
export function extractSession(path: string): ExtractedSession {
  const raw = readFileSync(path)
  const text = path.endsWith('.zstd') ? decodeZstdContainer(raw) : raw.toString('utf8')
  let sessionId = ''
  const parsed: unknown[] = []
  for (const line of text.split('\n')) {
    if (line === '') continue
    let record: unknown
    try { record = JSON.parse(line) } catch { continue }
    parsed.push(record)
    if (sessionId === '' && record !== null && typeof record === 'object') {
      const header = record as { type?: unknown; id?: unknown }
      if (header.type === 'session' && typeof header.id === 'string' && header.id !== '') sessionId = header.id
    }
  }
  const currentSeqs = currentSurfaceSeqs(parsed)
  const documents: ExtractedDocument[] = []
  for (const record of parsed) {
    const document = documentOfRecord(record)
    if (document === null) continue
    if (currentSeqs !== null && !currentSeqs.has(document.seq)) continue
    if (document.text.length <= MAX_DOCUMENT_CHARS) {
      documents.push({ seq: document.seq, time: document.time, role: document.role, text: spaceCjk(document.text) })
    } else {
      // Split long messages into overlapping chunks instead of dropping the tail (#28).
      const step = MAX_DOCUMENT_CHARS - CHUNK_OVERLAP_CHARS
      for (let start = 0; start < document.text.length && documents.length < 20_000; start += step) {
        const slice = document.text.slice(start, start + MAX_DOCUMENT_CHARS)
        documents.push({ seq: document.seq, time: document.time, role: document.role, text: spaceCjk(slice) })
        if (start + MAX_DOCUMENT_CHARS >= document.text.length) break
      }
    }
    if (documents.length >= 20_000) break
  }
  if (sessionId === '') sessionId = basename(dirname(path))
  return { sessionId, documents }
}

/* ------------------------------- discovery -------------------------------- */

/** Pick the stored log inside one session directory (newest format wins). */
function findLog(sessionDir: string): string | null {
  let names: string[]
  try { names = readdirSync(sessionDir) } catch { return null }
  for (const candidate of LOG_NAME_PREFERENCE) {
    if (names.includes(candidate)) return join(sessionDir, candidate)
  }
  const fallback = names.filter((name) => /^session\.v\d+\.jsonl(\.zstd)?$/.test(name)).sort().pop()
  return fallback === undefined ? null : join(sessionDir, fallback)
}

/** Walk the sessions root and stat every stored log. */
export function collectStoredLogs(sessionsRoot: string): StoredLog[] {
  const logs: StoredLog[] = []
  let workspaces: string[]
  try { workspaces = readdirSync(sessionsRoot) } catch { return logs }
  for (const workspace of workspaces) {
    if (workspace.startsWith('.')) continue
    const workspaceDir = join(sessionsRoot, workspace)
    let sessionDirs: string[]
    try {
      if (!statSync(workspaceDir).isDirectory()) continue
      sessionDirs = readdirSync(workspaceDir)
    } catch { continue }
    for (const sessionDirName of sessionDirs) {
      const sessionDir = join(workspaceDir, sessionDirName)
      try { if (!statSync(sessionDir).isDirectory()) continue } catch { continue }
      const path = findLog(sessionDir)
      if (path === null) continue
      let info
      try { info = statSync(path) } catch { continue }
      logs.push({ sessionId: '', path, mtimeMs: Math.trunc(info.mtimeMs), size: info.size })
    }
  }
  logs.sort((left, right) => left.path.localeCompare(right.path))
  return logs
}

/* --------------------------------- index ---------------------------------- */

interface SqliteStatement {
  run(...params: unknown[]): unknown
  all(...params: unknown[]): unknown[]
  get(...params: unknown[]): unknown
}

interface SqliteDatabase {
  exec(sql: string): void
  prepare(sql: string): SqliteStatement
  close(): void
}

/** Bumped when the docs table layout or extraction semantics change; older tables are dropped and rebuilt. */
const SCHEMA_VERSION = '3'

/** Load node:sqlite without breaking the plugin on runtimes that lack it. */
function openDatabase(path: string): SqliteDatabase {
  const require = createRequire(import.meta.url)
  const sqlite = require('node:sqlite') as { DatabaseSync: new (file: string) => SqliteDatabase }
  const db = new sqlite.DatabaseSync(path)
  db.exec('CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)')
  const row = db.prepare('SELECT value FROM meta WHERE key = ?').get('schema') as { value?: string } | undefined
  if (row?.value !== SCHEMA_VERSION) {
    // A derived index: dropping it costs one rebuild, and a stale layout would
    // otherwise answer without the role/seq columns the panel groups by.
    db.exec('DROP TABLE IF EXISTS docs; DROP TABLE IF EXISTS session_files')
    db.exec("DELETE FROM meta WHERE key = 'schema'")
    db.exec("INSERT INTO meta (key, value) VALUES ('schema', '" + SCHEMA_VERSION + "')")
  }
  db.exec([
    'CREATE TABLE IF NOT EXISTS session_files (path TEXT PRIMARY KEY, session_id TEXT NOT NULL, mtime_ms INTEGER NOT NULL, size INTEGER NOT NULL, indexed_at INTEGER NOT NULL)',
    'CREATE VIRTUAL TABLE IF NOT EXISTS docs USING fts5(session_id UNINDEXED, seq UNINDEXED, time UNINDEXED, role UNINDEXED, text, tokenize = \'unicode61\')',
  ].join('; '))
  return db
}

/** Build a derived, resilient message index over the stored session logs. */
export function createSessionSearchIndex(options: SessionSearchIndexOptions): SessionSearchIndex {
  const now = options.now ?? Date.now
  const logger = options.logger
  let db: SqliteDatabase | null = null
  let opening: Promise<void> | null = null
  let buildPromise: Promise<void> | null = null
  let runPromise: Promise<void> | null = null
  let closed = false
  let state: SessionSearchIndexState = 'idle'
  let done = 0
  let total = 0
  let skipped = 0
  let builtAt: number | null = null
  let error: string | undefined

  const progress = (): SessionSearchIndexProgress => {
    const snapshot: SessionSearchIndexProgress = { state, done, total, skipped, builtAt }
    if (error !== undefined) snapshot.error = error
    return snapshot
  }

  const ensureDb = async (): Promise<SqliteDatabase> => {
    if (db !== null) return db
    opening = opening ?? (async () => {
      mkdirSync(dirname(options.dbPath), { recursive: true })
      db = openDatabase(options.dbPath)
    })()
    try {
      await opening
    } finally {
      opening = null
    }
    if (db === null) throw new Error('search index database did not open')
    return db
  }

  const indexLog = (database: SqliteDatabase, log: StoredLog, session: ExtractedSession): void => {
    const insertDoc = database.prepare('INSERT INTO docs (session_id, seq, time, role, text) VALUES (?, ?, ?, ?, ?)')
    const upsert = database.prepare('INSERT INTO session_files (path, session_id, mtime_ms, size, indexed_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(path) DO UPDATE SET session_id = excluded.session_id, mtime_ms = excluded.mtime_ms, size = excluded.size, indexed_at = excluded.indexed_at')
    database.exec('BEGIN')
    try {
      database.prepare('DELETE FROM docs WHERE session_id = ?').run(session.sessionId)
      for (const document of session.documents) insertDoc.run(session.sessionId, document.seq, document.time, document.role, document.text)
      upsert.run(log.path, session.sessionId, log.mtimeMs, log.size, now())
      database.exec('COMMIT')
    } catch (failure) {
      try { database.exec('ROLLBACK') } catch { /* the transaction may not have started */ }
      throw failure
    }
  }

  const runBuild = async (): Promise<void> => {
    if (closed) return
    // A refresh keeps the previous state so queries keep answering from the
    // ready index; only the first build flips the panel into "building".
    if (state !== 'ready') state = 'building'
    done = 0
    total = 0
    skipped = 0
    error = undefined
    let database: SqliteDatabase
    try {
      database = await ensureDb()
    } catch (failure) {
      state = 'failed'
      error = failure instanceof Error ? failure.message : String(failure)
      if (logger) logger.warn('[dsh-workspace-plus] content index unavailable:', failure)
      return
    }
    const logs = collectStoredLogs(options.sessionsRoot)
    if (logs.length === 0 && !existsSync(options.sessionsRoot)) {
      state = 'failed'
      error = 'sessions directory is unavailable'
      return
    }
    const indexed = new Map<string, { session_id: string; mtime_ms: number; size: number }>()
    for (const row of database.prepare('SELECT path, session_id, mtime_ms, size FROM session_files').all() as Array<{ path: string; session_id: string; mtime_ms: number; size: number }>) {
      indexed.set(row.path, { session_id: row.session_id, mtime_ms: Number(row.mtime_ms), size: Number(row.size) })
    }
    total = logs.length
    const seen = new Set<string>()
    try {
      for (const log of logs) {
        if (closed) return
        seen.add(log.path)
        // Unchanged files are skipped before decompression: this is what keeps a
        // refresh cheap (stat only) even when a search arrives every few seconds.
        const previous = indexed.get(log.path)
        if (previous !== undefined && previous.mtime_ms === log.mtimeMs && previous.size === log.size) {
          done += 1
          if (done % YIELD_EVERY === 0) await new Promise<void>((resolve) => setImmediate(resolve))
          continue
        }
        let session: ExtractedSession
        try {
          session = extractSession(log.path)
        } catch (failure) {
          skipped += 1
          if (logger) logger.warn('[dsh-workspace-plus] skipped unreadable session log:', log.path, failure instanceof Error ? failure.message : String(failure))
          done += 1
          if (done % YIELD_EVERY === 0) await new Promise<void>((resolve) => setImmediate(resolve))
          continue
        }
        try {
          indexLog(database, log, session)
        } catch (failure) {
          skipped += 1
          if (logger) logger.warn('[dsh-workspace-plus] skipped session that failed to index:', log.path, failure instanceof Error ? failure.message : String(failure))
        }
        done += 1
        if (done % YIELD_EVERY === 0) await new Promise<void>((resolve) => setImmediate(resolve))
      }
      // Drop documents whose logs disappeared since the last build.
      for (const [path, previous] of indexed) {
        if (seen.has(path)) continue
        database.prepare('DELETE FROM docs WHERE session_id = ?').run(previous.session_id)
        database.prepare('DELETE FROM session_files WHERE path = ?').run(path)
      }
      builtAt = now()
      state = 'ready'
    } catch (failure) {
      state = 'failed'
      error = failure instanceof Error ? failure.message : String(failure)
      if (logger) logger.warn('[dsh-workspace-plus] content index build failed:', failure)
    }
  }

  const kick = (): void => {
    if (closed || buildPromise !== null) return
    runPromise = runBuild()
    buildPromise = runPromise
    const settled = (): void => { buildPromise = null; runPromise = null }
    runPromise.then(settled, settled)
  }

  const build = async (): Promise<void> => {
    kick()
    const pending = buildPromise
    if (pending !== null) await pending
  }

  const search = (query: string, limit: number, allowedSessionIds?: ReadonlySet<string>): SessionSearchIndexResult => {
    const capped = Math.max(1, Math.min(50, Math.trunc(limit) || 20))
    if (state === 'failed') return { state: 'failed', message: error ?? 'content index failed' }
    if (state !== 'ready' || db === null) {
      kick()
      return { state: 'building', progress: progress() }
    }
    // The index is usable: answer from it even while a background refresh scans
    // for changed logs (a refresh never blocks the query).
    if (builtAt !== null && now() - builtAt > REFRESH_INTERVAL_MS && buildPromise === null) kick()
    if (allowedSessionIds !== undefined && allowedSessionIds.size === 0) return { state: 'ready', items: [], hasMore: false }
    const expression = queryExpression(query)
    if (expression === '') return { state: 'ready', items: [], hasMore: false }
    try {
      // One row per matching message (not per session): the panel groups them
      // under their session and needs seq/role to nest an answer under the
      // question it replies to. Marks are FTS5 control characters, so the
      // browser can render <mark> without guessing highlight offsets.
      //
      // Rows are read in BATCHES, not one LIMIT window: a single session with
      // hundreds of matches would otherwise consume the whole window, the
      // per-session cap would discard the rest, and other sessions that match
      // would never be returned. Batching keeps scanning (bounded) until
      // enough visible sessions are collected.
      // Two phases, because one session with thousands of matches must not
      // make us compute a snippet for every one of them:
      //   1. walk the ranked rows WITHOUT snippet() and collect visible session
      //      ids (bounded batches, rowid tiebreaker so paging is stable);
      //   2. fetch the top three passages for each collected session.
      const sessionStatement = db.prepare('SELECT session_id FROM docs WHERE docs MATCH ? ORDER BY rank, time DESC, rowid LIMIT ? OFFSET ?')
      const hitStatement = db.prepare('SELECT session_id, seq, time, role, snippet(docs, 4, \'\u0001\', \'\u0002\', \'…\', 18) AS snippet FROM docs WHERE docs MATCH ? AND session_id = ? ORDER BY rank, time DESC, rowid LIMIT 3')
      const sessionIds: string[] = []
      const seenSessions = new Set<string>()
      let offset = 0
      let checkedAll = false
      while (sessionIds.length < capped && offset < SEARCH_SCAN_MAX) {
        const rows = sessionStatement.all(expression, SEARCH_SCAN_BATCH, offset) as Array<{ session_id: string }>
        if (rows.length === 0) { checkedAll = true; break }
        for (const row of rows) {
          const sessionId = String(row.session_id)
          if (seenSessions.has(sessionId)) continue
          seenSessions.add(sessionId)
          if (allowedSessionIds !== undefined && !allowedSessionIds.has(sessionId)) continue
          sessionIds.push(sessionId)
          if (sessionIds.length >= capped) break
        }
        if (sessionIds.length >= capped) break
        if (rows.length < SEARCH_SCAN_BATCH) { checkedAll = true; break }
        offset += SEARCH_SCAN_BATCH
      }
      const items: SessionSearchIndexHit[] = []
      for (const sessionId of sessionIds) {
        const hits = hitStatement.all(expression, sessionId) as Array<{ session_id: string; seq: number; time: number; role: string; snippet: string }>
        for (const row of hits) {
          items.push({
            sessionId,
            seq: Number(row.seq) || 0,
            time: Number(row.time) || 0,
            role: row.role === 'user' ? 'user' : 'assistant',
            snippet: collapseSnippet(String(row.snippet)),
          })
        }
      }
      // Stopping at the session cap or the scan ceiling means "there may be
      // more"; only an exhausted result set can promise completeness.
      return { state: 'ready', items, hasMore: !checkedAll }
    } catch (failure) {
      error = failure instanceof Error ? failure.message : String(failure)
      if (logger) logger.warn('[dsh-workspace-plus] content search failed:', failure)
      return { state: 'failed', message: error }
    }
  }

  const close = (): void => {
    closed = true
    buildPromise = null
    runPromise = null
    try { db?.close() } catch { /* already closed */ }
    db = null
    state = 'idle'
  }

  return { status: progress, kick, build, search, close }
}
