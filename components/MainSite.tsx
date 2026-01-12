
import React from 'react';
import Header from './Header';
import Gallery from './Gallery';
import VideoSection from './VideoSection';
import { ExpertData } from '../types';
import { CheckCircle2, Star, ShieldCheck, MapPin, Instagram, Palette, Heart, ChevronRight } from 'lucide-react';

interface MainSiteProps {
  expert: ExpertData;
}

const MainSite: React.FC<MainSiteProps> = ({ expert }) => {
  return (
    <div className="min-h-screen pb-20 pt-12 bg-black">
      <Header />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-16 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
           <img src="https://i.imgur.com/02M241M.png" className="w-full h-full object-cover blur-sm" alt="Bg Hero" />
           <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
        </div>

        <div className="relative z-10 w-full max-w-4xl flex flex-col items-center text-center">
          <div className="w-48 h-48 rounded-full border-4 border-emerald-500 mb-8 overflow-hidden shadow-2xl">
            <img src="https://i.imgur.com/02M241M.png" alt="Cecille Profile" className="w-full h-full object-cover" />
          </div>
          <p className="text-emerald-500 font-bold tracking-[0.3em] uppercase mb-4 text-sm">Eu sou a Cecille</p>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Transformando histórias em arte na pele.
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-lg mx-auto leading-relaxed">
            Especialista em tatuagens autorais que unem técnica refinada, sensibilidade e propósito para realçar sua essência.
          </p>
          <a 
            href={expert.whatsapp}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-5 px-10 rounded-full transition-all btn-pulse text-lg shadow-xl inline-block"
          >
            Falar com Cecille no WhatsApp
          </a>
        </div>
      </section>

      {/* VIDEO PROMO SECTION */}
      <VideoSection />

      {/* 2. QUEM SOU EU */}
      <section id="sobre" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <img src="https://i.imgur.com/MWR6bSY.png" alt="Autoridade" className="rounded-3xl shadow-2xl" />
          </div>
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white">Arte, Alma e o Traço Ideal</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Minha missão vai além de pigmentar a pele. Eu busco capturar o significado por trás de cada escolha, garantindo que o resultado seja tão profundo quanto o motivo que te trouxe aqui.
            </p>
            <ul className="space-y-4 pt-4">
              {[
                "Método de cicatrização acelerada",
                "Desenhos 100% exclusivos para cada cliente",
                "Ambiente seguro e atendimento humanizado",
                "Atuação profissional em Santos, SP"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-emerald-400 font-medium">
                  <CheckCircle2 size={20} />
                  <span className="text-gray-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. RESULTADOS REAIS (GALLERY SLIDER) */}
      <section id="prova" className="py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center mb-12 px-6">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Resultados Reais</h2>
          <div className="flex items-center justify-center gap-2 text-emerald-500 text-sm font-semibold uppercase tracking-widest">
            <span>Arraste para o lado</span>
            <ChevronRight size={16} />
          </div>
        </div>
        <Gallery type="results" />
        <div className="max-w-6xl mx-auto px-6">
          <p className="mt-12 text-center text-zinc-600 text-sm italic">
            *Os resultados podem variar de acordo com o tipo de pele e cicatrização de cada pessoa.
          </p>
        </div>
      </section>

      {/* 4. POR QUE CONFIAR */}
      <section id="metodo" className="py-24 px-6 bg-emerald-950/20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <ShieldCheck size={40} />, title: "Biossegurança", desc: "Protocolos rigorosos de higiene e materiais descartáveis." },
            { icon: <Heart size={40} />, title: "Arte Humanizada", desc: "Uma consulta inteira focada em entender sua dor e desejo." },
            { icon: <Palette size={40} />, title: "Traço Exclusivo", desc: "Cada arte é única, criada especificamente para o seu corpo." },
            { icon: <Star size={40} />, title: "Pós-Tattoo", desc: "Acompanhamento detalhado até a cicatrização total." }
          ].map((card, i) => (
            <div key={i} className="glass p-8 rounded-3xl text-center space-y-4 hover:border-emerald-500 transition-all cursor-default">
              <div className="text-emerald-500 flex justify-center">{card.icon}</div>
              <h3 className="text-xl font-bold text-white">{card.title}</h3>
              <p className="text-gray-400 text-sm">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA INTERMEDIÁRIO */}
      <section className="py-20 px-6 text-center">
         <div className="max-w-3xl mx-auto glass p-10 rounded-[3rem] space-y-8">
            <h2 className="text-3xl font-serif font-bold text-white leading-tight">
              Ainda tem dúvidas sobre o procedimento ou valores?
            </h2>
            <p className="text-gray-400 text-lg">
              Estou aqui para te dar clareza. Vamos conversar e tirar todas as suas dúvidas agora mesmo.
            </p>
            <a 
              href={expert.whatsapp}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-5 px-10 rounded-2xl transition-all shadow-xl inline-block w-full sm:w-auto"
            >
              Falar com Cecille no WhatsApp
            </a>
         </div>
      </section>

      {/* 6. COMO FUNCIONA */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-white">Sua jornada até a arte final</h2>
        </div>
        <div className="max-w-4xl mx-auto space-y-8">
          {[
            { step: "01", title: "Primeiro Contato", desc: "Clica no botão e me conta sua ideia básica via WhatsApp." },
            { step: "02", title: "Consultoria Prévia", desc: "Marcamos um horário para alinhar o desenho, local e orçamento." },
            { step: "03", title: "O Grande Dia", desc: "Sessão de tatuagem em ambiente calmo, seguro e acolhedor." }
          ].map((item, i) => (
            <div key={i} className="flex gap-6 items-start p-8 glass rounded-3xl border-l-4 border-l-emerald-500">
              <span className="text-4xl font-black text-emerald-900/50">{item.step}</span>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. MAIS PROVAS (BASTIDORES SLIDER) */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center mb-12 px-6">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Bastidores & Vivência</h2>
          <div className="flex items-center justify-center gap-2 text-emerald-500 text-sm font-semibold uppercase tracking-widest">
            <span>Deslize para ver mais</span>
            <ChevronRight size={16} />
          </div>
        </div>
        <Gallery type="lifestyle" />
      </section>

      {/* FEEDBACK SLIDER - MAIS APARENTE */}
      <section className="py-24 overflow-hidden bg-[#050505] relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="relative z-10 max-w-6xl mx-auto text-center mb-16 px-6">
          <span className="text-emerald-500 font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Voz de quem já tatuou</span>
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">Feedback de Clientes</h2>
          <div className="flex items-center justify-center gap-3 text-emerald-400 text-sm font-bold uppercase tracking-widest bg-emerald-500/10 w-fit mx-auto px-6 py-2 rounded-full border border-emerald-500/20">
            <Star size={16} fill="currentColor" />
            <span>Depoimentos que nos enchem de orgulho</span>
            <Star size={16} fill="currentColor" />
          </div>
        </div>
        <Gallery type="testimonials" />
      </section>

      {/* 8. CTA FINAL */}
      <section id="contato" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-emerald-600 opacity-5 blur-[120px] rounded-full translate-y-1/2"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-10">
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">
            Pronta para dar vida ao seu próximo projeto?
          </h2>
          <p className="text-2xl text-gray-300">
            Últimos horários disponíveis para este mês em Santos.
          </p>
          <div className="space-y-4">
            <a 
              href={expert.whatsapp}
              className="bg-emerald-500 hover:bg-emerald-400 text-black font-black py-6 px-12 rounded-full transition-all btn-pulse text-2xl shadow-[0_0_30px_rgba(16,185,129,0.5)] inline-block w-full sm:w-auto"
            >
              Falar com Cecille no WhatsApp
            </a>
            <p className="text-zinc-500 font-medium">Atendimento personalizado e seguro em {expert.location}.</p>
          </div>
        </div>
      </section>

      {/* MAPA SECTION */}
      <section id="local" className="py-12 px-6">
        <div className="max-w-6xl mx-auto space-y-8">
           <h2 className="text-2xl font-serif font-bold text-white flex items-center gap-2">
             <MapPin className="text-emerald-500" /> Onde nos Encontrar
           </h2>
           <div className="w-full h-[400px] rounded-3xl overflow-hidden border-2 border-zinc-800">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3646.0487053535216!2d-46.3315335!3d-23.9666014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce03689c17676b%3A0xc31c03a35d9089e5!2sSantos%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1715000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
              ></iframe>
           </div>
           <p className="text-gray-400 text-center font-medium italic">Endereço Privativo • Atendimento apenas com agendamento prévio</p>
        </div>
      </section>

      {/* 9. RODAPÉ */}
      <footer className="py-16 px-6 border-t border-zinc-900 text-center space-y-8">
        <div className="space-y-2">
          <h4 className="text-3xl font-signature text-emerald-500">{expert.name}</h4>
          <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">{expert.profession} • {expert.location}</p>
        </div>
        <div className="flex justify-center gap-6">
          <a href={expert.instagram} className="text-zinc-400 hover:text-emerald-400 transition-colors">
            <Instagram size={28} />
          </a>
          <a href={expert.whatsapp} className="text-zinc-400 hover:text-emerald-400 transition-colors">
            <CheckCircle2 size={28} />
          </a>
        </div>
        <p className="text-zinc-600 text-[10px] max-w-sm mx-auto">
          © {new Date().getFullYear()} {expert.name} Tattoo. Todos os direitos reservados. 
          O traço perfeito para a sua história.
        </p>
      </footer>
    </div>
  );
};

export default MainSite;
