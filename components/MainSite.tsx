
import React from 'react';
import Header from './Header';
import Gallery from './Gallery';
import VideoSection from './VideoSection';
import { ExpertData } from '../types';
import { CheckCircle2, ShieldCheck, MapPin, Heart, ChevronRight, MessageCircle, Clock, Award, Star, Palette, Instagram } from 'lucide-react';

interface MainSiteProps {
  expert: ExpertData;
}

const MainSite: React.FC<MainSiteProps> = ({ expert }) => {
  return (
    <div className="min-h-screen pb-20 bg-black text-white selection:bg-emerald-500 selection:text-black">
      <Header />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
           <img src="https://i.imgur.com/02M241M.png" className="w-full h-full object-cover" alt="Bg Hero" />
           <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black"></div>
        </div>

        <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center">
          <div className="relative mb-10">
            <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full border-2 border-emerald-500/50 p-2 overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.2)]">
              <img src="https://i.imgur.com/02M241M.png" alt="Cecille Profile" className="w-full h-full object-cover rounded-full" />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-black px-6 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap">
              Artista Exclusiva
            </div>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-serif font-bold text-white mb-6 leading-[1.1]">
            Eu sou a Cecille. <br/>
            <span className="text-emerald-500">Sua história, minha arte.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            Especialista em realçar sua essência através de traços finos e técnica refinada. Tatuagens com propósito, feitas para durar e emocionar.
          </p>
          
          <a 
            href={expert.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-5 px-12 rounded-full transition-all btn-pulse text-lg shadow-[0_10px_40px_rgba(16,185,129,0.3)] inline-flex items-center gap-3"
          >
            <MessageCircle size={24} />
            Agendar consulta no WhatsApp
          </a>
          <p className="mt-4 text-zinc-500 text-xs font-bold uppercase tracking-widest">Sem compromisso</p>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <VideoSection />

      {/* 2. QUEM SOU EU */}
      <section id="sobre" className="py-24 px-6 bg-zinc-950 scroll-mt-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2 relative group">
            <div className="absolute -inset-4 bg-emerald-500/10 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all"></div>
            <img src="https://i.imgur.com/MWR6bSY.png" alt="Autoridade" className="relative rounded-[2.5rem] shadow-2xl border border-white/10" />
            <div className="absolute -bottom-6 -right-6 bg-black p-6 rounded-2xl border border-emerald-500/30 hidden sm:block">
              <span className="block text-4xl font-bold text-emerald-500">10+</span>
              <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest leading-none">Anos de Experiência</span>
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-8">
            <div className="space-y-4">
              <span className="text-emerald-500 text-xs font-black uppercase tracking-[0.4em]">Minha Essência</span>
              <h2 className="text-4xl font-serif font-bold text-white">Arte, Alma e o Traço Ideal</h2>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed">
              Minha missão vai além de pigmentar a pele. Eu busco capturar o significado por trás de cada escolha, garantindo que o resultado seja tão profundo quanto o motivo que te trouxe aqui. 
            </p>
            <div className="grid grid-cols-1 gap-4">
              {[
                "Método de cicatrização acelerada",
                "Desenhos 100% exclusivos para cada cliente",
                "Ambiente seguro e atendimento humanizado",
                "Foco absoluto em biossegurança"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="bg-emerald-500/20 text-emerald-500 p-2 rounded-lg">
                    <CheckCircle2 size={18} />
                  </div>
                  <span className="text-gray-200 font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. RESULTADOS REAIS */}
      <section id="prova" className="py-24 overflow-hidden scroll-mt-10 bg-black">
        <div className="max-w-6xl mx-auto text-center mb-16 px-6">
          <span className="text-emerald-500 text-xs font-black uppercase tracking-[0.4em] mb-4 block">Portfólio</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Trabalhos Realizados</h2>
          <div className="flex items-center justify-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-widest">
            <ChevronRight size={16} className="animate-bounce-x" />
            Arraste para o lado para explorar
          </div>
        </div>
        <Gallery type="results" />
        <p className="mt-8 text-center text-zinc-600 text-[10px] uppercase tracking-widest">
          Resultados podem variar de pessoa para pessoa
        </p>
      </section>

      {/* 4. DIFERENCIAIS */}
      <section id="metodo" className="py-24 px-6 bg-zinc-950 scroll-mt-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <ShieldCheck size={32} />, title: "Segurança Total", desc: "Protocolos rígidos de biossegurança e materiais premium." },
            { icon: <Palette size={32} />, title: "Arte Exclusiva", desc: "Nada de cópias. Cada projeto é desenhado do zero para você." },
            { icon: <Clock size={32} />, title: "Cicatrização", desc: "Orientações e acompanhamento pós-procedimento." },
            { icon: <Heart size={32} />, title: "Acolhimento", desc: "Um ambiente relaxante para sua primeira ou décima tattoo." },
          ].map((card, i) => (
            <div key={i} className="bg-black/40 p-8 rounded-[2rem] border border-white/5 hover:border-emerald-500/30 transition-all group">
              <div className="text-emerald-500 mb-6 transform group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. COMO FUNCIONA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-16">Como agendar sua arte</h2>
          <div className="space-y-12">
            {[
              { step: "01", title: "Primeiro Contato", desc: "No WhatsApp, conversamos sobre sua ideia, local e tamanho." },
              { step: "02", title: "Criação do Projeto", desc: "Eu desenvolvo um desenho exclusivo baseado na sua essência." },
              { step: "03", title: "Dia da Sessão", desc: "Transformamos a ideia em realidade em um ambiente seguro e acolhedor." }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 items-start">
                <span className="text-5xl font-black text-emerald-500/20 leading-none">{item.step}</span>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTEMUNHOS */}
      <section className="py-24 bg-zinc-950 overflow-hidden">
        <div className="text-center mb-16 px-6">
          <h2 className="text-3xl font-serif font-bold">O que dizem sobre mim</h2>
        </div>
        <Gallery type="testimonials" />
      </section>

      {/* MAIS FOTOS BASTIDORES */}
      <section className="py-24">
        <div className="text-center mb-12">
           <h2 className="text-3xl font-serif font-bold">Tatuadora de 💚</h2>
        </div>
        <Gallery type="lifestyle" />
      </section>

      {/* 6. LOCALIZAÇÃO */}
      <section id="local" className="py-24 px-6 bg-zinc-950 scroll-mt-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-1/3 space-y-6">
            <span className="text-emerald-500 text-xs font-black uppercase tracking-[0.4em]">Localização</span>
            <h2 className="text-4xl font-serif font-bold text-white">Onde nos encontrar</h2>
            <div className="space-y-4">
               <div className="flex gap-4 items-start">
                  <MapPin className="text-emerald-500 shrink-0" />
                  <p className="text-gray-400">Santos, SP - Brasil<br/>Endereço sob consulta no agendamento.</p>
               </div>
               <div className="flex gap-4 items-center">
                  <Award className="text-emerald-500 shrink-0" />
                  <p className="text-gray-400">Estúdio Privativo e Seguro</p>
               </div>
            </div>
            <a 
              href={expert.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-emerald-500 font-bold hover:underline"
            >
              <Instagram size={20} />
              Siga no Instagram
            </a>
          </div>
          <div className="w-full md:w-2/3 h-[400px] rounded-3xl overflow-hidden border border-white/10 grayscale">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116744.137063688!2d-46.39868628045145!3d-23.94582869999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce0340b04df3b1%3A0xc61971778f56f160!2sSantos%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* 7. CTA FINAL */}
      <section id="contato" className="py-24 px-6 text-center scroll-mt-10">
        <div className="max-w-4xl mx-auto space-y-10">
          <h2 className="text-4xl md:text-6xl font-serif font-bold">Pronta para eternizar <br/> sua próxima história?</h2>
          <p className="text-xl text-gray-400 font-light">
            O primeiro passo é uma conversa honesta e criativa. Estou te esperando.
          </p>
          <div className="flex flex-col items-center gap-6">
            <a 
              href={expert.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-6 px-14 rounded-full transition-all btn-pulse text-xl shadow-[0_20px_60px_rgba(16,185,129,0.3)] inline-flex items-center gap-4"
            >
              <MessageCircle size={28} />
              CLIQUE AQUI PARA SABER MAIS
            </a>
            <span className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]">Primeira consulta sem compromisso</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-white/5 text-center">
        <span className="font-signature text-5xl text-emerald-500 block mb-4">{expert.name}</span>
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">
          {expert.profession} • {expert.location}
        </p>
        <p className="text-zinc-600 text-[10px]">© 2024 Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default MainSite;
