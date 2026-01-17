import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { Word } from '../types';

const SearchScreen: React.FC = () => {
  const { words } = useAppContext();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Word[]>([]);

  useEffect(() => {
    if (query.trim() === '') {
        setResults([]);
    } else {
        const lowerQ = query.toLowerCase();
        const filtered = words.filter(w => 
            w.term.toLowerCase().includes(lowerQ) || 
            w.definition.toLowerCase().includes(lowerQ)
        );
        setResults(filtered);
    }
  }, [query, words]);

  return (
    <div className="min-h-screen bg-background pt-6 px-6 pb-24">
       <div className="flex items-center gap-3 mb-6">
            <button onClick={() => navigate(-1)} className="text-text-main">
                <span className="material-symbols-rounded text-2xl">arrow_back</span>
            </button>
            <div className="flex-1 h-12 bg-white rounded-full shadow-sm border border-gray-100 flex items-center px-4">
                <span className="material-symbols-rounded text-text-muted mr-2">search</span>
                <input 
                    autoFocus
                    type="text" 
                    className="flex-1 bg-transparent border-none outline-none text-text-main placeholder:text-gray-400"
                    placeholder="Search vocabulary..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                    <button onClick={() => setQuery('')} className="text-gray-400">
                        <span className="material-symbols-rounded text-xl">close</span>
                    </button>
                )}
            </div>
       </div>

       {query === '' ? (
         <div className="mt-10 animate-fade-in">
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">Recent Searches</h3>
            <div className="flex flex-wrap gap-2">
                {['Serendipity', 'Aurora', 'Ethereal'].map((term, i) => (
                    <button 
                        key={i}
                        onClick={() => setQuery(term)} 
                        className="px-4 py-2 rounded-full bg-white border border-gray-100 text-sm text-text-muted hover:border-primary hover:text-primary transition-colors"
                    >
                        {term}
                    </button>
                ))}
            </div>
         </div>
       ) : (
         <div className="flex flex-col gap-3 animate-fade-in">
            {results.length === 0 ? (
                <div className="text-center mt-20 text-text-muted">
                    <p>No words found.</p>
                </div>
            ) : (
                results.map(word => (
                    <Link to={`/word-detail/${word.id}`} key={word.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-primary/30 transition-colors">
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-text-main">{word.term}</span>
                            <span className="text-xs bg-gray-50 px-2 py-1 rounded text-text-muted">{word.partOfSpeech}</span>
                        </div>
                        <p className="text-xs text-text-muted mt-1 line-clamp-1">{word.definition}</p>
                    </Link>
                ))
            )}
         </div>
       )}
    </div>
  );
};

export default SearchScreen;
