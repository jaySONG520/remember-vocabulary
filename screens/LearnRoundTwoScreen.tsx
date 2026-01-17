import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';

const LearnRoundTwoScreen: React.FC = () => {
  const { words, handleLearningResult } = useAppContext();
  const navigate = useNavigate();

  // Filter unmastered words or just grab a set
  const reviewSet = words.filter(w => !w.mastered).slice(0, 3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  if (reviewSet.length === 0) {
      return (
          <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
              <h2 className="text-2xl font-bold mb-4">All Caught Up!</h2>
              <p className="text-text-muted mb-6">You have reviewed all your words for today.</p>
              <button onClick={() => navigate('/')} className="bg-primary text-white px-6 py-3 rounded-full font-bold">Back Home</button>
          </div>
      )
  }

  const currentWord = reviewSet[currentIndex];

  const handleNext = (isCorrect: boolean) => {
    handleLearningResult(currentWord.id, isCorrect);
    if (currentIndex < reviewSet.length - 1) {
        setRevealed(false);
        setCurrentIndex(prev => prev + 1);
    } else {
        navigate('/success');
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute -top-20 -right-20 size-64 bg-green-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      {/* Header */}
      <div className="relative z-10 px-6 pt-12 flex justify-between items-center mb-8">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-full bg-white shadow-sm">
            <span className="material-symbols-rounded">close</span>
        </button>
        <span className="text-sm font-bold text-text-muted">{currentIndex + 1} / {reviewSet.length}</span>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 z-10">
        <div className="mb-12 text-center">
             <h1 className="text-5xl font-extrabold text-text-main mb-4 tracking-tight">{currentWord.term}</h1>
             <p className="text-xl text-primary font-serif italic">{currentWord.phonetic}</p>
        </div>

        {/* Card Area */}
        <div className={`w-full bg-white rounded-3xl p-8 shadow-card border border-gray-100 transition-all duration-500 flex flex-col items-center justify-center min-h-[200px] ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {revealed && (
                <>
                    <span className="bg-gray-100 text-gray-500 text-xs font-bold px-2 py-1 rounded mb-3">{currentWord.partOfSpeech}</span>
                    <p className="text-center text-lg text-text-main font-medium leading-relaxed">{currentWord.definition}</p>
                </>
            )}
        </div>

        {!revealed && (
            <div className="absolute top-1/2 left-0 right-0 text-center pointer-events-none">
                 <p className="text-text-muted text-sm animate-pulse">Tap eye icon to reveal</p>
            </div>
        )}
      </div>

      {/* Controls */}
      <div className="relative z-20 px-8 pb-12 flex items-center justify-between">
         <button 
            onClick={() => handleNext(false)}
            className="flex flex-col items-center gap-2 group"
         >
            <div className="size-14 rounded-2xl bg-white border-2 border-red-100 flex items-center justify-center shadow-sm group-active:scale-95 transition-transform">
                <span className="material-symbols-rounded text-3xl text-red-400">close</span>
            </div>
            <span className="text-xs font-bold text-red-400">Forgotten</span>
         </button>

         <button 
            onClick={() => setRevealed(!revealed)}
            className="size-16 rounded-full bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
         >
            <span className="material-symbols-rounded text-3xl">{revealed ? 'visibility_off' : 'visibility'}</span>
         </button>

         <button 
            onClick={() => handleNext(true)}
            className="flex flex-col items-center gap-2 group"
         >
            <div className="size-14 rounded-2xl bg-white border-2 border-green-100 flex items-center justify-center shadow-sm group-active:scale-95 transition-transform">
                <span className="material-symbols-rounded text-3xl text-green-500">check</span>
            </div>
            <span className="text-xs font-bold text-green-500">Know it</span>
         </button>
      </div>
    </div>
  );
};

export default LearnRoundTwoScreen;