import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { Word } from '../types';

const WordDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { words, toggleStar, progressMap } = useAppContext();
  const [word, setWord] = useState<Word | null>(null);

  useEffect(() => {
    const found = words.find(w => w.id === id);
    if (found) setWord(found);
  }, [id, words]);

  if (!word) return <div className="p-10 text-center">Loading...</div>;
  
  const isFav = progressMap[word.id]?.isFavorite;

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-light to-background flex flex-col">
      {/* Header */}
      <div className="p-6 pt-8 flex justify-between items-center text-text-main">
        <button onClick={() => navigate(-1)} className="size-10 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center hover:bg-white/80 transition">
            <span className="material-symbols-rounded text-2xl">arrow_back</span>
        </button>
        <div className="flex gap-3">
             <button onClick={() => toggleStar(word.id)} className="size-10 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center hover:bg-white/80 transition">
                <span className={`material-symbols-rounded text-2xl ${isFav ? 'text-accent filled' : 'text-text-muted'}`}>star</span>
            </button>
            <button className="size-10 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center hover:bg-white/80 transition">
                <span className="material-symbols-rounded text-2xl text-text-muted">more_horiz</span>
            </button>
        </div>
      </div>

      <div className="flex-1 px-8 pt-4 overflow-y-auto no-scrollbar pb-24">
        {/* Word Info */}
        <div className="mb-8">
            <h1 className="text-5xl font-extrabold text-text-main tracking-tight mb-2 animate-slide-up">{word.term}</h1>
            <div className="flex items-center gap-3 animate-slide-up" style={{animationDelay: '0.1s'}}>
                <span className="px-2 py-1 rounded bg-white text-xs font-bold text-primary shadow-sm">{word.partOfSpeech}</span>
                <span className="font-serif text-lg text-text-muted">{word.phonetic}</span>
                <button className="text-text-muted hover:text-primary transition-colors">
                    <span className="material-symbols-rounded text-xl">volume_up</span>
                </button>
            </div>
        </div>

        {/* Definition */}
        <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-white/50 mb-6 animate-slide-up" style={{animationDelay: '0.2s'}}>
            <h2 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-2">Definition</h2>
            <p className="text-lg text-text-main font-medium leading-relaxed">{word.definition}</p>
        </div>

        {/* Example */}
        <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-white/50 animate-slide-up" style={{animationDelay: '0.3s'}}>
            <div className="flex items-start gap-3 mb-4">
                <span className="material-symbols-rounded text-primary mt-1">format_quote</span>
                <div>
                    <p className="text-lg text-text-main leading-relaxed italic mb-2">"{word.exampleSentence}"</p>
                    <p className="text-text-muted">{word.exampleTranslation}</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WordDetailScreen;
