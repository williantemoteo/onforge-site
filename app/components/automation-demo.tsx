'use client';
import { useState } from 'react';
import { MessageCircle, RotateCcw, UserRound } from 'lucide-react';
type Choice = 'servicos' | 'horarios' | 'pessoa';
const replies: Record<Choice, { label: string; response: string }> = {
  servicos: { label: 'Quais serviços vocês oferecem?', response: 'Neste exemplo: corte, barba e corte + barba. Qual deles você procura? A equipe pode te ajudar com os detalhes.' },
  horarios: { label: 'Quero saber sobre horários', response: 'Para consultar horários, me diga o serviço e o dia de sua preferência. Uma pessoa da equipe confirma a disponibilidade antes de agendar.' },
  pessoa: { label: 'Quero falar com uma pessoa', response: 'Tudo bem! Neste fluxo, a conversa é encaminhada para a equipe, com o contexto do que você precisa. O retorno depende do horário de atendimento.' },
};
export function AutomationDemo() {
  const [choice, setChoice] = useState<Choice | null>(null);
  return <div className="chat-demo"><div className="chat-header"><span className="chat-avatar"><MessageCircle size={23} /></span><div><strong>Atendimento de exemplo</strong><span>Simulação interativa · dados fictícios</span></div></div><div className="chat-messages" aria-live="polite" aria-atomic="true"><p className="chat-bubble customer">Olá! Gostaria de saber mais.</p><p className="chat-bubble business">Olá! Boas-vindas. Como podemos ajudar você hoje?</p>{choice && <><p className="chat-bubble customer">{replies[choice].label}</p><p className="chat-bubble business">{replies[choice].response}</p></>}</div><div className="chat-choices" aria-label="Experimente uma opção de atendimento">{(Object.keys(replies) as Choice[]).map(key => <button key={key} type="button" aria-pressed={choice === key} onClick={() => setChoice(key)}>{key === 'pessoa' && <UserRound size={16} />}{key === 'servicos' ? 'Ver serviços' : key === 'horarios' ? 'Consultar horários' : 'Falar com uma pessoa'}</button>)}</div><div className="chat-bottom"><span>Nenhuma mensagem real é enviada.</span><button type="button" onClick={() => setChoice(null)} aria-label="Reiniciar demonstração"><RotateCcw size={15} /> Reiniciar</button></div></div>;
}
