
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
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full z-40 bg-black bg-opacity-80 backdrop-blur-md border-b border-zinc-800">
      <div className="overflow-hidden h-12 flex items-center">
        <div className="animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-8 px-4">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-xs font-semibold uppercase tracking-widest text-emerald-400 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Header;
