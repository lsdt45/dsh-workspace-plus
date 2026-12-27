/**
 * Best-effort "jump to the matched passage" for a content-search hit.
 *
 * The host owns the conversation view and exposes no message-anchor API, so
 * this is a DOM locator: after the session opens, find the rendered message
 * whose text contains the query, scroll it into view and flash it. Every step
 * is guarded — a virtualized list may not have the message mounted yet, in
 * which case the caller reports "opened, could not locate" instead of
 * pretending the jump worked. Repeated attempts scroll the conversation to the
 * top once, which makes the host page in older messages.
 */

/** Whitespace-free, lowercase form used for substring matching. */
const normalizeText = (text: string): string => text.replace(/\s+/g, '').toLowerCase()

/** The query minus markers and ellipses the snippet carries. */
const needleOf = (query: string): string => normalizeText(String(query || '').replace(/[\u0001\u0002…]/g, ''))

const FLASH_CLASS = 'bw-hit-flash'
const FLASH_MS = 2400

/** The scrollable ancestor of the conversation flow (or the flow itself). */
function scrollParentOf(node: Element | null): HTMLElement | null {
  let current: Element | null = node
  while (current !== null) {
    if (typeof HTMLElement !== 'undefined' && current instanceof HTMLElement) {
      const style = typeof getComputedStyle === 'function' ? getComputedStyle(current) : null
      const overflow = style ? style.overflowY : ''
      if ((overflow === 'auto' || overflow === 'scroll') && current.scrollHeight > current.clientHeight) return current
    }
    current = current.parentElement
  }
  return null
}

/** Find the closest message container the chat view marks with an anchor. */
function anchorOf(node: Element): Element {
  const anchor = typeof node.closest === 'function' ? node.closest('[data-chat-anchor-key]') : null
  return anchor || node
}

/** True when the element is rendered (not display:none / detached). */
function isRendered(element: Element): boolean {
  if (typeof (element as HTMLElement).getClientRects !== 'function') return true
  return (element as HTMLElement).getClientRects().length > 0
}

/**
 * The conversation flow to search. The host may keep more than one
 * `[data-chat-flow]` in the DOM (a previous session view, a collapsed step
 * body), so prefer the visible top-level one and never pick a step-process
 * body — the host's own navigation helper filters the same way.
 */
function pickChatFlow(): Element | null {
  const nodes = Array.from(document.querySelectorAll('[data-chat-flow]'))
  const visible = nodes.filter((node) => node.closest('[data-step-process-body]') === null && isRendered(node))
  return visible[0] ?? nodes[0] ?? null
}

/** Scan one root's anchor nodes for the needle; returns the matching anchor. */
function scanRoot(root: Document | Element, needle: string, scope: Element | null): Element | null {
  const anchors = root.querySelectorAll('[data-chat-anchor-key]')
  for (const anchor of Array.from(anchors)) {
    // Only the conversation's own anchors count: the sidebar, the search panel
    // and the composer can contain the same words, and scrolling one of those
    // is not a jump.
    if (scope !== null && !scope.contains(anchor)) continue
    if (anchor.hasAttribute('hidden') || anchor.closest('[hidden]') !== null) continue
    if (!isRendered(anchor)) continue
    if (normalizeText(anchor.textContent || '').includes(needle)) return anchor
  }
  return null
}

/** Scan one root's anchor nodes for an exact seq match when the host renders one. */
function scanRootBySeq(root: Document | Element, seq: number, scope: Element | null): Element | null {
  if (!Number.isInteger(seq) || seq <= 0) return null
  const seqStr = String(seq)
  const anchors = root.querySelectorAll('[data-chat-anchor-key], [data-seq]')
  for (const anchor of Array.from(anchors)) {
    if (scope !== null && !scope.contains(anchor)) continue
    if (anchor.hasAttribute('hidden') || anchor.closest('[hidden]') !== null) continue
    if (!isRendered(anchor)) continue
    if (anchor.getAttribute('data-seq') === seqStr) return anchor
    const key = anchor.getAttribute('data-chat-anchor-key') || ''
    if (key === seqStr || key.endsWith(':' + seqStr) || key.endsWith('-' + seqStr)) return anchor
  }
  return null
}

/**
 * Locate one passage and flash it. Prefers an exact `seq` anchor when available,
 * then falls back to normalized text scanning. Resolves true when something was
 * found and scrolled to; false keeps the caller honest (the session still opened).
 */
export async function locateAndFlash(query: string, options: { attempts?: number; delayMs?: number; seq?: number } = {}): Promise<boolean> {
  if (typeof document === 'undefined') return false
  const needle = needleOf(query)
  const seq = typeof options.seq === 'number' && Number.isInteger(options.seq) && options.seq > 0 ? options.seq : 0
  if (needle === '' && seq === 0) return false
  const attempts = Math.max(1, options.attempts ?? 3)
  const delay = Math.max(0, options.delayMs ?? 320)
  const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    // The conversation may still be mounting when the jump starts: look the
    // flow up on every attempt instead of giving up on the first miss.
    const flow = pickChatFlow()
    const scroller = flow === null ? null : scrollParentOf(flow)
    const scope = scroller !== null ? scroller : flow
    let match = flow === null
      ? null
      : (seq > 0 ? scanRootBySeq(document, seq, scope) : null) ?? (needle !== '' ? scanRoot(document, needle, scope) : null)
    if (match === null && scroller !== null && attempt > 0) {
      // The message may be above the mounted window: jump to the top so the
      // chat pages older history in, then look again.
      try { scroller.scrollTop = 0 } catch { /* read-only scroll container */ }
      await wait(delay)
      match = (seq > 0 ? scanRootBySeq(document, seq, scroller) : null) ?? (needle !== '' ? scanRoot(document, needle, scroller) : null)
    }
    if (match !== null) {
      const anchor = anchorOf(match)
      try { anchor.scrollIntoView({ block: 'center', behavior: 'smooth' }) } catch { /* older engines */ }
      anchor.classList.add(FLASH_CLASS)
      setTimeout(() => { try { anchor.classList.remove(FLASH_CLASS) } catch { /* detached */ } }, FLASH_MS)
      return true
    }
    if (attempt + 1 < attempts) await wait(delay)
  }
  return false
}
