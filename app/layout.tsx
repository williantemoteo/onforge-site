import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://onforge-site.vercel.app'),
  title: { default: 'OnForge.dev | Sites e automações para pequenos negócios', template: '%s | OnForge.dev' },
  description: 'Sites, landing pages e propostas de automação de atendimento para pequenos negócios. Conheça as demonstrações da OnForge.dev, de Aracaju/SE, e converse pelo WhatsApp.',
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'OnForge.dev', title: 'Seu negócio bem apresentado no digital | OnForge.dev', description: 'Sites, landing pages e automações de atendimento. Explore as demonstrações e peça uma proposta.', images: [{ url: '/images/site-negocio.jpg', alt: 'OnForge.dev — soluções digitais para pequenos negócios' }] },
  twitter: { card: 'summary_large_image' }, icons: { icon: '/icon.svg' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR"><body>{children}</body></html>; }
