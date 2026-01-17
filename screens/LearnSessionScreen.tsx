import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Navigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { Word } from '../types';

type RoundType = 1 | 2 | 3;
interface LearningItem {
  word: Word;
  round: RoundType;
}

const LearnSessionScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'learn'; 
  
  const { getWordsToLearn, getWordsToReview, handleLearningResult, markAsMastered, toggleStar, progressMap, currentTheme } = useAppContext();
  
  const [queue, setQueue] = useState<LearningItem[]>([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [totalBatchSize, setTotalBatchSize] = useState(0);
  
  // Interaction States
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [isWrongState, setIsWrongState] = useState(false);
  
  // Detect Dark Mode based on theme text color to adjust internal UI elements
  const isDarkTheme = currentTheme.textColorClass.includes('white');

  // Styles definitions for the "Floating on Glass" look
  const textColor = isDarkTheme ? 'text-white' : 'text-slate-800';
  const subTextColor = isDarkTheme ? 'text-white/70' : 'text-slate-500';
  
  // Cleaner Option Button Styles - Removed heavy borders
  const optionBtnClass = isDarkTheme
    ? 'bg-white/10 hover:bg-white/20 border-white/5 text-white backdrop-blur-md shadow-sm'
    : 'bg-white/70 hover:bg-white/90 border-white/40 text-slate-800 backdrop-blur-md shadow-sm';
  
  // Action Buttons (Know/Don't Know)
  const actionBtnBase = "shadow-lg backdrop-blur-md transition-transform active:scale-95 border outline-none ring-0";

  // Initialize Batch
  useEffect(() => {
    let rawList = mode === 'review' ? getWordsToReview() : getWordsToLearn();
    // Use first 10 random
    rawList = rawList.sort(() => 0.5 - Math.random()).slice(0, 10);
    
    if (rawList.length === 0) return;

    const initialQueue: LearningItem[] = rawList.map(w => ({ word: w, round: 1 }));
    setQueue(initialQueue);
    setTotalBatchSize(initialQueue.length);
  }, [mode]);

  // -- Empty State --
  if (totalBatchSize === 0 && queue.length === 0) {
     return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-center">
            <div className="relative z-10 animate-slide-up">
                <div className={`size-24 rounded-full flex items-center justify-center mx-auto mb-6 ${isDarkTheme ? 'bg-white/20 text-white' : 'bg-white/60 text-primary'} shadow-lg backdrop-blur-md`}>
                    <span className="material-symbols-rounded text-5xl">check</span>
                </div>
                <h2 className={`text-3xl font-bold mb-3 ${textColor}`}>All Caught Up!</h2>
                <p className={`mb-8 text-lg ${subTextColor}`}>No words to {mode} right now.</p>
                <button 
                    onClick={() => navigate('/')} 
                    className={`px-10 py-4 rounded-full font-bold text-lg shadow-xl transition-all ${isDarkTheme ? 'bg-white text-black hover:bg-gray-200' : 'bg-primary text-white hover:bg-primary-dark'}`}
                >
                    Back Home
                </button>
            </div>
        </div>
     );
  }

  // Get current item
  const currentItem = queue[0];
  if (!currentItem) return <Navigate to="/success" replace />;
  
  const isFavorite = progressMap[currentItem.word.id]?.isFavorite || false;

  // -- Logic Handlers --
  const pushToBack = (item: LearningItem) => {
    setQueue(prev => [...prev.slice(1), item]);
  };

  const handleCorrect = () => setShowDetailModal(true);

  const handleWrong = () => {
    setIsWrongState(true);
    setTimeout(() => {
        setIsWrongState(false);
        setShowDetailModal(true); 
    }, 600);
  };

  const onModalClose = (wasWrong: boolean) => {
    setShowDetailModal(false);
    if (wasWrong) {
        pushToBack({ word: currentItem.word, round: 1 });
    } else {
        if (currentItem.round === 3) {
            handleLearningResult(currentItem.word.id, true);
            setCompletedCount(prev => prev + 1);
            setQueue(prev => prev.slice(1));
        } else {
            pushToBack({ word: currentItem.word, round: (currentItem.round + 1) as RoundType });
        }
    }
  };

  const handleKillWord = (e: React.MouseEvent) => {
      e.stopPropagation();
      markAsMastered(currentItem.word.id);
      setCompletedCount(prev => prev + 1);
      setQueue(prev => prev.slice(1));
  };

  // -- Components --

  const HeaderArea = () => (
      <div className={`flex items-center gap-4 pt-4 pb-4 relative z-20 ${textColor}`}>
          <button onClick={() => navigate(-1)} className={`size-10 rounded-full flex items-center justify-center transition-colors ${isDarkTheme ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}>
            <span className="material-symbols-rounded">close</span>
          </button>
          <div className="flex-1 h-2 rounded-full bg-black/5 overflow-hidden backdrop-blur-sm">
              <div className={`h-full transition-all duration-500 rounded-full ${isDarkTheme ? 'bg-white/80' : 'bg-slate-800'}`} style={{ width: `${(completedCount / totalBatchSize) * 100}%` }}></div>
          </div>
          <span className="text-sm font-bold min-w-[40px] text-right opacity-80">{completedCount}/{totalBatchSize}</span>
      </div>
  );

  const FeedbackView = () => {
      return (
        <div className="flex-1 flex flex-col animate-slide-up">
            <div className="flex-1 overflow-y-auto pb-4 no-scrollbar">
                 <div className="flex justify-between items-start mb-6 mt-4">
                    <div>
                        <h1 className={`text-4xl font-extrabold mb-2 ${textColor}`}>{currentItem.word.term}</h1>
                        <div className="flex items-center gap-3">
                            <span className={`px-2 py-0.5 rounded text-sm font-bold ${isDarkTheme ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>{currentItem.word.partOfSpeech}</span>
                            <span className={`font-serif text-lg opacity-70 ${textColor}`}>{currentItem.word.phonetic}</span>
                        </div>
                    </div>
                    <button onClick={() => toggleStar(currentItem.word.id)} className={`p-3 rounded-full border transition-colors ${isFavorite ? 'border-accent bg-accent/10 text-accent' : 'border-white/20 text-white/50'}`}>
                        <span className={`material-symbols-rounded text-2xl ${isFavorite ? 'filled' : ''}`}>star</span>
                    </button>
                 </div>

                 <div className="mb-8">
                     <h3 className={`text-xs font-bold uppercase mb-2 opacity-50 ${textColor}`}>Definition</h3>
                     <p className={`text-xl font-medium leading-relaxed ${textColor}`}>{currentItem.word.definition}</p>
                 </div>

                 <div className={`rounded-3xl p-6 border ${isDarkTheme ? 'bg-white/5 border-white/10' : 'bg-white/40 border-white/40'}`}>
                     <div className="flex gap-4">
                         <span className="material-symbols-rounded text-primary mt-1">format_quote</span>
                         <div>
                            <p className={`italic mb-2 text-lg ${textColor}`}>{currentItem.word.exampleSentence}</p>
                            <p className={`text-sm opacity-60 ${textColor}`}>{currentItem.word.exampleTranslation}</p>
                         </div>
                     </div>
                 </div>
            </div>
            
            <div className="pt-4 pb-4">
                <button 
                    onClick={() => onModalClose(isWrongState)} 
                    className={`w-full py-5 rounded-2xl font-bold text-lg shadow-lg active:scale-[0.98] transition-all ${isDarkTheme ? 'bg-white text-black hover:bg-gray-100' : 'bg-primary text-white hover:bg-primary-dark'}`}
                >
                    Continue
                </button>
            </div>
        </div>
      );
  };

  return (
      <div className="relative flex flex-col h-full px-6 pt-2 pb-6">
          <HeaderArea />

          {/* Render Feedback or Question based on state */}
          {showDetailModal ? (
              <FeedbackView />
          ) : (
              <div className="flex-1 flex flex-col justify-center relative z-10 animate-slide-up">
                   {/* Master/Skip Button */}
                   <div className="absolute top-0 right-0 z-10">
                      <button onClick={handleKillWord} className={`text-xs font-bold flex items-center gap-1 px-4 py-2 rounded-full backdrop-blur-md transition-colors ${isDarkTheme ? 'bg-white/10 text-white/80 hover:bg-white/20' : 'bg-white/40 text-slate-600 hover:bg-white/60'}`}>
                          <span className="material-symbols-rounded text-sm">check_circle</span> Master
                      </button>
                  </div>

                  {/* --- Round 1: Identify --- */}
                  {currentItem.round === 1 && (
                      <>
                        <div className="mb-10 text-center mt-6">
                            <h1 className={`text-5xl font-extrabold mb-3 drop-shadow-sm ${textColor}`}>{currentItem.word.term}</h1>
                            <p className={`font-serif text-xl opacity-80 ${textColor}`}>{currentItem.word.phonetic}</p>
                        </div>

                        <div className="space-y-3 w-full">
                            {currentItem.word.options?.map((opt, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        if (idx === currentItem.word.correctOptionIndex) handleCorrect();
                                        else handleWrong();
                                    }}
                                    className={`w-full p-5 rounded-2xl border text-left transition-all active:scale-[0.98] active:translate-y-[1px] flex items-center group outline-none
                                        ${isWrongState && idx !== currentItem.word.correctOptionIndex 
                                            ? 'bg-red-500/80 border-red-500 text-white' 
                                            : optionBtnClass
                                        }`}
                                >
                                    <span className={`size-8 rounded-full flex items-center justify-center mr-4 text-sm font-bold transition-colors ${isDarkTheme ? 'bg-white/20 text-white' : 'bg-black/5 text-slate-500 group-hover:bg-primary group-hover:text-white'}`}>
                                        {['A','B','C','D'][idx]}
                                    </span>
                                    <span className="font-medium text-lg">{opt}</span>
                                </button>
                            ))}
                        </div>
                      </>
                  )}

                  {/* --- Round 2: Recognize --- */}
                  {currentItem.round === 2 && (
                      <div className="flex flex-col h-full">
                            <div className="flex-1 flex flex-col items-center justify-center text-center">
                                <h1 className={`text-5xl font-extrabold mb-6 drop-shadow-sm ${textColor}`}>{currentItem.word.term}</h1>
                                <p className={`font-serif text-xl opacity-80 ${textColor}`}>{currentItem.word.phonetic}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 w-full mb-4">
                                <button 
                                    onClick={() => { setIsWrongState(true); setShowDetailModal(true); }} 
                                    className={`py-5 rounded-3xl font-bold text-lg ${actionBtnBase} ${isDarkTheme ? 'bg-red-500/20 text-red-100 border-red-500/30' : 'bg-white/80 text-red-600 border-red-100'}`}
                                >
                                    Don't Know
                                </button>
                                <button 
                                    onClick={() => { setIsWrongState(false); setShowDetailModal(true); }} 
                                    className={`py-5 rounded-3xl font-bold text-lg ${actionBtnBase} ${isDarkTheme ? 'bg-green-500/80 text-white border-transparent' : 'bg-green-500 text-white border-transparent'}`}
                                >
                                    Know
                                </button>
                            </div>
                      </div>
                  )}

                  {/* --- Round 3: Recall --- */}
                  {currentItem.round === 3 && (
                      <div className="flex flex-col h-full">
                            <div className="flex-1 flex flex-col items-center justify-center">
                                 <div className={`p-8 rounded-[2rem] w-full text-center backdrop-blur-md border ${isDarkTheme ? 'bg-white/10 border-white/10' : 'bg-white/50 border-white/40'}`}>
                                     <span className={`text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block ${isDarkTheme ? 'bg-white/20 text-white' : 'bg-white text-slate-600'}`}>{currentItem.word.partOfSpeech}</span>
                                     <p className={`text-xl font-medium leading-relaxed ${textColor}`}>{currentItem.word.definition}</p>
                                 </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 w-full mb-4">
                                <button 
                                    onClick={() => { setIsWrongState(true); setShowDetailModal(true); }} 
                                    className={`py-5 rounded-3xl font-bold text-lg ${actionBtnBase} ${isDarkTheme ? 'bg-orange-500/20 text-orange-100 border-orange-500/30' : 'bg-white/80 text-orange-600 border-orange-100'}`}
                                >
                                    Forgot
                                </button>
                                <button 
                                    onClick={() => { setIsWrongState(false); setShowDetailModal(true); }} 
                                    className={`py-5 rounded-3xl font-bold text-lg ${actionBtnBase} ${isDarkTheme ? 'bg-blue-500/80 text-white border-transparent' : 'bg-blue-500 text-white border-transparent'}`}
                                >
                                    Recall
                                </button>
                            </div>
                      </div>
                  )}
              </div>
          )}
      </div>
  );
};

export default LearnSessionScreen;
