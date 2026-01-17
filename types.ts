export interface Word {
  id: string;
  term: string;
  phonetic: string;
  partOfSpeech: string;
  definition: string;
  exampleSentence: string;
  exampleTranslation: string;
  options?: string[]; // For multiple choice questions
  correctOptionIndex?: number;
  // Dynamic props handled by context now, but keeping for UI compatibility if needed
  mastered?: boolean; 
  starred?: boolean;
}

export interface UserStats {
  daysActive: number;
  wordsLearned: number;
  todayGoal: number;
  todayProgress: number;
  lastCheckInDate?: string;
}

export interface WordProgress {
  id: string;
  stage: number; // 0=new, 1..5=review stages
  nextReviewTime: number; // Timestamp
  isMastered: boolean;
  isFavorite: boolean;
}

export interface Theme {
  id: string;
  name: string;
  type: 'image' | 'color';
  value: string; // URL or CSS class/hex
  overlayClass: string; // Tailwind classes for gradient overlay on Home
  learningBg: string; // CSS background/gradient for Learning screens
  textColorClass: string; // For text contrast adjustments
}
