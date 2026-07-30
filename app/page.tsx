'use client';

import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { ChevronRight, Code, Zap, Globe, Layers, CheckCircle2, Shield, ArrowRight } from 'lucide-react';
import { useState } from 'react';

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  challenge: string;
};

export default function Home() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const onSubmit = async (data: FormData) => {
    try {
      setSubmitStatus('idle');
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 overflow-hidden selection:bg-orange-500/30">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-orange-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Navigation */}
        <nav className="flex items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-orange-500" />
            <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-500">
              OnForge
            </span>
          </div>
          <a href="#contact" className="px-6 py-2 rounded-full bg-slate-900 border border-slate-700 hover:border-orange-500/50 hover:bg-slate-800 transition-all font-medium text-sm">
            Falar com Especialista
          </a>
        </nav>

        {/* Hero Section */}
        <section className="pt-20 pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium w-fit">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              Agência de Alta Performance em Aracaju
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Criamos <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Smart Sites</span> que Vendem
            </h1>
            <p className="text-lg text-slate-400 max-w-xl">
              Transforme sua presença digital com sites ultra-rápidos em Next.js e automações inteligentes usando n8n.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#contact" className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-semibold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-orange-500/25">
                Iniciar Projeto <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#features" className="px-8 py-4 rounded-xl glass-card hover:bg-slate-800/80 font-semibold flex items-center gap-2 transition-all">
                Ver Soluções
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-cyan-500/20 rounded-3xl blur-3xl -z-10" />
            <div className="glass-card p-2 rounded-3xl overflow-hidden aspect-square lg:aspect-auto">
              {/* Fallback to div if images don't exist yet, but user specified to use next/image */}
              <div className="relative w-full h-full min-h-[400px] bg-slate-800/50 rounded-2xl overflow-hidden flex items-center justify-center">
                <Image 
                  src="/images/hero-forge.png" 
                  alt="OnForge Dashboard" 
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-90 mix-blend-lighten"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features / Services */}
        <section id="features" className="py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Nossa <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Tecnologia</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto">O que nos torna a principal agência de desenvolvimento de Aracaju.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Code className="w-8 h-8 text-cyan-500" />,
                title: "Next.js & App Router",
                desc: "Construímos aplicações com a tecnologia mais moderna, garantindo SEO perfeito, carregamento instantâneo e performance máxima."
              },
              {
                icon: <Layers className="w-8 h-8 text-orange-500" />,
                title: "Design Glassmorphic",
                desc: "Interfaces exclusivas utilizando Tailwind CSS com efeitos premium que encantam seus usuários e passam credibilidade."
              },
              {
                icon: <Globe className="w-8 h-8 text-amber-500" />,
                title: "Automação com n8n",
                desc: "Integramos seu site com processos de negócios usando n8n, economizando horas de trabalho manual todos os dias."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-8 hover:border-slate-600 transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-800/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Showcases */}
        <section className="py-24 border-y border-slate-800/50">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 glass-card p-4 rounded-3xl"
            >
               <div className="relative w-full aspect-video bg-slate-800/50 rounded-2xl overflow-hidden">
                 <Image 
                  src="/images/smart-sites.png" 
                  alt="Smart Sites" 
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                 />
               </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 space-y-6"
            >
              <h2 className="text-3xl lg:text-4xl font-bold">Smart Sites Inteligentes</h2>
              <p className="text-slate-400 text-lg">
                Não fazemos apenas sites bonitos. Entregamos plataformas focadas em conversão, prontas para escalar com seu negócio.
              </p>
              <ul className="space-y-4">
                {['Métricas e Analytics Integrados', 'Otimização Técnica de SEO', 'Hospedagem em Edge Networks (Vercel)'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="w-6 h-6 text-cyan-500" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center mt-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl lg:text-4xl font-bold">Automações com n8n</h2>
              <p className="text-slate-400 text-lg">
                Seu site conectado diretamente aos seus processos. Captura de leads, CRM, mensagens automáticas e muito mais.
              </p>
              <ul className="space-y-4">
                {['Integração com WhatsApp e CRMs', 'Fluxos de trabalho personalizados', 'Economia de tempo e recursos'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="w-6 h-6 text-orange-500" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-4 rounded-3xl"
            >
               <div className="relative w-full aspect-video bg-slate-800/50 rounded-2xl overflow-hidden">
                 <Image 
                  src="/images/n8n-automation.png" 
                  alt="n8n Automations" 
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                 />
               </div>
            </motion.div>
          </div>
        </section>

        {/* Form Section */}
        <section id="contact" className="py-32">
          <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]" />
            
            <div className="relative z-10 text-center mb-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Pronto para forjar o <span className="text-orange-500">futuro</span>?</h2>
              <p className="text-slate-400">Preencha o formulário e nossa equipe em Aracaju entrará em contato.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 space-y-6 max-w-2xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 font-medium ml-1">Nome Completo *</label>
                  <input 
                    {...register("name", { required: true })}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-slate-600"
                    placeholder="João Silva"
                  />
                  {errors.name && <span className="text-orange-500 text-xs ml-1">Obrigatório</span>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 font-medium ml-1">E-mail *</label>
                  <input 
                    {...register("email", { required: true })}
                    type="email"
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-slate-600"
                    placeholder="joao@empresa.com"
                  />
                  {errors.email && <span className="text-orange-500 text-xs ml-1">Obrigatório</span>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 font-medium ml-1">WhatsApp *</label>
                  <input 
                    {...register("phone", { required: true })}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-slate-600"
                    placeholder="(79) 99999-9999"
                  />
                  {errors.phone && <span className="text-orange-500 text-xs ml-1">Obrigatório</span>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 font-medium ml-1">Empresa</label>
                  <input 
                    {...register("company")}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-slate-600"
                    placeholder="Nome da sua empresa"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-400 font-medium ml-1">Qual é o seu maior desafio hoje?</label>
                <textarea 
                  {...register("challenge")}
                  rows={4}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-slate-600 resize-none"
                  placeholder="Conte um pouco sobre o que você precisa..."
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 disabled:opacity-70"
              >
                {isSubmitting ? 'Enviando...' : (
                  <>Enviar Solicitação <ChevronRight className="w-5 h-5" /></>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-center text-sm mt-4">
                  Lead enviado para a Forja com sucesso! Nossa equipe entrará em contato em breve.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-center text-sm mt-4">
                  Ocorreu um erro ao enviar. Tente novamente mais tarde.
                </div>
              )}
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t border-slate-800/50 text-center text-slate-500 text-sm flex flex-col md:flex-row items-center justify-between">
          <p>© {new Date().getFullYear()} OnForge. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1 mt-4 md:mt-0">
            <Shield className="w-4 h-4 text-slate-600" /> Feito com excelência em Aracaju, SE
          </div>
        </footer>
      </div>
    </main>
  );
}
