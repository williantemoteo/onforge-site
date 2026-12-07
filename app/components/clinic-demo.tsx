'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

type Message = { role: 'assistant' | 'user'; text: string };
const welcome: Message = { role: 'assistant', text: 'Olá! Esta é uma demonstração da Clínica Aurora, uma clínica fictícia. Use somente dados fictícios. O atendimento é administrativo: serviços, horários e preferências de agendamento. Nenhuma consulta será marcada e nenhuma pessoa será acionada.' };

export function ClinicDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const bottom = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);
  const sessionId = useRef<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { bottom.current?.scrollIntoView({ block: 'nearest' }); }, [messages, busy, error]);
  useEffect(() => () => { abort.current?.abort(); document.body.style.overflow = ''; }, []);

  function open() { document.body.style.overflow = 'hidden'; dialog.current?.showModal(); input.current?.focus(); }
  function close() { dialog.current?.close(); launcher.current?.focus(); }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || busy || unavailable || messages.length >= 17) return;
    setMessages(previous => [...previous, { role: 'user', text }]);
    setDraft(''); setBusy(true); setError('');
    const controller = new AbortController(); abort.current = controller;
    const timer = setTimeout(() => controller.abort(), 28000);
    sessionId.current ??= crypto.randomUUID();
    try {
      const response = await fetch('/api/demo/clinica', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, sessionId: sessionId.current }), signal: controller.signal });
      const data: unknown = await response.json();
      if (!response.ok || !data || typeof data !== 'object' || !('reply' in data) || typeof data.reply !== 'string' || !data.reply.trim() || data.reply.length > 2000) throw new Error('Unavailable');
      setMessages(previous => [...previous, { role: 'assistant', text: data.reply as string }]);
    } catch {
      setUnavailable(true);
      setError('A demonstração está indisponível no momento. Nada foi agendado ou enviado. Você pode conversar com a OnForge pelo WhatsApp.');
    } finally { clearTimeout(timer); setBusy(false); abort.current = null; }
  }

  return <>
    <button ref={launcher} className="button clinic-launch" onClick={open} aria-haspopup="dialog"><MessageCircle size={19} aria-hidden="true" />Testar demonstração</button>
    <dialog ref={dialog} className="clinic-dialog" aria-labelledby="clinic-title" aria-describedby="clinic-notice" onClick={event => { if (event.target === dialog.current) close(); }} onClose={() => { document.body.style.overflow = ''; launcher.current?.focus(); }}>
      <div className="clinic-shell">
        <header className="clinic-header"><div><span className="clinic-label">DEMONSTRAÇÃO · CLÍNICA FICTÍCIA</span><h2 id="clinic-title">Clínica Aurora</h2></div><button type="button" onClick={close} aria-label="Fechar demonstração"><X size={22} /></button></header>
        <p className="clinic-notice" id="clinic-notice">Use dados fictícios. Processado por n8n e OpenAI. Sem orientação clínica ou agendamento real.</p>
        <div className="clinic-messages" role="log" aria-label="Conversa da demonstração" aria-live="polite" aria-relevant="additions text">{messages.map((message, index) => <p className={`clinic-message clinic-${message.role}`} key={index}><span className="clinic-sender">{message.role === 'user' ? 'Você' : 'Recepção fictícia'}</span>{message.text}</p>)}{busy && <p role="status">Aguardando resposta…</p>}{error && <p className="clinic-error" role="alert">{error}</p>}<div ref={bottom} /></div>
        <form className="clinic-form" onSubmit={send}><label htmlFor="clinic-message">Sua mensagem fictícia</label><div><textarea id="clinic-message" ref={input} value={draft} onChange={event => setDraft(event.target.value)} onKeyDown={event => {
          if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }
        }} maxLength={600} rows={2} placeholder="Ex.: quais são os serviços fictícios?" disabled={busy || unavailable || messages.length >= 17} /><button className="button" type="submit" aria-label="Enviar mensagem fictícia" disabled={!draft.trim() || busy || unavailable || messages.length >= 17}><Send size={18} aria-hidden="true" /></button></div><span>{draft.length}/600 caracteres{messages.length >= 17 ? ' · Limite desta conversa atingido.' : ''}</span></form>
        <footer className="clinic-footer"><a href="https://wa.me/5579999772429" target="_blank" rel="noopener noreferrer">Falar com a OnForge no WhatsApp</a><span>Você abre o WhatsApp e envia sua mensagem.</span></footer>
      </div>
    </dialog>
  </>;
}
