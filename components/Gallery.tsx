
import React, { useState } from 'react';
import { Maximize2, X, Star } from 'lucide-react';

interface GalleryProps {
  type: 'results' | 'lifestyle' | 'testimonials';
}

const Gallery: React.FC<GalleryProps> = ({ type }) => {
  const [lightbox, setLightbox] = useState<string | null>(null);

  const images = {
    results: [
      "https://i.imgur.com/BmNgda8.png",
      "https://i.imgur.com/BVvWCA6.png",
      "https://i.imgur.com/Bdqd7nu.png",
      "https://i.imgur.com/KXcOHsz.png",
      "https://i.imgur.com/SjuEm7g.png",
      "https://i.imgur.com/Gg6SDqt.png",
      "https://i.imgur.com/Ng26X2Q.png",
      "https://i.imgur.com/3c1X0Oo.png",
      "https://i.imgur.com/fbZIqO3.png",
      "https://i.imgur.com/xBREsJK.png",
      "https://i.imgur.com/wt3DxJS.png",
      "https://i.imgur.com/aXKj5uZ.png",
      "https://i.imgur.com/hQE75sT.png",
      "https://i.imgur.com/FceDcv4.png",
      "https://i.imgur.com/trgRLvj.png",
      "https://i.imgur.com/lgzsFLQ.png",
      "https://i.imgur.com/7IjqLfY.png",
      "https://i.imgur.com/Nd0Ewzn.png"
    ],
    lifestyle: [
      "https://i.imgur.com/cP64YxZ.png",
      "https://i.imgur.com/E1Pccx3.png",
      "https://i.imgur.com/4MymzFj.png",
      "https://i.imgur.com/xb0WovI.png",
      "https://i.imgur.com/0AFDDAy.png",
      "https://i.imgur.com/I1Gdy6B.png",
      "https://i.imgur.com/bPwfMaQ.png"
    ],
    testimonials: [
      "https://i.imgur.com/JbnOfXg.png",
      "https://i.imgur.com/h5PHoSM.png",
      "https://i.imgur.com/GutCC5i.png",
      "https://i.imgur.com/f4P9mxm.png",
      "https://i.imgur.com/DC9ccP2.png",
      "https://i.imgur.com/YPZ1GFZ.png",
      "https://i.imgur.com/Sh3hufH.png",
      "https://i.imgur.com/ymRv1VB.png",
      "https://i.imgur.com/blO12jl.png"
    ]
  };

  const currentImages = images[type];

  // Aumentado significativamente para permitir leitura clara dos depoimentos
  const itemWidthClass = type === 'testimonials' 
    ? 'w-[300px] md:w-[450px]' 
    : 'w-[280px] md:w-[350px]';

  // Moldura ultra premium com brilho emerald para destacar o conteúdo
  const containerEffect = type === 'testimonials'
    ? 'border-emerald-500/60 shadow-[0_0_40px_rgba(16,185,129,0.3)] bg-zinc-900 ring-1 ring-emerald-500/20'
    : 'border-zinc-800/50 shadow-2xl';

  return (
    <div className="relative w-full group">
      {/* Gradientes laterais para foco central */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
      
      <div className={`flex overflow-x-auto scrollbar-hide snap-x snap-mandatory ${type === 'testimonials' ? 'gap-8 px-10 pb-16' : 'gap-4 px-6 pb-12'} pt-4`}>
        {currentImages.map((src, i) => (
          <div 
            key={i} 
            className={`snap-center flex-shrink-0 group/item relative rounded-[2.5rem] overflow-hidden cursor-pointer border transition-all duration-500 ${itemWidthClass} ${containerEffect}`}
            style={{ aspectRatio: '625 / 801' }}
            onClick={() => setLightbox(src)}
          >
            {/* 
                - p-1 para maximizar a área da imagem.
                - object-contain para não cortar nenhuma palavra.
                - bg-zinc-900 para contraste perfeito com prints claros/escuros.
            */}
            <img 
              src={src} 
              alt={`${type} ${i}`} 
              className={`w-full h-full transition-all duration-700 scale-100 group-hover/item:scale-[1.03] ${
                type === 'testimonials' 
                ? 'object-contain p-1 bg-[#121212]' 
                : 'object-cover grayscale-[10%] group-hover/item:grayscale-0'
              }`} 
              loading="lazy"
            />
            
            {/* Overlay de Ação com Texto de Apoio */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-all duration-300 flex flex-col items-center justify-end pb-10 gap-3">
              <div className="bg-emerald-500 text-black p-4 rounded-full shadow-2xl transform translate-y-4 group-hover/item:translate-y-0 transition-transform">
                <Maximize2 size={24} />
              </div>
              <span className="text-white text-xs font-black uppercase tracking-[0.3em] bg-black/50 px-4 py-1 rounded-full backdrop-blur-sm">
                Toque para ler em tela cheia
              </span>
            </div>
            
            {/* Badges de Verificação */}
            {type === 'testimonials' && (
              <>
                <div className="absolute top-6 left-6 flex gap-1 text-emerald-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star key={starIdx} size={16} fill="currentColor" />
                  ))}
                </div>
                <div className="absolute top-6 right-6 bg-emerald-500 text-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl ring-2 ring-black/20">
                  DEPOIMENTO REAL
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Indicador de Interação */}
      <div className="flex justify-center -mt-10 mb-10 gap-3 md:hidden">
        <div className="w-20 h-1.5 bg-emerald-500/10 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 w-1/2 animate-[marquee_3s_linear_infinite]"></div>
        </div>
      </div>

      {/* Lightbox Ultra HD para leitura perfeita */}
      {lightbox && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-2 md:p-10 backdrop-blur-3xl transition-all"
          onClick={() => setLightbox(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white p-5 bg-white/10 hover:bg-emerald-500 hover:text-black rounded-full transition-all z-[110] border border-white/20 backdrop-blur-md"
            onClick={() => setLightbox(null)}
          >
            <X size={32} />
          </button>
          
          <div className="relative max-w-5xl w-full h-[90vh] flex items-center justify-center">
            <img 
              src={lightbox} 
              alt="Depoimento em Alta Resolução" 
              className="max-w-full max-h-full rounded-[2.5rem] shadow-[0_0_200px_rgba(16,185,129,0.4)] border border-white/30 animate-in zoom-in duration-300 ease-out object-contain select-none" 
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
