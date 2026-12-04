import test from 'node:test';
import assert from 'node:assert/strict';
import { launches, launchpads, launchpad } from '../src/api/spacex.js';

test('Запросы к Launch Library 2, пагинация и HTTP 429', async t => {
    const urls = [];
    t.mock.method(globalThis, 'fetch', async url => {
        urls.push(url);
        if (url.pathname.endsWith('/launches/previous/')) {
            return { ok: true, json: async () => ({ results: [{ id: 'a', pad: { id: 1 } }] }) };
        }
        if (url.pathname.endsWith('/pads/')) {
            const first = url.searchParams.get('offset') === '0';
            return { ok: true, json: async () => ({ results: [{ id: first ? 1 : 2 }], next: first ? 'next' : null }) };
        }
        return { ok: false, status: 429 };
    });
    assert.equal((await launches())[0].id, 'a');
    assert.equal(urls[0].searchParams.get('lsp__id'), '121');
    assert.equal(urls[0].searchParams.get('mode'), 'normal');
    assert.deepEqual(await launchpads(), [{ id: 1 }, { id: 2 }]);
    assert.equal(urls[1].searchParams.get('agencies_ids'), '121');
    assert.equal(urls[2].searchParams.get('offset'), '1');
    await assert.rejects(launchpad(42), /лимит/);
});
