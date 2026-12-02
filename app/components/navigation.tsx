'use client';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ForgeMark } from './brand';
import { whatsappLink } from '../lib/contact';
export function Navigation() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><nav className="container nav" aria-label="Navegação principal"><Link href="/" className="brand" aria-label="OnForge.dev — início" onClick={() => setOpen(false)}><ForgeMark /><span>OnForge<span className="brand-dev">.dev</span></span></Link><button className="menu-toggle" type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X size={23} /> : <Menu size={23} />}</button><div className={`nav-links ${open ? 'is-open' : ''}`} id="main-navigation" onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}><a href="#servicos" onClick={() => setOpen(false)}>Soluções</a><a href="#projetos" onClick={() => setOpen(false)}>Demonstrações</a><a href="#como-funciona" onClick={() => setOpen(false)}>Como funciona</a><a href={whatsappLink()} className="button button-small" target="_blank" rel="noopener noreferrer">Conversar sobre meu projeto</a></div></nav></header>;
}
