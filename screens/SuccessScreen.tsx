import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import SharePoster from '../components/SharePoster';

const SuccessScreen: React.FC = () => {
  const navigate = useNavigate();
  const { words } = useAppContext();
  const [showPoster, setShowPoster] = useState(false);

  // Pick a random word from the session (mocking last learned logic for now, picking random from library)
  const randomWord = words[Math.floor(Math.random() * words.length)];
  const randomQuote = "Growth happens outside comfort.";

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Animated Blobs */}
      <div className="absolute top-[-10%] right-[-20%] size-[400px] bg-green-100 rounded-full blur-[80px] opacity-60 animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-20%] size-[300px] bg-accent/20 rounded-full blur-[60px] opacity-60 animate-pulse" style={{animationDelay: '1s'}}></div>

      <div className="relative z-10 flex flex-col items-center text-center animate-slide-up">
        <div className="size-32 rounded-full border-[3px] border-primary/20 flex items-center justify-center bg-white shadow-xl mb-8 relative">
             <div className="absolute inset-0 rounded-full border border-primary animate-ping opacity-20"></div>
             <span className="material-symbols-rounded text-[64px] text-primary">check_circle</span>
        </div>

        <h1 className="text-4xl font-extrabold text-text-main mb-2">Well Done!</h1>
        <p className="text-text-muted mb-12">You're making steady progress.</p>

        <div className="w-full max-w-xs bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-sm mb-10">
            <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold text-text-muted uppercase">Session Stats</span>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">+15 XP</span>
            </div>
            <div className="flex justify-between text-center">
                <div>
                    <div className="text-2xl font-bold text-text-main">10</div>
                    <div className="text-xs text-text-muted">Words</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-text-main">100%</div>
                    <div className="text-xs text-text-muted">Finished</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-text-main">5m</div>
                    <div className="text-xs text-text-muted">Time</div>
                </div>
            </div>
        </div>
        
        <div className="flex flex-col gap-3 w-full max-w-xs">
            <button 
                onClick={() => setShowPoster(true)}
                className="w-full bg-white text-primary border border-primary/20 hover:bg-green-50 font-bold py-4 rounded-2xl transition-all"
            >
                Generate Poster
            </button>
            <button 
                onClick={() => navigate('/')}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-95"
            >
                Continue Journey
            </button>
        </div>
      </div>

      {showPoster && (
          <SharePoster 
            word={randomWord} 
            quote={randomQuote} 
            onClose={() => setShowPoster(false)} 
          />
      )}
    </div>
  );
};

export default SuccessScreen;
