import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeWorks } from '../api/aporia-research.mjs';

const good = { id: 'https://openalex.org/W123', display_name: 'Synthetic paper', doi: 'https://doi.org/10.1234/example', publication_year: 2020, type: 'article' };
test('normalizes synthetic records, rejects malformed entries and deduplicates IDs', () => {
  assert.deepEqual(normalizeWorks([null, {}, good, good, { ...good, id: 'https://evil.test/W1' }, { ...good, id: 'https://openalex.org/W2', display_name: '' }]),
    [{ id: good.id, title: good.display_name, doi: good.doi, year: 2020, type: 'article' }]);
  assert.deepEqual(normalizeWorks([]), []);
  assert.equal(normalizeWorks([{ ...good, doi: 'javascript:alert(1)', publication_year: '2020' }])[0].doi, null);
});

test('provider scenarios use mocked responses and avoid caching failures', async (t) => {
  const oldFetch = globalThis.fetch, oldKey = process.env.OPENALEX_API_KEY;
  t.after(() => { globalThis.fetch = oldFetch; if (oldKey === undefined) delete process.env.OPENALEX_API_KEY; else process.env.OPENALEX_API_KEY = oldKey; });
  process.env.OPENALEX_API_KEY = 'synthetic-test-key';
  const { default: handler } = await import('../api/aporia-research.mjs?mock-tests');
  async function call(territory = 'ecology', method = 'GET') {
    const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(s) { this.code = s; return this; }, json(b) { this.body = b; return this; } };
    await handler({ method, query: { territory } }, res); return res;
  }
  for (const code of [401, 403, 429, 500]) {
    globalThis.fetch = async () => ({ ok: false, status: code });
    const result = await call(); assert.equal(result.code, code === 429 ? 429 : 502); assert.equal(result.headers['Cache-Control'], 'no-store');
    assert.doesNotMatch(JSON.stringify(result.body), /synthetic-test-key/);
  }
  globalThis.fetch = async () => { throw Object.assign(new Error('timeout'), { name: 'TimeoutError' }); };
  assert.equal((await call()).code, 502);
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ results: null }) });
  assert.equal((await call()).code, 502);
  globalThis.fetch = async (url, options) => {
    assert.equal(url.origin, 'https://api.openalex.org'); assert.equal(options.headers.Authorization, 'Bearer synthetic-test-key'); assert.ok(options.signal);
    return { ok: true, json: async () => ({ results: [good, good, null] }) };
  };
  let response = await call(); assert.equal(response.code, 200); assert.equal(response.body.works.length, 1);
  globalThis.fetch = async () => { throw Error('cache miss'); };
  assert.equal((await call()).code, 200);
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ results: [] }) });
  response = await call('control'); assert.deepEqual(response.body.works, []);
  assert.equal((await call('unknown')).code, 400); assert.equal((await call('ecology', 'POST')).code, 405);
  delete process.env.OPENALEX_API_KEY; assert.equal((await call()).code, 503);
});
