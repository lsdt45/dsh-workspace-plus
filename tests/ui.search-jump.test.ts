/** ui/search-jump.ts — best-effort scroll-and-flash for a content hit. */
import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'

import { locateAndFlash } from '../src/client/ui/search-jump.ts'

const originalDocument = (globalThis as any).document
const originalHTMLElement = (globalThis as any).HTMLElement

afterEach(() => {
  ;(globalThis as any).document = originalDocument
  ;(globalThis as any).HTMLElement = originalHTMLElement
})

test('returns false when the conversation is not mounted', async () => {
  ;(globalThis as any).document = { querySelectorAll: () => [] }
  assert.equal(await locateAndFlash('deploy', { attempts: 1, delayMs: 0 }), false)
})

test('finds the anchor by whitespace-insensitive text and flashes it', async () => {
  let scrolled = 0
  const flashes: string[] = []
  const anchor: any = {
    textContent: 'run deploy notes now',
    hasAttribute: () => false,
    closest: (selector: string) => (selector === '[data-chat-anchor-key]' ? anchor : null),
    getClientRects: () => [{}],
    scrollIntoView: () => { scrolled += 1 },
    classList: { add: (name: string) => flashes.push(name), remove: () => {} },
  }
  const flow: any = {
    closest: () => null,
    contains: (node: any) => node === anchor,
    getClientRects: () => [{}],
    parentElement: null,
  }
  ;(globalThis as any).document = {
    querySelectorAll: (selector: string) => {
      if (selector === '[data-chat-flow]') return [flow]
      if (selector === '[data-chat-anchor-key]') return [anchor]
      return []
    },
  }
  // The query keeps a space; the transcript text has one too, but the matcher
  // compares whitespace-free lowercase text, so formatting cannot break it.
  assert.equal(await locateAndFlash('Deploy   Notes', { attempts: 1, delayMs: 0 }), true)
  assert.equal(scrolled, 1, 'the matched anchor is scrolled into view')
  assert.deepEqual(flashes, ['bw-hit-flash'], 'the highlight class is applied')
})

test('skips anchors that are not rendered', async () => {
  const hidden: any = {
    textContent: 'deploy notes',
    hasAttribute: () => false,
    closest: (selector: string) => (selector === '[data-chat-anchor-key]' ? hidden : null),
    getClientRects: () => [],
    scrollIntoView: () => {},
    classList: { add: () => {}, remove: () => {} },
  }
  const flow: any = { closest: () => null, contains: () => true, getClientRects: () => [{}], parentElement: null }
  ;(globalThis as any).document = {
    querySelectorAll: (selector: string) => (selector === '[data-chat-flow]' ? [flow] : [hidden]),
  }
  assert.equal(await locateAndFlash('deploy', { attempts: 1, delayMs: 0 }), false, 'a display:none copy does not count as a hit')
})
