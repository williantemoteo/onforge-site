import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { POST } from '../app/api/demo/clinica/route.ts';

const workflow = JSON.parse(readFileSync(new URL('../docs/n8n/clinica-aurora.exportado.json', import.meta.url), 'utf8'));
const run = (name, data, quota = {}, now = Date.parse('2026-12-07T12:00:00Z')) => vm.runInNewContext(`(function(){${workflow.nodes.find(n => n.name === name).parameters.jsCode}})()`, { $input: { first: () => ({ json: data }) }, $getWorkflowStaticData: () => quota, Date: class extends Date { static now() { return now; } } })[0].json;
test('n8n guards empty, oversized, clinical and personal-data messages before AI', () => {
  for (const chatInput of ['', ' '.repeat(5), 'a'.repeat(601), 'Qual medicamento para febre?', 'Meu CPF é 000.000.000-00', 'ficticio@example.com']) assert.equal(run('Validar mensagem', { chatInput }).allowed, false);
  assert.equal(run('Validar mensagem', { chatInput: 'Qual horário fictício?' }).allowed, true);
});
test('human handoff is a link and never claims that someone was contacted', () => {
  const result = run('Validar mensagem', { chatInput: 'Quero falar com humano' });
  assert.equal(result.allowed, false); assert.match(result.output, /Nenhuma pessoa foi acionada/); assert.match(result.output, /5579999772429/);
});
test('workflow stops model requests once the shared test counter is exhausted', () => {
  const quota = { demoCalls: 49 };
  assert.equal(run('Validar mensagem', { chatInput: 'Horários fictícios?' }, quota).allowed, true);
  assert.equal(quota.demoCalls, 50);
  const blocked = run('Validar mensagem', { chatInput: 'Horários fictícios?' }, quota);
  assert.equal(blocked.allowed, false); assert.match(blocked.output, /limite de teste/);
  assert.equal(run('Validar mensagem', { chatInput: 'Horários?' }, {}, Date.parse('2026-12-14T03:00:00Z')).allowed, false);
});
test('model error or malformed output returns a safe unavailable response', () => {
  for (const input of [{ error: 'credential missing' }, { output: '' }, { output: {} }, { output: 'a'.repeat(2001) }]) {
    const result = run('Resposta segura', input); assert.equal(result.unavailable, true); assert.match(result.output, /Nada foi agendado ou enviado/);
  }
});
const sessionId = '674436db-5e60-49dc-bac6-4a632b2c0fab';
const payload = (message = 'Olá fictício') => JSON.stringify({ message, sessionId });
const request = (body, extra = {}) => new Request('https://onforge-site.vercel.app/api/demo/clinica', { method: 'POST', headers: { origin: 'https://onforge-site.vercel.app', 'content-type': 'application/json', ...extra }, body });
test('site fails closed with no upstream calls while AI is disabled', async () => {
  const originalFetch = globalThis.fetch; let calls = 0; globalThis.fetch = async () => { calls++; throw new Error('must not call upstream'); };
  try { const response = await POST(request(payload())); assert.equal(response.status, 503); assert.equal(response.headers.get('cache-control'), 'no-store'); assert.equal(calls, 0); } finally { globalThis.fetch = originalFetch; }
});
test('authenticated transport sends only a fictitious message and pseudonymous session, and handles failures', async () => {
  const originalFetch = globalThis.fetch;
  const originalNow = Date.now;
  Date.now = () => Date.parse('2026-12-07T12:00:00Z');
  const keys = ['N8N_DEMO_ENABLED', 'N8N_DEMO_URL', 'N8N_DEMO_USERNAME', 'N8N_DEMO_PASSWORD'];
  const previous = keys.map(key => process.env[key]);
  Object.assign(process.env, { N8N_DEMO_ENABLED: 'true', N8N_DEMO_URL: 'https://onforge.app.n8n.cloud/webhook/00000000-0000-4000-8000-000000000000/chat', N8N_DEMO_USERNAME: 'test-user', N8N_DEMO_PASSWORD: 'fake-test-value' });
  try {
    let sent;
    globalThis.fetch = async (_url, init) => { sent = init; return Response.json({ output: 'Serviços fictícios disponíveis.' }); };
    const response = await POST(request(payload(), { 'x-vercel-forwarded-for': '192.0.2.1' }));
    assert.equal(response.status, 200); assert.equal((await response.json()).reply, 'Serviços fictícios disponíveis.');
    assert.match(sent.headers.Authorization, /^Basic /); const body = JSON.parse(sent.body);
    assert.equal(body.action, 'sendMessage'); assert.equal(body.chatInput, 'Olá fictício'); assert.notEqual(body.sessionId, sessionId); assert.equal(body.sessionId.length, 64);
    globalThis.fetch = async () => Response.json({ unavailable: true, output: 'indisponível' }); assert.equal((await POST(request(payload(), { 'x-vercel-forwarded-for': '192.0.2.2' }))).status, 503);
    globalThis.fetch = async () => new Response('not json'); assert.equal((await POST(request(payload(), { 'x-vercel-forwarded-for': '192.0.2.3' }))).status, 503);
    globalThis.fetch = async () => { throw new Error('timeout'); }; assert.equal((await POST(request(payload(), { 'x-vercel-forwarded-for': '192.0.2.4' }))).status, 503);
    process.env.N8N_DEMO_URL = 'https://other.example/chat'; let called = false; globalThis.fetch = async () => { called = true; }; assert.equal((await POST(request(payload()))).status, 503); assert.equal(called, false);
  } finally { globalThis.fetch = originalFetch; Date.now = originalNow; keys.forEach((key, i) => { if (previous[i] === undefined) delete process.env[key]; else process.env[key] = previous[i]; }); }
});
test('site rejects foreign origins, invalid payloads and streamed oversized bodies', async () => {
  assert.equal((await POST(request('{}', { origin: 'https://other.example' }))).status, 403);
  assert.equal((await POST(request('{}', { 'content-type': 'text/plain' }))).status, 415);
  for (const body of ['{', '{}', JSON.stringify({ message: '  ' }), JSON.stringify({ message: 'a'.repeat(601) })]) assert.equal((await POST(request(body))).status, 400);
  assert.equal((await POST(request('a'.repeat(4097)))).status, 413);
});
