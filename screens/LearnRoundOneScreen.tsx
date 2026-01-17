import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';

const LearnRoundOneScreen: React.FC = () => {
  const { words } = useAppContext();
  const navigate = useNavigate();
  
  // Simple logic to pick unmastered words, defaulting to first 3 for prototype
  const learningSet = words.slice(0, 3); 
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isWrong, setIsWrong] = useState(false);

  const currentWord = learningSet[currentIndex];

  const handleOptionClick = (index: number) => {
    setSelectedOption(index);
    if (index === currentWord.correctOptionIndex) {
        setIsWrong(false);
        // Delay for success animation then move next
        setTimeout(() => {
            if (currentIndex < learningSet.length - 1) {
                setCurrentIndex(prev => prev + 1);
                setSelectedOption(null);
            } else {
                navigate('/success');
            }
        }, 600);
    } else {
        setIsWrong(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-background flex flex-col pt-12 px-6 pb-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-2">
            <button onClick={() => navigate(-1)} className="text-text-muted hover:text-text-main">
                <span className="material-symbols-rounded">close</span>
            </button>
            <div className="h-1.5 w-24 bg-gray-200 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-primary transition-all duration-300" 
                    style={{ width: `${((currentIndex) / learningSet.length) * 100}%` }}
                ></div>
            </div>
            <span className="text-xs text-text-muted font-bold">{currentIndex + 1}/{learningSet.length}</span>
        </div>
      </div>

      {/* Question */}
      <div className="mb-10 animate-fade-in">
        <h1 className="text-4xl font-extrabold text-text-main mb-2">{currentWord.term}</h1>
        <div className="flex items-center gap-2 text-text-muted">
             <span className="bg-primary/10 text-primary text-xs font-bold px-1.5 py-0.5 rounded">{currentWord.partOfSpeech}</span>
             <span className="font-serif">{currentWord.phonetic}</span>
             <span className="material-symbols-rounded text-lg">volume_up</span>
        </div>
      </div>

      {/* Options */}
      <div className="flex flex-col gap-3 flex-1">
        {currentWord.options?.map((option, idx) => {
            let itemStyle = "bg-white border-gray-100 text-text-main";
            if (selectedOption === idx) {
                if (idx === currentWord.correctOptionIndex) {
                    itemStyle = "bg-green-100 border-green-300 text-green-800";
                } else {
                    itemStyle = "bg-red-50 border-red-200 text-red-600";
                }
            }

            return (
                <button
                    key={idx}
                    disabled={selectedOption === currentWord.correctOptionIndex} // Disable if already guessed right
                    onClick={() => handleOptionClick(idx)}
                    className={`p-5 rounded-2xl border-2 text-left font-medium text-lg transition-all shadow-sm active:scale-[0.98] ${itemStyle}`}
                >
                    {option}
                </button>
            )
        })}
      </div>

      {isWrong && (
        <div className="absolute bottom-10 left-0 right-0 text-center animate-pulse text-red-500 font-bold">
            Try again...
        </div>
      )}
    </div>
  );
};

export default LearnRoundOneScreen;
