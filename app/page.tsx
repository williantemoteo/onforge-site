import Image from 'next/image';
import Link from 'next/link';
import { Check, Globe2, MessageCircle, MonitorSmartphone, Workflow } from 'lucide-react';
import { Navigation } from './components/navigation';
import { ForgeMark } from './components/brand';
import { INSTAGRAM_URL, whatsappLink } from './lib/contact';
import { ClinicDemo } from './components/clinic-demo';

const services = [
  { icon: Globe2, title: 'Sites para o seu negócio', text: 'Apresente seus serviços e as informações que o cliente precisa em um endereço fácil de compartilhar.', image: '/images/site-negocio.jpg', alt: 'Tablet com apresentação digital em um balcão de barbearia — imagem ilustrativa' },
  { icon: MonitorSmartphone, title: 'Landing pages', text: 'Uma página focada na sua oferta, com um caminho direto para pedir informações e orçamento pelo WhatsApp.', image: '/images/landing-produto.jpg', alt: 'Página de produto em um notebook ao lado de cerâmicas — imagem ilustrativa' },
  { icon: Workflow, title: 'Automação de atendimento', text: 'Estudamos fluxos para dúvidas frequentes, organização do primeiro contato e encaminhamento à sua equipe.', image: '/images/atendimento-negocio.jpg', alt: 'Celular e agenda em uma recepção — imagem ilustrativa' },
];

function ContactButton() {
  return <a className="button" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" />Pedir orçamento pelo WhatsApp</a>;
}

export default function Home() {
  return <><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Navigation /><main id="conteudo">
    <section className="hero container hero-compact">
      <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" /> ONFORGE.DEV · ARACAJU/SE</p><h1>Sites e automações de atendimento para <span>pequenos negócios.</span></h1><p className="hero-description">Apresente bem o seu negócio e facilite o contato com seus clientes. Criamos sites e landing pages e avaliamos automações para a sua rotina.</p><div className="hero-actions"><ContactButton /><a className="text-link" href="#servicos">Conhecer as soluções</a></div><div className="clinic-invitation"><ClinicDemo /><span>Converse com a IA de uma clínica fictícia.</span></div><div className="hero-notes"><span><Check size={16} /> Pensado para o celular</span><span><Check size={16} /> Atendimento direto</span></div></div>
      <div className="hero-photo"><Image src="/images/site-negocio.jpg" alt="Uma apresentação digital em um ambiente de pequeno negócio — imagem ilustrativa" fill sizes="(max-width: 760px) 100vw, 50vw" preload quality={75} /></div>
    </section>
    <section className="section container compact-services" id="servicos"><div className="section-heading"><div><p className="eyebrow">O QUE PODEMOS FAZER POR VOCÊ</p><h2>Soluções simples.<br /><span>Presença profissional.</span></h2></div><p>Escolhemos a solução a partir do que o seu negócio precisa resolver.</p></div><div className="services-grid">{services.map(service => <article className="service-card" key={service.title}><div className="service-image"><Image src={service.image} alt={service.alt} fill sizes="(max-width: 760px) 100vw, 33vw" quality={75} /></div><div className="service-content"><service.icon className="service-icon" size={24} aria-hidden="true" /><h3>{service.title}</h3><p>{service.text}</p></div></article>)}</div><p className="section-note">Automações são avaliadas caso a caso. Integrações, limites e custos são definidos antes da implantação.</p></section>
    <section className="compact-process" id="como-funciona"><div className="container"><div><p className="eyebrow">DO SEU JEITO, SEM COMPLICAR</p><h2>Você conta a ideia.<br /><span>A gente constrói com você.</span></h2></div><div className="compact-steps"><div><h3>Uma conversa</h3><p>Entendemos sua necessidade e o que você já tem.</p></div><div><h3>Uma proposta clara</h3><p>Combinamos entrega, prazo, revisões e investimento.</p></div><div><h3>Construção e publicação</h3><p>Você acompanha, aprova e recebe as orientações de uso.</p></div></div></div></section>
    <section className="contact-section container" id="contato"><div className="contact-panel"><p className="eyebrow">VAMOS CONVERSAR?</p><h2>Seu próximo passo<br />começa aqui.</h2><p>Conte o que seu negócio precisa e vamos avaliar uma solução que faça sentido para você.</p><ContactButton /><span className="contact-phone">WhatsApp: (79) 99977-2429</span></div></section>
  </main><footer className="site-footer container"><Link className="brand" href="/" aria-label="OnForge.dev — início"><ForgeMark /><span>OnForge<span className="brand-dev">.dev</span></span></Link><p>Aracaju, Sergipe · © {new Date().getFullYear()} OnForge.dev</p><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram @onforge.dev</a></footer></>;
}
