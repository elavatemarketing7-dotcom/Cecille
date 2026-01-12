
import React from 'react';
import { ExpertData } from '../types';

interface ResultPageProps {
  answers: string[];
  expert: ExpertData;
  onContinue: () => void;
}

const ResultPage: React.FC<ResultPageProps> = ({ answers, expert, onContinue }) => {
  const getWhatsAppUrl = (isStandard = false) => {
    if (isStandard) return expert.whatsapp;
    
    const text = encodeURIComponent(
      `Olá ${expert.name}! Fiz minha avaliação no site e fui aprovada como perfil ideal.\n\nMinhas respostas:\n1. ${answers[0]}\n2. ${answers[1]}\n3. ${answers[2]}\n4. ${answers[3]}\n\nGostaria de agendar uma consulta!`
    );
    // Como expert.whatsapp já contém o número e o parâmetro phone, usamos &text
    return `${expert.whatsapp}&text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black flex flex-col items-center justify-center py-4 px-4 sm:px-6">
      <div className="max-w-md w-full glass rounded-[2rem] p-6 sm:p-8 text-center space-y-4 sm:space-y-6 relative overflow-hidden">
        {/* Aesthetic Background Accents */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-900/20 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-emerald-900/20 blur-3xl rounded-full"></div>

        <div className="relative inline-block mt-2">
          <img 
            src="https://i.imgur.com/02M241M.png" 
            alt="Cecille Result" 
            className="w-32 h-44 sm:w-40 sm:h-56 object-cover rounded-2xl mx-auto shadow-2xl border-4 border-emerald-500/50"
          />
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-black font-black px-3 py-0.5 rounded-full text-[10px] uppercase tracking-widest whitespace-nowrap">
            Perfil Compatível
          </div>
        </div>

        <div className="space-y-2 sm:space-y-3">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
            Você é a Paciente ideal.
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed px-2">
            Com base nas suas respostas, o Método da <span className="text-emerald-400 font-bold">{expert.name}</span> consegue entregar exatamente a naturalidade e segurança que você procura.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3 pt-2">
          <a 
            href={getWhatsAppUrl(false)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] btn-pulse text-base sm:text-lg block"
          >
            1. Enviar minha avaliação a DRA
          </a>
          
          <a 
            href={getWhatsAppUrl(true)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-zinc-800/80 hover:bg-zinc-700 text-emerald-400 font-semibold py-3 px-6 rounded-xl border border-emerald-500/20 transition-all text-sm sm:text-base block"
          >
            2. Chamar no WhatsApp sem compromisso
          </a>

          <button 
            onClick={onContinue}
            className="bg-transparent hover:bg-zinc-900/50 text-gray-500 hover:text-gray-400 font-medium py-2 px-6 transition-all text-xs sm:text-sm"
          >
            3. Não enviar e continuar no site
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
