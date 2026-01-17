import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';

const ENCOURAGEMENTS = [
    "Progress is quiet, but powerful.",
    "Small steps every day.",
    "Don't stop until you're proud.",
    "Learning is a treasure.",
    "Growth happens outside comfort.",
    "Believe in the power of yet.",
    "Your potential is endless.",
    "Stay patient and trust your journey."
];

const HomeScreen: React.FC = () => {
  const { userStats, getWordsToLearn, getWordsToReview, currentTheme } = useAppContext();
  const navigate = useNavigate();

  const [quoteIndex, setQuoteIndex] = useState(0);
  const [fadeKey, setFadeKey] = useState(0);

  const wordsToLearnCount = getWordsToLearn().length;
  const wordsToReviewCount = getWordsToReview().length;

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' });
  const dayStr = today.toLocaleDateString('en-US', { weekday: 'short' });

  const handleQuoteClick = () => {
    let next;
    do {
        next = Math.floor(Math.random() * ENCOURAGEMENTS.length);
    } while (next === quoteIndex);
    
    setQuoteIndex(next);
    setFadeKey(prev => prev + 1);
  };

  // NEW INTERACTION STYLE: "Press & Solidify"
  // - No scaling (scale-95 removed)
  // - On active: Translate Y down slightly (physical press)
  // - On active: Background becomes more opaque white (lighting up/solidifying)
  // - On active: Shadow disappears (inset feel)
  const cardGlassClass = "bg-white/20 backdrop-blur-md border border-white/20 shadow-lg transition-all duration-200";
  const cardInteractionClass = "hover:bg-white/25 active:bg-white/50 active:translate-y-[2px] active:shadow-none cursor-pointer select-none";
  
  // Logic to determine text color needs to handle dark overlay
  const isDarkOverlay = currentTheme.textColorClass.includes('white');
  const cardTitleColor = isDarkOverlay ? 'text-white' : 'text-text-main';
  const cardSubColor = isDarkOverlay ? 'text-white/70' : 'text-text-muted';

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between px-6 pt-14 pb-32">
        
        {/* Top: Search & Header */}
        <div className="flex flex-col gap-6">
            <button 
                onClick={() => navigate('/search')}
                className={`w-full h-12 rounded-full flex items-center px-4 shadow-sm group ${cardGlassClass} ${cardInteractionClass}`}
            >
                <span className={`material-symbols-rounded mr-2 ${currentTheme.textColorClass} opacity-80`}>search</span>
                <span className={`text-sm font-medium ${currentTheme.textColorClass} opacity-90 group-hover:opacity-100`}>Search vocabulary...</span>
            </button>
            
            {/* Encouragement Text */}
            <div onClick={handleQuoteClick} className="self-center cursor-pointer select-none px-4 py-2 rounded-xl active:bg-white/10 transition-colors">
                <p key={fadeKey} className={`${currentTheme.textColorClass} font-serif italic text-center text-sm tracking-wide drop-shadow-md animate-fade-in opacity-90 hover:opacity-100 transition-opacity`}>
                    "{ENCOURAGEMENTS[quoteIndex]}"
                </p>
            </div>
        </div>

        {/* Middle: Check-In Widget (Reduced size: size-48 -> size-36) */}
        <div className="flex flex-col items-center justify-center -mt-6 w-full">
            <Link to="/success" className={`${cardGlassClass} ${cardInteractionClass} rounded-[32px] p-4 size-36 flex flex-col items-center justify-center group text-center`}>
                <span className={`material-symbols-rounded text-3xl mb-1 group-hover:scale-110 transition-transform ${cardTitleColor}`}>calendar_month</span>
                <h2 className={`text-xl font-bold tracking-widest leading-tight ${cardTitleColor}`}>CHECK<br/>IN</h2>
                <p className={`text-[10px] font-mono mt-1 ${cardSubColor}`}>{dateStr} {dayStr}</p>
            </Link>
        </div>

        {/* Bottom: Action Cards (Reduced Height: h-40 -> h-32) */}
        <div className="grid grid-cols-2 gap-3">
            {/* Learn Card */}
            <Link to="/learn?mode=learn" className={`${cardGlassClass} ${cardInteractionClass} rounded-3xl p-4 flex flex-col justify-between h-32 group`}>
                <div className="flex justify-between items-start">
                    <h3 className={`text-base font-bold ${cardTitleColor}`}>Learn</h3>
                    <div className="size-6 rounded-full bg-white/20 flex items-center justify-center">
                        <span className={`material-symbols-rounded text-sm ${cardTitleColor}`}>school</span>
                    </div>
                </div>
                <div>
                    <div className={`text-2xl font-bold group-hover:translate-x-1 transition-transform origin-left ${isDarkOverlay ? 'text-orange-300' : 'text-orange-500'}`}>
                        {wordsToLearnCount > 0 ? '10' : '0'} 
                        <span className={`text-[10px] font-normal ml-1 ${cardSubColor}`}>/ {wordsToLearnCount}</span>
                    </div>
                    <div className="h-1 w-full bg-black/10 rounded-full mt-2 overflow-hidden">
                        <div className={`h-full w-[60%] ${isDarkOverlay ? 'bg-orange-300' : 'bg-orange-400'}`}></div>
                    </div>
                </div>
            </Link>

            {/* Review Card */}
            <Link to="/learn?mode=review" className={`${cardGlassClass} ${cardInteractionClass} rounded-3xl p-4 flex flex-col justify-between h-32 group`}>
                <div className="flex justify-between items-start">
                    <h3 className={`text-base font-bold ${cardTitleColor}`}>Review</h3>
                     <div className="size-6 rounded-full bg-white/20 flex items-center justify-center">
                        <span className={`material-symbols-rounded text-sm ${cardTitleColor}`}>history</span>
                    </div>
                </div>
                <div>
                    <div className={`text-2xl font-bold group-hover:translate-x-1 transition-transform origin-left ${cardTitleColor}`}>{wordsToReviewCount}</div>
                    <div className={`text-[10px] mt-0.5 ${cardSubColor}`}>Due Today</div>
                    <div className="h-1 w-full bg-black/10 rounded-full mt-2 overflow-hidden">
                        <div className={`h-full w-[40%] ${isDarkOverlay ? 'bg-white' : 'bg-text-main'}`}></div>
                    </div>
                </div>
            </Link>
        </div>
    </div>
  );
};

export default HomeScreen;
