/**
 * Workspace-switch hook — the recorded intent that makes a switch take over the
 * current tab instead of opening one more.
 *
 * The unit under test is the wrapper installed on the shell's uiWorkspace
 * service: it must record the switch without changing what the call does, must
 * not record the shell's own "new session" (which reaches openWorkspace
 * indirectly), must survive the cordis traceable proxy the plugin receives, and
 * must restore the service when the plugin is disposed.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { installWorkspaceSwitchHook } from '../src/client/workspace-switch.ts'
import { clearWorkspaceSwitch, takeWorkspaceSwitch } from '../src/client/tabs.ts'

const ORIGINAL = Symbol.for('cordis.original')

/**
 * Stand-in for the cordis traceable service proxy: every method read returns a
 * fresh wrapper bound to the target, and writes land on the target. That is what
 * makes identity checks against the received value useless.
 */
function traceable(target: any): any {
  return new Proxy(target, {
    get: (raw, prop, receiver) => {
      if (prop === ORIGINAL) return raw
      const value = Reflect.get(raw, prop, raw)
      return typeof value === 'function' ? value.bind(receiver) : value
    },
    set: (raw, prop, value) => Reflect.set(raw, prop, value),
  })
}

/** The shell's own startSession, which navigates through openWorkspace in DSH. */
function shellService() {
  const calls: Array<{ method: string; args: any[] }> = []
  const openWorkspace = (...args: any[]): string => {
    calls.push({ method: 'openWorkspace', args })
    return 'opened'
  }
  const raw: any = {
    openWorkspace,
    startSession: (...args: any[]): void => {
      calls.push({ method: 'startSession', args })
      openWorkspace('workspace-of-current')
    },
  }
  return { raw, service: traceable(raw), calls, openWorkspace }
}

test('a switch through openWorkspace records the intent exactly once', () => {
  clearWorkspaceSwitch()
  const { service } = shellService()
  const uninstall = installWorkspaceSwitchHook(service)
  try {
    assert.equal(takeWorkspaceSwitch(), false, 'nothing recorded before a switch')
    assert.equal(service.openWorkspace('ws-a'), 'opened', 'the wrapped call keeps its return value')
    assert.equal(takeWorkspaceSwitch(), true, 'the switch is recorded')
    assert.equal(takeWorkspaceSwitch(), false, 'and only for one landing')
  } finally {
    uninstall()
  }
})

test('the shell\'s own new session never records a switch', () => {
  clearWorkspaceSwitch()
  const { service, calls } = shellService()
  const uninstall = installWorkspaceSwitchHook(service)
  try {
    service.startSession()
    assert.equal(takeWorkspaceSwitch(), false, 'a new session revokes the recorded intent')
    assert.deepEqual(calls.map((call) => call.method), ['startSession', 'openWorkspace'], 'the new session still navigates')
  } finally {
    uninstall()
  }
})

test('the wrapper delegates arguments and rejections untouched', async () => {
  clearWorkspaceSwitch()
  const failure = new Error('connection failed')
  const raw: any = { openWorkspace: async (..._args: any[]) => { throw failure } }
  const uninstall = installWorkspaceSwitchHook(traceable(raw))
  try {
    await assert.rejects(raw.openWorkspace('ws-a', () => {}), failure)
    assert.equal(takeWorkspaceSwitch(), true, 'a failed switch still consumed the gesture')
  } finally {
    uninstall()
  }
})

test('uninstall restores prototype-hosted methods without leaving a shadow', () => {
  class HostService {
    calls = 0
    openWorkspace(): string { this.calls += 1; return 'opened' }
    startSession(): void {}
  }
  const service = new HostService()
  const uninstall = installWorkspaceSwitchHook(traceable(service))
  assert.ok(Object.hasOwn(service, 'openWorkspace'), 'the wrapper is an own property of the service')
  assert.equal(service.openWorkspace(), 'opened')
  uninstall()
  assert.ok(!Object.hasOwn(service, 'openWorkspace'), 'the wrapper is removed, not reassigned')
  assert.ok(!Object.hasOwn(service, 'startSession'), 'the new-session wrapper is removed too')
  assert.equal(service.calls, 1, 'the original method still runs')
  uninstall()
  assert.ok(!Object.hasOwn(service, 'startSession'), 'a second uninstall is harmless')
})

test('a host without openWorkspace installs nothing', () => {
  clearWorkspaceSwitch()
  const raw: any = { startSession: () => {} }
  const startSession = raw.startSession
  const uninstall = installWorkspaceSwitchHook(traceable(raw))
  uninstall()
  assert.equal(raw.startSession, startSession)
})

test('a real own method is restored, not deleted', () => {
  clearWorkspaceSwitch()
  const own = (..._args: any[]): string => 'own'
  const raw: any = { openWorkspace: own }
  const uninstall = installWorkspaceSwitchHook(traceable(raw))
  uninstall()
  assert.equal(raw.openWorkspace, own, 'an own method comes back as itself')
})

test('the intent expires so a superseded switch never takes a later tab', () => {
  clearWorkspaceSwitch()
  const { service } = shellService()
  const uninstall = installWorkspaceSwitchHook(service)
  const realNow = Date.now
  try {
    service.openWorkspace('ws-a')
    Date.now = () => realNow() + 60000
    assert.equal(takeWorkspaceSwitch(), false, 'a stale intent reads as no switch')
  } finally {
    Date.now = realNow
    uninstall()
  }
})
