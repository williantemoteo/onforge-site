import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../app/api/lead/route.ts';

const originalFetch = globalThis.fetch;
const originalWebhook = process.env.N8N_WEBHOOK_URL;
const valid = { name: 'Pessoa de teste', email: 'teste@example.com', phone: '(79) 99999-9999', company: 'Negócio fictício', challenge: 'Solicitação de teste' };
function request(body = valid) { return new Request('http://localhost/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
afterEach(() => { globalThis.fetch = originalFetch; if (originalWebhook === undefined) delete process.env.N8N_WEBHOOK_URL; else process.env.N8N_WEBHOOK_URL = originalWebhook; });
test('missing configuration never reports success or sends data', async () => {
  delete process.env.N8N_WEBHOOK_URL;
  globalThis.fetch = async () => { throw new Error('Should not send'); };
  const result = await POST(request()); assert.equal(result.status, 503); assert.notEqual((await result.json()).success, true);
});
test('webhook errors are surfaced as failed delivery', async () => {
  process.env.N8N_WEBHOOK_URL = 'https://example.com/test-webhook'; globalThis.fetch = async () => new Response('failure', { status: 500 });
  const result = await POST(request()); assert.equal(result.status, 502); assert.notEqual((await result.json()).success, true);
});
test('network failures and timeouts never report success', async () => {
  process.env.N8N_WEBHOOK_URL = 'https://example.com/test-webhook'; globalThis.fetch = async () => { throw new DOMException('Timeout', 'TimeoutError'); };
  assert.equal((await POST(request())).status, 502);
});
test('successful delivery requires positive webhook acknowledgement', async () => {
  process.env.N8N_WEBHOOK_URL = 'https://example.com/test-webhook'; let payload;
  globalThis.fetch = async (_url, options) => { payload = JSON.parse(options.body); assert.equal(options.redirect, 'error'); assert.ok(options.signal); return new Response(null, { status: 204 }); };
  const result = await POST(request({ ...valid, name: '  Pessoa de teste  ', unexpected: 'must not forward' }));
  assert.equal(result.status, 200); assert.equal((await result.json()).success, true); assert.equal(payload.name, valid.name); assert.equal(payload.unexpected, undefined);
});
test('malformed JSON and invalid fields are rejected before delivery', async () => {
  assert.equal((await POST(new Request('http://localhost/api/lead', { method: 'POST', body: '{broken' }))).status, 400);
  for (const body of [null, [], { ...valid, name: [] }, { ...valid, email: 'bad' }, { ...valid, phone: '123' }, { ...valid, challenge: 'x'.repeat(2001) }]) assert.equal((await POST(request(body))).status, 400);
});
test('non-HTTP webhook URLs cannot be used', async () => {
  process.env.N8N_WEBHOOK_URL = 'file:///not-a-webhook'; globalThis.fetch = async () => { throw new Error('Should not send'); };
  assert.equal((await POST(request())).status, 502);
});
