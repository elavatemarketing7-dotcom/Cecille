
import React from 'react';
import { Play } from 'lucide-react';

const VideoSection: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-center">
        {/* Video Card */}
        <div className="w-full lg:w-3/5 group relative rounded-[2rem] overflow-hidden border-2 border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
          <video 
            className="w-full h-full object-cover"
            autoPlay 
            muted 
            loop 
            playsInline
            preload="auto"
            style={{ pointerEvents: 'none' }}
          >
            <source src="https://i.imgur.com/g1pC0oK.mp4" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>
          {/* Overlay aesthetic */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
          <div className="absolute bottom-6 left-6 flex items-center gap-4">
             <div className="bg-emerald-500 text-black p-3 rounded-full">
                <Play size={24} fill="currentColor" />
             </div>
             <span className="text-white font-bold text-sm uppercase tracking-widest">Sinta a experiência</span>
          </div>
        </div>

        {/* Persuasion Text */}
        <div className="w-full lg:w-2/5 space-y-6">
          <h2 className="text-3xl font-serif font-bold text-white leading-tight">
            Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito.
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Resultados naturais e transformadores. Aperte o play e sinta a diferença de ser cuidada por quem entende que sua beleza é única, e merece atenção especial.
          </p>
          <div className="pt-4">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
               <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
               Traços Finos e Cicatrização Perfeita
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
