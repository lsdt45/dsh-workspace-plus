/**
 * Session title sources (host half).
 *
 * The client list snapshot carries only the title string: the ownership record
 * (`source.kind = 'user' | 'provider' | 'fallback'`) lives in the persisted
 * `session/title` log record. The sidebar needs that record to decide whether a
 * "/" in a title is a folder separator (a user rename) or punctuation inside an
 * auto-generated sentence, so this module folds the LAST title record of the
 * Sessions the caller names.
 *
 * Cost control: an answer is cached per (path, mtime, size). A plain JSONL log
 * is read from its tail (a rename sits at the end) with a whole-file fallback
 * for small ones; a .zstd container is decoded whole because it cannot be
 * seeked. The sessions root is walked per request, so at this profile's ~720
 * stored Sessions the route costs one directory scan plus one read of each
 * changed log (measured ~0.2s).
 */
import { closeSync, fstatSync, openSync, readFileSync, readSync, statSync } from 'node:fs'
import { basename, dirname } from 'node:path'
import { collectStoredLogs, decodeZstdContainer } from './search-index.ts'

/** Exact route the client half posts to. */
export const TITLE_SOURCES_ROUTE = '/dsh-workspace-plus/title-sources'

/** What one title's owner is, as far as the log can tell. */
export type TitleSourceKind = 'user' | 'auto'

/** How much of a log tail one lookup reads. */
const TAIL_BYTES = 512 * 1024
/** A log this small can be decoded whole when the tail scan misses. */
const FULL_SCAN_LIMIT = 4 * 1024 * 1024

interface Answer {
  mtimeMs: number
  size: number
  kind: TitleSourceKind
}

export interface TitleSourceReader {
  /** Fold the owner of every requested Session; unknown ids are omitted. */
  read(sessionIds: readonly string[]): Record<string, TitleSourceKind>
}

/**
 * Fold the last `session/title` record of one JSONL body.
 * @param text - decoded log lines.
 * @returns the record, or null when the body holds none.
 */
function lastTitleRecord(text: string): { data?: { source?: { kind?: unknown } } } | null {
  let end = text.length
  while (end > 0) {
    const start = text.lastIndexOf('\n', end - 1) + 1
    const line = text.slice(start, end).trim()
    end = start - 1
    if (line === '') continue
    let record: any
    try { record = JSON.parse(line) } catch { continue }
    if (record !== null && typeof record === 'object' && record.type === 'session/title') return record
  }
  return null
}

/**
 * Read the tail of a file, or the whole file when it is smaller.
 * @param path - stored log path.
 * @param size - current byte size.
 * @returns the decoded UTF-8 text (a partial first line is expected on a tail read).
 */
function readTail(path: string, size: number): string {
  const length = Math.min(size, TAIL_BYTES)
  const buffer = Buffer.alloc(length)
  const fd = openSync(path, 'r')
  try {
    readSync(fd, buffer, 0, length, size - length)
  } finally {
    closeSync(fd)
  }
  return buffer.toString('utf8')
}

/**
 * Decide one log's title owner.
 * @param path - stored log path.
 * @param cached - previous answer for this path.
 * @param fresh - current stat.
 * @returns the owner plus the cache entry that produced it.
 */
function sourceOf(path: string, cached: Answer | undefined, fresh: { mtimeMs: number; size: number }): Answer {
  if (cached !== undefined && cached.mtimeMs === fresh.mtimeMs && cached.size === fresh.size) return cached
  let kind: TitleSourceKind = 'auto'
  try {
    if (path.endsWith('.zstd')) {
      const record = lastTitleRecord(decodeZstdContainer(readFileSync(path)))
      kind = record?.data?.source?.kind === 'user' ? 'user' : 'auto'
    } else {
      const tail = readTail(path, fresh.size)
      let record = lastTitleRecord(tail)
      // A tail that starts mid-line decodes garbage for that first line only;
      // the scan drops unparsable lines. A miss means the record predates the
      // window, so a small log is decoded whole before answering "auto".
      if (record === null && fresh.size > TAIL_BYTES && fresh.size <= FULL_SCAN_LIMIT) {
        record = lastTitleRecord(readFileSync(path, 'utf8'))
      }
      kind = record?.data?.source?.kind === 'user' ? 'user' : 'auto'
    }
  } catch {
    // An unreadable log answers "auto": the conservative default keeps the row
    // flat instead of inventing a hierarchy.
    kind = 'auto'
  }
  return { mtimeMs: fresh.mtimeMs, size: fresh.size, kind }
}

/**
 * Create the reader (one cache per mounted route).
 * @param getRoot - resolves the stored-session root, or null when unavailable.
 * @returns the reader serving one request batch.
 */
export function createTitleSourceReader(getRoot: () => string | null): TitleSourceReader {
  const cache = new Map<string, Answer>()
  return {
    read(sessionIds) {
      const out: Record<string, TitleSourceKind> = {}
      const root = getRoot()
      if (root === null || sessionIds.length === 0) return out
      const wanted = new Set(sessionIds)
      const paths = new Map<string, string>()
      try {
        for (const log of collectStoredLogs(root)) {
          const id = basename(dirname(log.path))
          if (wanted.has(id)) paths.set(id, log.path)
        }
      } catch {
        return out
      }
      for (const id of sessionIds) {
        const path = paths.get(id)
        if (path === undefined) continue
        let fresh: { mtimeMs: number; size: number }
        try {
          const info = statSync(path)
          fresh = { mtimeMs: Math.trunc(info.mtimeMs), size: info.size }
        } catch {
          continue
        }
        const answer = sourceOf(path, cache.get(path), fresh)
        cache.set(path, answer)
        out[id] = answer.kind
      }
      return out
    },
  }
}
