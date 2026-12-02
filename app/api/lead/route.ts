// The public website uses WhatsApp. Keep this endpoint safe for existing integrations.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const input: unknown = await request.json();
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid body');
    body = input as Record<string, unknown>;
  } catch { return Response.json({ error: 'Envie um JSON válido.' }, { status: 400 }); }
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const challenge = typeof body.challenge === 'string' ? body.challenge.trim() : '';
  if (!name || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[+\d\s().-]+$/.test(phone) || phone.replace(/\D/g, '').length < 10 || phone.replace(/\D/g, '').length > 15 || company.length > 160 || challenge.length > 2000) return Response.json({ error: 'Confira nome, e-mail e WhatsApp.' }, { status: 400 });
  const webhook = process.env.N8N_WEBHOOK_URL;
  if (!webhook) return Response.json({ error: 'O formulário está indisponível. Entre em contato pelo WhatsApp.' }, { status: 503 });
  try {
    const url = new URL(webhook);
    if (url.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' && url.protocol === 'http:')) throw new Error('Invalid webhook URL');
    const delivery = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, phone, company, challenge, source: 'Site OnForge.dev', city: 'Aracaju', createdAt: new Date().toISOString() }), signal: AbortSignal.timeout(10000), redirect: 'error', cache: 'no-store' });
    if (!delivery.ok) return Response.json({ error: 'Não foi possível confirmar a entrega. Fale conosco pelo WhatsApp.' }, { status: 502 });
    return Response.json({ success: true, message: 'Contato entregue com sucesso.' });
  } catch { return Response.json({ error: 'Não foi possível confirmar a entrega. Fale conosco pelo WhatsApp.' }, { status: 502 }); }
}
