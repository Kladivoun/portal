// (c) 2026 KeCl v1.14
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import worker, { Counter } from '../src/index.js';

const ORIGIN = 'https://web.example';
let env;
beforeEach(() => {
  const db = new Map();
  const counter = new Counter({ storage: { get: async k => db.get(k), put: async (k, v) => void db.set(k, v) } });
  env = { ALLOWED_ORIGIN: ORIGIN, COUNTER: { idFromName: n => n, get: () => ({ fetch: (u, o) => counter.fetch(new Request(u, o)) }) } };
});
const call = (method, path, origin = ORIGIN) => worker.fetch(new Request('https://w.example' + path, { method, headers: { Origin: origin } }), env);

test('hit přičítá, count jen čte', async () => {
  assert.deepEqual(await (await call('GET', '/count')).json(), { count: 0 });
  await call('POST', '/hit');
  const r = await call('POST', '/hit');
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), ORIGIN);
  assert.deepEqual(await r.json(), { count: 2 });
  assert.deepEqual(await (await call('GET', '/count')).json(), { count: 2 });
});
test('cizí web a neznámé adresy nepřičítají', async () => {
  assert.equal((await call('POST', '/hit', 'https://evil.example')).status, 403);
  assert.equal((await call('GET', '/hit')).status, 404);
  assert.deepEqual(await (await call('GET', '/count')).json(), { count: 0 });
});
