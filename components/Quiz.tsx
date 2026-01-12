
import React, { useState } from 'react';
import { QuizQuestion, ExpertData } from '../types';
import { X } from 'lucide-react';

interface QuizProps {
  onFinish: (answers: string[]) => void;
  onSkip: () => void;
  expert: ExpertData;
}

const questions: QuizQuestion[] = [
  {
    question: "Qual o seu principal desejo hoje?",
    options: ["Fazer minha primeira tatuagem", "Cobrir uma antiga", "Retocar um trabalho", "Criar um projeto exclusivo"]
  },
  {
    question: "Onde você imagina sua nova arte?",
    options: ["Braço / Perna", "Costas / Peito", "Mãos / Pescoço", "Ainda não decidi"]
  },
  {
    question: "Qual o tamanho aproximado do projeto?",
    options: ["Pequeno (delicado)", "Médio (10-20cm)", "Grande (fechamento)", "Minimalista"]
  },
  {
    question: "O que é mais importante para você?",
    options: ["Naturalidade no traço", "Segurança e higiene", "Conexão com o artista", "Rapidez no atendimento"]
  }
];

const Quiz: React.FC<QuizProps> = ({ onFinish, onSkip, expert }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleOptionSelect = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onFinish(newAnswers);
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm">
      {/* Background Hero Name Overlay - Persistent */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <h1 className="text-[15rem] font-serif font-bold text-emerald-500 -rotate-12 whitespace-nowrap">{expert.name}</h1>
      </div>

      <div className="relative w-full max-w-[360px] glass rounded-[2.5rem] p-5 sm:p-6 overflow-hidden flex flex-col shadow-2xl border-emerald-500/20">
        
        {/* Floating Hero Image - Compact & Stylish */}
        <div className="absolute top-4 right-4 w-12 h-12 rounded-xl border-2 border-emerald-500 overflow-hidden shadow-lg z-10">
          <img src="https://i.imgur.com/02M241M.png" alt="Cecille" className="w-full h-full object-cover" />
        </div>

        {/* Progress Section - Compact */}
        <div className="mt-0 mb-6">
          <div className="flex justify-between items-end mb-1.5">
            <span className="text-emerald-500 font-black text-[10px] uppercase tracking-tighter">Passo {currentStep + 1} de {questions.length}</span>
            <span className="text-zinc-500 text-[10px] font-bold">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-zinc-800/50 h-1 rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-500 transition-all duration-700 ease-out shadow-[0_0_8px_rgba(16,185,129,0.5)]" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Area - Optimized for Mobile height */}
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-white leading-tight mb-5 pr-10">
            {questions[currentStep].question}
          </h2>
          
          <div className="grid gap-2.5">
            {questions[currentStep].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                className="w-full py-3.5 px-5 text-left rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-800 transition-all text-sm text-gray-200 font-semibold active:scale-[0.98]"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Footer actions - Minimal */}
        <div className="mt-6 pt-4 border-t border-zinc-800/50 flex flex-col gap-2">
           <button 
             onClick={onSkip}
             className="text-zinc-500 hover:text-emerald-400 text-[11px] font-bold uppercase tracking-widest transition-colors text-center py-2"
           >
             Pular e Ver Portfólio
           </button>
        </div>

        {/* Hero Name subtle watermark inside the card */}
        <div className="absolute bottom-2 right-6 opacity-5 pointer-events-none">
          <span className="font-signature text-3xl text-white">{expert.name}</span>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
