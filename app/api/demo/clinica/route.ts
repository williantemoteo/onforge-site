import { createHmac } from 'node:crypto';

// Local throttles reduce bursts; the n8n trial/prepaid balance is the spending boundary.
// These counters are deliberately not described as distributed quotas.
const buckets = new Map<string, { count: number; until: number }>();
function consume(key: string, limit: number, window: number) {
  const now = Date.now();
  if (buckets.size > 5000) for (const [id, bucket] of buckets) if (bucket.until <= now) buckets.delete(id);
  if (buckets.size > 10000) return false;
  const bucket = buckets.get(key);
  if (!bucket || bucket.until <= now) { buckets.set(key, { count: 1, until: now + window }); return true; }
  if (bucket.count >= limit) return false;
  bucket.count++; return true;
}

export async function POST(request: Request) {
  const headers = { 'Cache-Control': 'no-store' };
  const offline = () => Response.json({ error: 'Demonstração indisponível. Fale com a OnForge pelo WhatsApp.', whatsapp: 'https://wa.me/5579999772429' }, { status: 503, headers });
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) return Response.json({ error: 'Origem inválida.' }, { status: 403, headers });
  if (!request.headers.get('content-type')?.startsWith('application/json')) return Response.json({ error: 'Envie JSON.' }, { status: 415, headers });
  // Read with a hard byte limit, even if Content-Length is omitted or incorrect.
  const reader = request.body?.getReader();
  if (!reader) return Response.json({ error: 'Envie uma mensagem.' }, { status: 400, headers });
  let size = 0;
  const chunks: Uint8Array[] = [];
  let message: string;
  let sessionId: string;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) { await reader.cancel(); return Response.json({ error: 'Mensagem muito longa.' }, { status: 413, headers }); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size); let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    const body: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!body || typeof body !== 'object' || !('message' in body) || typeof body.message !== 'string' || !body.message.trim() || body.message.trim().length > 600) throw new Error('Invalid input');
    if (!('sessionId' in body) || typeof body.sessionId !== 'string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(body.sessionId)) throw new Error('Invalid session');
    message = body.message.trim(); sessionId = body.sessionId;
  } catch { return Response.json({ error: 'Envie uma mensagem com até 600 caracteres.' }, { status: 400, headers }); }
  const username = process.env.N8N_DEMO_USERNAME;
  const password = process.env.N8N_DEMO_PASSWORD;
  const webhook = process.env.N8N_DEMO_URL;
  // Fixed expiration prevents an unnoticed future paid-plan upgrade from enabling this demo.
  if (process.env.N8N_DEMO_ENABLED !== 'true' || !username || !password || !webhook || Date.now() >= Date.parse('2026-12-14T02:59:59Z')) return offline();
  try {
    const url = new URL(webhook);
    if (url.protocol !== 'https:' || url.hostname !== 'onforge.app.n8n.cloud' || !/^\/webhook\/[a-f0-9-]+\/chat$/.test(url.pathname) || url.search || url.username || url.password) return offline();
    const ip = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'local';
    const identity = createHmac('sha256', password).update(ip).digest('hex');
    if (!consume(`minute:${identity}`, 6, 60000) || !consume(`hour:${identity}`, 12, 3600000) || !consume(`session:${identity}:${sessionId}`, 8, 3600000) || !consume('global', 100, 3600000)) return Response.json({ error: 'Limite da demonstração atingido. Fale com a OnForge pelo WhatsApp.' }, { status: 429, headers: { ...headers, 'Retry-After': '60' } });
    const upstream = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Basic ${Buffer.from(`${username}:${password}`).toString('base64')}` }, body: JSON.stringify({ action: 'sendMessage', chatInput: message, sessionId: createHmac('sha256', password).update(`${identity}:${sessionId}`).digest('hex') }), cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(25000) });
    if (!upstream.ok) return offline();
    const text = await upstream.text();
    if (text.length > 10000) return offline();
    const result: unknown = JSON.parse(text);
    const data = Array.isArray(result) && result.length === 1 ? result[0] : result;
    if (!data || typeof data !== 'object' || data.unavailable === true || typeof data.output !== 'string' || !data.output.trim() || data.output.length > 2000) return offline();
    return Response.json({ reply: data.output.trim(), demo: true }, { headers });
  } catch { return offline(); }
}
