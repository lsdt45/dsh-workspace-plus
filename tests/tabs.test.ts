/**
 * Session tabs — the pure rules behind the strip and the sidebar clicks.
 *
 * The tab list is what survives a restart, so these cases pin the shapes a click
 * can take: a plain session click opens a new tab, Shift inverts that to
 * replace-in-place (or the reverse when the preference is off), closing hands
 * the page to a neighbour, and the list stays bounded.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { MAX_TABS, closeTab, markWorkspaceSwitch, moveTab, normalizeTabs, openTab, reconcileTabs, replaceTab, reportSyncedSession, saveTabs, scrollDeltaFor, stripFillWidth, subscribeTabs, tabsForClick, tabsSnapshot, takeWorkspaceSwitch } from '../src/client/tabs.ts'

test('normalizeTabs keeps unique string ids and drops junk', () => {
  assert.deepEqual(normalizeTabs(undefined), [])
  assert.deepEqual(normalizeTabs(['a', 'a', 2, null, '', 'b']), ['a', '2', 'b'])
  assert.equal(normalizeTabs(Array.from({ length: MAX_TABS + 5 }, (_, i) => 's' + i)).length, MAX_TABS)
})

test('openTab appends a new session and never duplicates one', () => {
  assert.deepEqual(openTab([], 'a'), ['a'])
  assert.deepEqual(openTab(['a'], 'b'), ['a', 'b'])
  assert.deepEqual(openTab(['a', 'b'], 'a'), ['a', 'b'])
  const full = Array.from({ length: MAX_TABS }, (_, i) => 's' + i)
  const next = openTab(full, 'new')
  assert.equal(next.length, MAX_TABS)
  assert.equal(next[next.length - 1], 'new', 'the newest tab stays')
  assert.equal(next[0], 's1', 'the oldest tab drops')
})

test('replaceTab swaps the session inside the current tab', () => {
  assert.deepEqual(replaceTab(['a', 'b'], 'a', 'c'), ['c', 'b'])
  assert.deepEqual(replaceTab(['a', 'b'], 'b', 'c'), ['a', 'c'])
  // A session already open elsewhere never occupies two tabs: the tab being
  // replaced is dropped and the already-open tab takes over.
  assert.deepEqual(replaceTab(['a', 'b'], 'a', 'b'), ['b'])
  // No current tab (fresh state) simply opens one.
  assert.deepEqual(replaceTab([], undefined, 'c'), ['c'])
  assert.deepEqual(replaceTab(['a'], 'missing', 'c'), ['a', 'c'])
})

test('closeTab picks the neighbour only when the closed tab was active', () => {
  assert.deepEqual(closeTab(['a', 'b', 'c'], 'b', 'b'), { tabs: ['a', 'c'], next: 'c' })
  assert.deepEqual(closeTab(['a', 'b'], 'b', 'b'), { tabs: ['a'], next: 'a' })
  assert.deepEqual(closeTab(['a', 'b'], 'a', 'b'), { tabs: ['b'], next: null })
  assert.deepEqual(closeTab(['a'], 'a', 'a'), { tabs: [], next: null })
  assert.deepEqual(closeTab(['a'], 'missing', 'a'), { tabs: ['a'], next: null })
})

test('a plain session click opens a new tab and Shift replaces in place', () => {
  // The shipped gesture: never throw away the page being read.
  assert.deepEqual(tabsForClick(['a'], 'a', 'b'), ['a', 'b'])
  assert.deepEqual(tabsForClick([], null, 'b'), ['b'])
  // Shift is the escape hatch back to replace-in-place.
  assert.deepEqual(tabsForClick(['a'], 'a', 'b', { shift: true }), ['b'])
  // A session already open keeps its chip instead of being duplicated.
  assert.deepEqual(tabsForClick(['a', 'b'], 'a', 'b'), ['a', 'b'])
  assert.deepEqual(tabsForClick(['a', 'b'], 'a', 'b', { shift: true }), ['b'])
  // Turning the preference off restores the old gesture and inverts Shift.
  assert.deepEqual(tabsForClick(['a'], 'a', 'b', { newTabOnClick: false }), ['b'])
  assert.deepEqual(tabsForClick(['a'], 'a', 'b', { newTabOnClick: false, shift: true }), ['a', 'b'])
  // A fresh browser starts empty while a session is already on screen: the
  // click keeps that page as a chip and appends the clicked one after it.
  assert.deepEqual(tabsForClick([], 'a', 'b'), ['a', 'b'])
  assert.deepEqual(tabsForClick([], null, 'b'), ['b'], 'with nothing on screen there is nothing to seed')
  // The bound still holds on the growing path.
  const full = Array.from({ length: MAX_TABS }, (_, i) => 's' + i)
  assert.equal(tabsForClick(full, 's0', 'new').length, MAX_TABS, 'a click never overflows the strip')
})

test('reconcileTabs gives a new session its own tab and follows the click preference', () => {
  const isBlank = (id: string): boolean => id === 'blank'
  // "New session" moves the main view to a provisional blank page: the user is
  // on a new page, so the strip grows instead of replacing the page they left.
  assert.deepEqual(reconcileTabs(['a'], 'blank', 'a', { isBlank }), ['a', 'blank'])
  assert.deepEqual(reconcileTabs([], 'blank', null, { isBlank }), ['blank'])
  // Navigation the plugin does not own (fork, palette, shortcut) still swaps the
  // session inside the previous tab: the click preference never grows the strip
  // behind the user's back, because the click paths write the list themselves.
  assert.deepEqual(reconcileTabs(['a', 'b'], 'c', 'a'), ['c', 'b'])
  assert.deepEqual(reconcileTabs([], 'a', null), ['a'])
  // Already open: the tab keeps its position, only the selection moves.
  assert.deepEqual(reconcileTabs(['a', 'b'], 'b', 'a'), ['a', 'b'])
  assert.deepEqual(reconcileTabs(['a', 'b'], null, 'a'), ['a', 'b'], 'no current session leaves the list alone')
})

test('reconcileTabs keeps blank tabs and only drops archived ones', () => {
  const isBlank = (id: string): boolean => id === 'blank'
  const isArchived = (id: string): boolean => id === 'arch'
  // A blank session is a page the user just created. Switching away keeps its
  // chip, and the session being switched to opens a tab of its own instead of
  // taking that chip over.
  assert.deepEqual(reconcileTabs(['a', 'blank'], 'b', 'blank', { isBlank }), ['a', 'blank', 'b'])
  assert.deepEqual(reconcileTabs(['blank'], 'other', 'blank', { isBlank }), ['blank', 'other'])
  // The chip also survives when the shell lands on a tab that is already open.
  assert.deepEqual(reconcileTabs(['a', 'blank'], 'a', 'blank', { isBlank }), ['a', 'blank'])
  // A new session is blank itself: it still gets its own tab.
  assert.deepEqual(reconcileTabs(['a', 'blank'], 'blank', 'a', { isBlank }), ['a', 'blank'])
  // Archived sessions are refused by the shell; their chips are dead too.
  assert.deepEqual(reconcileTabs(['a', 'arch'], 'a', 'a', { isArchived }), ['a'])
  // Navigation the plugin does not own still swaps the previous tab.
  assert.deepEqual(reconcileTabs(['a', 'b'], 'c', 'a'), ['c', 'b'])
  // Unknown ids stay put: a partial session snapshot must never lose a tab.
  assert.deepEqual(reconcileTabs(['a', 'zzz'], 'a', 'a'), ['a', 'zzz'])
})

test('reconcileTabs lets a workspace switch take over the current tab', () => {
  // Both blanks are provisional New Session pages: the one on screen and the one
  // a switch lands on.
  const isBlank = (id: string): boolean => id === 'blank' || id === 'blank2'
  // Switching Workspace lands on a blank session of the target workspace. Blank
  // alone would open a new page (see the case above); the recorded switch is what
  // tells them apart, so the page count must stay put.
  assert.deepEqual(reconcileTabs(['a', 'b'], 'blank2', 'a', { isBlank, workspaceSwitch: true }), ['blank2', 'b'])
  // The blank page the user was on is not preserved: it is exactly what they
  // asked to switch away from.
  assert.deepEqual(reconcileTabs(['a', 'blank'], 'blank2', 'blank', { isBlank, workspaceSwitch: true }), ['a', 'blank2'])
  // A switch from an untouched strip still seeds one tab instead of two.
  assert.deepEqual(reconcileTabs([], 'blank2', null, { isBlank, workspaceSwitch: true }), ['blank2'])
  // A workspace whose blank is already open behaves like selecting that tab: the
  // strip is untouched (a session never occupies two tabs, and no page is lost).
  assert.deepEqual(reconcileTabs(['a', 'blank2'], 'blank2', 'a', { isBlank, workspaceSwitch: true }), ['a', 'blank2'])
  // The signal is the whole rule: without it the same navigation opens a tab.
  assert.deepEqual(reconcileTabs(['a', 'b'], 'blank2', 'a', { isBlank }), ['a', 'b', 'blank2'])
  // A non-blank switch target needs no special casing, and archived tabs still go.
  assert.deepEqual(reconcileTabs(['a', 'b'], 'c', 'a', { workspaceSwitch: true }), ['c', 'b'])
  assert.deepEqual(reconcileTabs(['a', 'arch'], 'blank2', 'a', { isBlank, isArchived: (id) => id === 'arch', workspaceSwitch: true }), ['blank2'])
})

test('scrollDeltaFor reveals an edge chip with a small breathing pad', () => {
  const strip = { left: 300, right: 900 }
  // Already fully visible: nothing to scroll.
  assert.equal(scrollDeltaFor(strip, { left: 320, right: 500 }), 0)
  // Right overhang scrolls right by exactly (right edge - container right + pad).
  assert.equal(scrollDeltaFor(strip, { left: 850, right: 1090 }), 196)
  assert.equal(scrollDeltaFor(strip, { left: 900, right: 940 }), 46, 'a chip starting at the edge still scrolls into view')
  // Left overhang scrolls left by exactly (container left - left edge + pad), negated.
  assert.equal(scrollDeltaFor(strip, { left: 100, right: 240 }), -206)
  assert.equal(scrollDeltaFor(strip, { left: 300, right: 340 }), -6, 'flush-left chip gets the pad')
  // Custom pad.
  assert.equal(scrollDeltaFor(strip, { left: 850, right: 1090 }, 0), 190)
  assert.equal(scrollDeltaFor(strip, { left: 850, right: 1090 }, 12), 202)
  // Degenerate rects (detached/hidden nodes) never produce NaN scroll writes.
  assert.equal(scrollDeltaFor({ left: 300, right: 900 }, { left: NaN as unknown as number, right: undefined as unknown as number }), 0, 'missing geometry never scrolls')
  assert.equal(scrollDeltaFor({ left: NaN as unknown as number, right: 900 }, { left: 320, right: 500 }), 0)
})

test('stripFillWidth stretches the row to the first control on its right', () => {
  // Room from the strip's left edge to the utilities, minus the 12px breathing gap.
  assert.equal(stripFillWidth(1361, 300, 1280), 1049)
  assert.equal(stripFillWidth(1901, 300, 1820), 1589)
  // Never past the header edge (a stray full-width node cannot push it).
  assert.equal(stripFillWidth(1901, 300, 1000), 960)
  // No control found yet, or one sitting right next to the chips: leave the CSS
  // fallback in charge rather than collapsing the row.
  assert.equal(stripFillWidth(0, 300, 1820), 0)
  assert.equal(stripFillWidth(310, 300, 1820), 0)
  assert.equal(stripFillWidth(500, 300, 1820), 0, 'room below the minimum falls back')
  assert.equal(stripFillWidth(600, 300, 1820), 288, 'just past the minimum the measured room wins')
  // Degenerate geometry never yields a width.
  assert.equal(stripFillWidth(NaN as unknown as number, 300, 1820), 0)
  assert.equal(stripFillWidth(1901, NaN as unknown as number, 1820), 0)
  assert.equal(stripFillWidth(1901, 300, 0), 1589)
  // The reserve keeps a minimum slice of the header for the host's own controls.
  assert.equal(stripFillWidth(1901, 300, 1820, 220, 100), 1589, 'reserve above the limit does not bind')
  assert.equal(stripFillWidth(1901, 300, 1000, 220, 100), 900, 'reserve clamps the row before the header edge')
  assert.equal(stripFillWidth(1500, 300, 1000, 220, 100), 900, 'reserve clamp wins over the measured limit')
})

test('the tab list persists and notifies subscribers', () => {
  const seen: string[][] = []
  const off = subscribeTabs(() => seen.push(tabsSnapshot()))
  saveTabs(['b', 'a', 'b'])
  assert.deepEqual(tabsSnapshot(), ['b', 'a'], 'duplicates collapse before persisting')
  assert.equal(seen.length, 1, 'one change, one notification')
  saveTabs(['b', 'a'])
  assert.equal(seen.length, 1, 'an unchanged list does not notify')
  saveTabs([])
  assert.equal(seen.length, 2)
  off()
  saveTabs(['c'])
  assert.equal(seen.length, 2, 'unsubscribed listeners stay quiet')
  assert.deepEqual(tabsSnapshot(), ['c'])
})

test('moveTab reorders a dragged tab into the target slot', () => {
  // A one-step move must actually move: this is the case that regressed.
  assert.deepEqual(moveTab(['a', 'b'], 'a', 'b'), ['b', 'a'])
  assert.deepEqual(moveTab(['a', 'b', 'c'], 'a', 'c'), ['b', 'c', 'a'], 'dragged right lands in the target slot')
  assert.deepEqual(moveTab(['a', 'b', 'c'], 'c', 'a'), ['c', 'a', 'b'], 'dragged left lands in the target slot')
  assert.deepEqual(moveTab(['a', 'b', 'c'], 'b', 'c'), ['a', 'c', 'b'])
  assert.deepEqual(moveTab(['a', 'b'], 'a', 'b').length, 2, 'nothing is ever lost')
  assert.deepEqual(moveTab(['a'], 'x', 'a'), ['a'], 'unknown ids leave the list untouched')
})

test('the previous page survives a strip remount, so a switch takes over a tab', () => {
  // The strip remounts on a Workspace switch (the conversation header follows
  // the fresh session), so the previous page cannot live in a component ref:
  // that was the bug — the landing reported "no previous page" and appended a
  // chip instead of replacing the one on screen.
  reportSyncedSession('page-a')
  markWorkspaceSwitch()
  const previous = reportSyncedSession('page-b')
  assert.equal(previous, 'page-a', 'the previous page comes from module state')

  const landing = reconcileTabs(['page-a'], 'page-b', previous, {
    isBlank: () => true,
    workspaceSwitch: takeWorkspaceSwitch(),
  })
  assert.deepEqual(landing, ['page-b'], 'the switch replaces the page in place')

  // A snapshot without a main view must not erase the last page.
  assert.equal(reportSyncedSession(null), 'page-b')
  assert.equal(reportSyncedSession('page-c'), 'page-b')
})

