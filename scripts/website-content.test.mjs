import test from 'node:test';
import assert from 'node:assert/strict';
import { loadWebsiteContent } from '../src/lib/websiteContent.js';

const env = { WEBSITE_CONTENT_API_URL: 'https://crm.example/api/website-content/public', WEBSITE_CONTENT_READ_TOKEN: 'a'.repeat(40) };

test('unconfigured site retains approved local content', async () => {
  const data = await loadWebsiteContent({ env: {}, fetcher: () => { throw Error('unexpected network'); } });
  assert.ok(data.publications.length);
  assert.ok(data.posters.length);
});
test('configured empty feed stays empty after unpublishing', async () => {
  const data = await loadWebsiteContent({ env, fetcher: async (url, options) => {
    assert.equal(options.cache, 'no-store');
    assert.equal(options.headers.Authorization, `Bearer ${env.WEBSITE_CONTENT_READ_TOKEN}`);
    return Response.json({ version: 1, items: [] });
  } });
  assert.deepEqual(data.publications, []);
  assert.deepEqual(data.posters, []);
  assert.deepEqual(data.events, []);
  assert.equal(data.live, true);
});
test('feed maps articles, notices and events without leaking tokens', async () => {
  const items = [{ kind: 'article', slug: 'new' }, { kind: 'announcement' }, { kind: 'event', startsAt: '2026-11-15T20:00:00Z' }];
  const data = await loadWebsiteContent({ env, fetcher: async () => Response.json({ version: 1, items }) });
  assert.equal(data.publications.length, 1);
  assert.equal(data.posters.length, 2);
  assert.equal(data.events.length, 1);
  assert.ok(!JSON.stringify(data).includes(env.WEBSITE_CONTENT_READ_TOKEN));
});
test('feed failures do not resurrect unpublished records', async () => {
  await assert.rejects(loadWebsiteContent({ env, fetcher: async () => new Response('', { status: 503 }) }));
  await assert.rejects(loadWebsiteContent({ env: { ...env, WEBSITE_CONTENT_READ_TOKEN: '' } }));
});