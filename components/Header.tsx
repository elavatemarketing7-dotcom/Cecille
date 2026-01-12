
import React from 'react';

const Header: React.FC = () => {
  const links = [
    { label: 'Sobre Mim', id: 'sobre' },
    { label: 'Prova Visual', id: 'prova' },
    { label: 'Harmonização de 💚', id: 'metodo' },
    { label: 'Onde Encontrar', id: 'local' },
    { label: 'Contato', id: 'contato' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-black/90 backdrop-blur-xl border-b border-emerald-500/20 shadow-lg">
      <div className="overflow-hidden h-14 flex items-center group">
        <div className="animate-marquee whitespace-nowrap flex items-center hover:[animation-play-state:paused]">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-10 px-5">
              {links.map((link) => (
                <button
                  key={`${i}-${link.id}`}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="text-[10px] font-black uppercase tracking-[0.25em] text-emerald-500/80 hover:text-white transition-all cursor-pointer py-2 px-1 hover:scale-110 active:scale-95 whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Header;
