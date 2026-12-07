import Link from 'next/link';
import { ClinicDemo } from '../../components/clinic-demo';

export const metadata = { title: 'Prévia da demonstração administrativa', robots: { index: false, follow: false } };

export default function ClinicPreview() {
  return <main className="container clinic-preview"><Link className="text-link" href="/">← Voltar à OnForge.dev</Link><p className="eyebrow">DEMONSTRAÇÃO COM INTELIGÊNCIA ARTIFICIAL</p><h1>Um atendimento fictício.<br />Uma conversa simples.</h1><p>Experimente o atendimento administrativo da Clínica Aurora: serviços, horários e coleta de preferências. Use somente dados fictícios. Se a demonstração estiver indisponível, converse com a OnForge pelo WhatsApp.</p><ClinicDemo /><p>Clínica Aurora é um exemplo fictício. Nenhum agendamento, envio de mensagem ou encaminhamento humano é realizado.</p></main>;
}
