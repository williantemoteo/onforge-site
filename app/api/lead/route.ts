import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, challenge } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Nome, E-mail e WhatsApp são obrigatórios.' },
        { status: 400 }
      );
    }

    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;

    if (n8nWebhookUrl) {
      await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...body,
          source: 'Landing Page OnForge',
          city: 'Aracaju',
          createdAt: new Date().toISOString(),
        }),
      });
    }

    return NextResponse.json({ success: true, message: 'Lead enviado para a Forja com sucesso!' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro interno ao processar lead.' },
      { status: 500 }
    );
  }
}
