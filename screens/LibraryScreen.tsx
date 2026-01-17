import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';

const LibraryScreen: React.FC = () => {
  const { words, toggleStar, progressMap } = useAppContext();
  const navigate = useNavigate();

  // The "Press & Solidify" interaction class
  // - duration-200: Smooth transition
  // - active:translate-y-[2px]: Physical press down feeling
  // - active:shadow-none: Simulates pressing flat against the surface
  const pressInteraction = "transition-all duration-200 cursor-pointer select-none hover:shadow-md active:shadow-none active:translate-y-[2px]";

  return (
    // FULL SCREEN - No "paper" effect (no rounded top, no top margin)
    // animate-enter gives the silky entry feel
    <div className="min-h-screen bg-[#FDFCF8] pt-12 px-6 pb-32 animate-enter origin-bottom">
      
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-text-main mb-1">Library</h1>
        <p className="text-sm text-text-muted mb-6">{words.length} words collected</p>
        
        <div 
            onClick={() => navigate('/search')} 
            className={`w-full h-12 bg-white rounded-2xl border border-gray-100 flex items-center px-4 text-text-muted shadow-sm ${pressInteraction}`}
        >
            <span className="material-symbols-rounded mr-3 text-gray-400">search</span>
            <span className="text-sm font-medium">Find a word...</span>
        </div>
      </header>

      <div className="flex flex-col gap-4">
        {words.map((word) => {
            const isFav = progressMap[word.id]?.isFavorite;
            const isMastered = progressMap[word.id]?.isMastered;
            
            return (
                <div key={word.id} className={`group bg-white rounded-2xl p-5 shadow-sm border ${isMastered ? 'border-green-100 bg-green-50/20' : 'border-gray-50'} hover:border-primary/20 ${pressInteraction}`}>
                    
                    {/* Header Row: Term and Star Button - Separated to prevent overlap */}
                    <div className="flex justify-between items-start mb-1">
                        <Link to={`/word-detail/${word.id}`} className="block flex-1">
                            <h3 className="text-xl font-bold text-text-main leading-tight">{word.term}</h3>
                        </Link>
                        
                        {/* Star Button - Kept separate click handler, but visually part of the card flow */}
                        <button 
                            onClick={(e) => {
                                e.stopPropagation(); // Prevent card click
                                toggleStar(word.id);
                            }}
                            className="p-2 -mt-2 -mr-2 rounded-full hover:bg-gray-50 transition-all duration-200 active:scale-90"
                        >
                            <span className={`material-symbols-rounded text-2xl ${isFav ? 'text-accent filled' : 'text-gray-200'}`}>star</span>
                        </button>
                    </div>

                    <Link to={`/word-detail/${word.id}`} className="block">
                        {/* Sub-header: Phonetic & Badges */}
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="text-sm text-primary font-mono opacity-80">{word.phonetic}</span>
                            <span className="text-xs font-serif italic text-text-muted bg-gray-100/80 px-2 py-0.5 rounded-md border border-gray-100">{word.partOfSpeech}</span>
                            {isMastered && <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">MASTERED</span>}
                        </div>

                        {/* Definition */}
                        <p className="text-sm text-text-muted line-clamp-2 leading-relaxed opacity-90">{word.definition}</p>
                    </Link>
                </div>
            )
        })}
      </div>
    </div>
  );
};

export default LibraryScreen;