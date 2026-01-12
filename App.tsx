
import React, { useState, useEffect } from 'react';
import Quiz from './components/Quiz';
import ResultPage from './components/ResultPage';
import MainSite from './components/MainSite';
import { ExpertData } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'CHOICE' | 'QUIZ' | 'ANALYZING' | 'RESULT' | 'MAIN_SITE'>('CHOICE');
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);

  const expert: ExpertData = {
    name: 'Cecille',
    profession: 'Tatuadora',
    location: 'Santos, SP',
    // Formato mais compatível para redirecionamento direto
    whatsapp: 'https://api.whatsapp.com/send?phone=5513991515653',
    instagram: 'https://www.instagram.com/cecille.tattoo/',
  };

  const handleFinishQuiz = (answers: string[]) => {
    setQuizAnswers(answers);
    setView('ANALYZING');
  };

  useEffect(() => {
    if (view === 'ANALYZING') {
      const timer = setTimeout(() => setView('RESULT'), 2500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  if (view === 'CHOICE') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-6">
        <div className="max-w-md w-full glass p-8 rounded-3xl text-center space-y-6">
          <img 
            src="https://i.imgur.com/02M241M.png" 
            alt="Cecille" 
            className="w-32 h-32 mx-auto rounded-full border-4 border-emerald-500 object-cover shadow-xl"
          />
          <h1 className="text-3xl font-serif font-bold text-white">Bem-vinda ao universo de Cecille</h1>
          <p className="text-gray-300 text-lg">Como você prefere iniciar sua jornada?</p>
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => setView('QUIZ')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-4 px-6 rounded-2xl transition-all btn-pulse"
            >
              Fazer Avaliação Exclusiva (Quiz)
            </button>
            <button 
              onClick={() => setView('MAIN_SITE')}
              className="bg-zinc-800 hover:bg-zinc-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all"
            >
              Acessar Site Direto
            </button>
            <a 
              href={expert.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 font-medium underline py-2"
            >
              Mandar mensagem no WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'QUIZ') {
    return <Quiz onFinish={handleFinishQuiz} expert={expert} onSkip={() => setView('MAIN_SITE')} />;
  }

  if (view === 'ANALYZING') {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black p-10">
        <div className="w-full max-w-sm space-y-8 text-center">
          <h2 className="text-2xl font-serif text-white">Analisando suas respostas...</h2>
          <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 animate-[loading_2.5s_ease-in-out]"></div>
          </div>
          <style>{`
            @keyframes loading {
              0% { width: 0%; }
              100% { width: 100%; }
            }
          `}</style>
          <p className="text-gray-400 italic">Verificando compatibilidade com o Método Cecille...</p>
        </div>
      </div>
    );
  }

  if (view === 'RESULT') {
    return <ResultPage answers={quizAnswers} expert={expert} onContinue={() => setView('MAIN_SITE')} />;
  }

  return <MainSite expert={expert} />;
};

export default App;
