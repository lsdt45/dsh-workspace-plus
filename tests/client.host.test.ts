import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { openSessionDirectory } from '../src/client/host.ts'

const originalFetch = globalThis.fetch

afterEach(() => {
  globalThis.fetch = originalFetch
})

test('openSessionDirectory uses DSH 0.4+ open-in-app endpoints when available', async () => {
  const calls: Array<{ url: string; method: string; body?: any }> = []
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    const method = init?.method || 'GET'
    const body = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined
    calls.push({ url: String(url), method, body })
    if (String(url) === '/open-in-app/apps') {
      return new Response(JSON.stringify({ apps: ['vscode', 'explorer'] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    }
    if (String(url) === '/open-in-app/open') {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    }
    throw new Error('unexpected fetch: ' + url)
  }) as typeof fetch

  await openSessionDirectory('F:\\repo\\demo')
  assert.deepEqual(calls, [
    { url: '/open-in-app/apps', method: 'GET', body: undefined },
    { url: '/open-in-app/open', method: 'POST', body: { app: 'explorer', path: 'F:\\repo\\demo' } },
  ])
})

test('openSessionDirectory falls back to legacy openWorkspacePath on 404', async () => {
  const calls: Array<{ url: string; method: string }> = []
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), method: init?.method || 'GET' })
    if (String(url) === '/open-in-app/apps') {
      return new Response('not found', { status: 404 })
    }
    if (String(url) === '/api/session/openWorkspacePath') {
      return new Response(JSON.stringify({ result: { ok: true, value: { opened: true } } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    }
    throw new Error('unexpected fetch: ' + url)
  }) as typeof fetch

  await openSessionDirectory('/tmp/demo')
  assert.deepEqual(calls, [
    { url: '/open-in-app/apps', method: 'GET' },
    { url: '/api/session/openWorkspacePath', method: 'POST' },
  ])
})

test('openSessionDirectory falls back on non-JSON SPA response', async () => {
  const calls: string[] = []
  globalThis.fetch = (async (url: string | URL | Request) => {
    calls.push(String(url))
    if (String(url) === '/open-in-app/apps') {
      return new Response('<!doctype html><html></html>', { status: 200, headers: { 'content-type': 'text/html' } })
    }
    return new Response(JSON.stringify({ result: { ok: true, value: { opened: true } } }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }) as typeof fetch

  await openSessionDirectory('/tmp/demo')
  assert.deepEqual(calls, ['/open-in-app/apps', '/api/session/openWorkspacePath'])
})

test('openSessionDirectory reports when no file manager app is available', async () => {
  globalThis.fetch = (async () => new Response(JSON.stringify({ apps: ['vscode'] }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  })) as typeof fetch

  await assert.rejects(() => openSessionDirectory('/tmp/demo'), /No system file manager available/)
})
