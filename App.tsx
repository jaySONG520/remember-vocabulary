import React, { createContext, useState, useContext, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Word, UserStats, WordProgress, Theme } from './types';
import { MOCK_WORDS, MOCK_USER_STATS, THEMES, MOCK_PROGRESS } from './constants';

// --- Screens Imports ---
import HomeScreen from './screens/HomeScreen';
import LibraryScreen from './screens/LibraryScreen';
import SearchScreen from './screens/SearchScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import WordDetailScreen from './screens/WordDetailScreen';
import LearnSessionScreen from './screens/LearnSessionScreen';
import SuccessScreen from './screens/SuccessScreen';

// --- Components ---
import BottomNav from './components/BottomNav';

// --- Context ---
interface AppContextType {
  words: Word[];
  userStats: UserStats;
  progressMap: Record<string, WordProgress>;
  currentTheme: Theme;
  setTheme: (themeId: string) => void;
  toggleStar: (id: string) => void;
  markAsMastered: (id: string) => void;
  handleLearningResult: (id: string, isCorrect: boolean) => void;
  getWordsToLearn: () => Word[];
  getWordsToReview: () => Word[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};

const REVIEW_INTERVALS = [1, 2, 4, 7, 15]; // Days

const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [words] = useState<Word[]>(MOCK_WORDS);
  const [userStats, setUserStats] = useState<UserStats>(MOCK_USER_STATS);
  // Initialize with MOCK_PROGRESS for testing
  const [progressMap, setProgressMap] = useState<Record<string, WordProgress>>(MOCK_PROGRESS);
  const [currentTheme, setCurrentTheme] = useState<Theme>(THEMES[0]);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('healing_vocab_progress');
    if (savedProgress) {
      const parsed = JSON.parse(savedProgress);
      if (Object.keys(parsed).length === 0) {
         setProgressMap(MOCK_PROGRESS);
      } else {
         setProgressMap(parsed);
      }
    } else {
      setProgressMap(MOCK_PROGRESS);
    }

    const savedStats = localStorage.getItem('healing_vocab_stats');
    if (savedStats) {
      setUserStats(JSON.parse(savedStats));
    }
    const savedThemeId = localStorage.getItem('healing_vocab_theme');
    if (savedThemeId) {
        const found = THEMES.find(t => t.id === savedThemeId);
        if (found) setCurrentTheme(found);
    }
  }, []);

  // Save to LocalStorage on change
  useEffect(() => {
    if (Object.keys(progressMap).length > 0) {
      localStorage.setItem('healing_vocab_progress', JSON.stringify(progressMap));
    }
  }, [progressMap]);

  useEffect(() => {
    localStorage.setItem('healing_vocab_stats', JSON.stringify(userStats));
  }, [userStats]);

  const setTheme = (themeId: string) => {
      const found = THEMES.find(t => t.id === themeId);
      if (found) {
          setCurrentTheme(found);
          localStorage.setItem('healing_vocab_theme', themeId);
      }
  };

  const getProgress = (id: string): WordProgress => {
    return progressMap[id] || { id, stage: 0, nextReviewTime: 0, isMastered: false, isFavorite: false };
  };

  const toggleStar = (id: string) => {
    setProgressMap(prev => {
      const current = prev[id] || { id, stage: 0, nextReviewTime: 0, isMastered: false, isFavorite: false };
      return {
        ...prev,
        [id]: { ...current, isFavorite: !current.isFavorite }
      };
    });
  };

  const markAsMastered = (id: string) => {
    setProgressMap(prev => {
      const current = prev[id] || { id, stage: 0, nextReviewTime: 0, isMastered: false, isFavorite: false };
      return {
        ...prev,
        [id]: { ...current, isMastered: true, stage: 6, nextReviewTime: Date.now() + (365 * 24 * 60 * 60 * 1000) }
      };
    });
  };

  const handleLearningResult = (id: string, isCorrect: boolean) => {
    setProgressMap(prev => {
      const current = prev[id] || { id, stage: 0, nextReviewTime: 0, isMastered: false, isFavorite: false };
      let newStage = current.stage;
      let newNextReviewTime = 0;

      if (isCorrect) {
        newStage = Math.min(current.stage + 1, REVIEW_INTERVALS.length);
        const daysToAdd = REVIEW_INTERVALS[newStage - 1] || 1;
        newNextReviewTime = Date.now() + (daysToAdd * 24 * 60 * 60 * 1000);
        
        if (current.stage === 0) {
             setUserStats(s => ({...s, todayProgress: s.todayProgress + 1, wordsLearned: s.wordsLearned + 1}));
        }
      } else {
        newStage = 1;
        newNextReviewTime = Date.now() + (24 * 60 * 60 * 1000);
      }

      return {
        ...prev,
        [id]: { ...current, stage: newStage, nextReviewTime: newNextReviewTime }
      };
    });
  };

  const getWordsToLearn = () => {
    return words.filter(w => {
      const p = getProgress(w.id);
      return p.stage === 0 && !p.isMastered;
    });
  };

  const getWordsToReview = () => {
    const now = Date.now();
    return words.filter(w => {
      const p = getProgress(w.id);
      return p.stage > 0 && !p.isMastered && p.nextReviewTime <= now;
    });
  };

  return (
    <AppContext.Provider value={{ 
      words, 
      userStats, 
      progressMap, 
      currentTheme,
      setTheme,
      toggleStar, 
      markAsMastered,
      handleLearningResult,
      getWordsToLearn,
      getWordsToReview
    }}>
      {children}
    </AppContext.Provider>
  );
};

const Layout: React.FC = () => {
  const location = useLocation();
  const { currentTheme } = useAppContext();
  const hideNavPaths = ['/learn', '/success', '/word-detail'];
  const shouldHideNav = hideNavPaths.some(path => location.pathname.startsWith(path));
  const isLearnMode = location.pathname.startsWith('/learn');

  // Logic to completely hide background image on "Solid" pages
  const isSolidPage = ['/library', '/profile', '/settings'].includes(location.pathname);

  // Determine dark mode based on theme text color to adjust overlay
  const isDarkTheme = currentTheme.textColorClass.includes('white');

  return (
    // FIX 1: Changed 'bg-black' to 'bg-gray-100'. This removes the hard black border if image blur leaks edges.
    <div className={`relative h-screen w-full max-w-md mx-auto shadow-2xl overflow-hidden flex flex-col ${isSolidPage ? 'bg-background' : 'bg-gray-100'}`}>
       
       {/* GLOBAL BACKGROUND */}
       <div className={`absolute inset-0 z-0 pointer-events-none overflow-hidden transition-opacity duration-500 ${isSolidPage ? 'opacity-0' : 'opacity-100'}`}>
        {currentTheme.type === 'image' ? (
             // FIX 2: Increased scale to scale-125 during learn mode to push blurred edges way off screen
             <img 
                src={currentTheme.value} 
                alt="Background" 
                className={`w-full h-full object-cover transition-all duration-700 ease-in-out ${isLearnMode ? 'blur-[50px] scale-125 saturate-150' : 'blur-0 scale-100 saturate-100'}`}
            />
        ) : (
            <div className="w-full h-full transition-all duration-700" style={{ backgroundColor: currentTheme.value }}></div>
        )}
        
        {/* Overlays */}
        {!isSolidPage && (
            <>
                <div className={`absolute inset-0 transition-all duration-700 ${currentTheme.overlayClass} ${isLearnMode ? 'opacity-0' : 'opacity-80'}`}></div>
                {/* FIX 3: Softened the overlay in learn mode to avoid dark dimming */}
                <div className={`absolute inset-0 transition-all duration-700 ${isLearnMode ? (isDarkTheme ? 'bg-black/10' : 'bg-white/20') : 'opacity-0 bg-transparent'}`}></div>
            </>
        )}
      </div>

      {/* Main Content Scroll Area */}
      <div className="relative z-10 flex-1 overflow-y-auto no-scrollbar pb-20">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/library" element={<LibraryScreen />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/word-detail/:id" element={<WordDetailScreen />} />
          <Route path="/learn" element={<LearnSessionScreen />} />
          <Route path="/success" element={<SuccessScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      
      {!shouldHideNav && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Layout />
      </HashRouter>
    </AppProvider>
  );
};

export default App;
