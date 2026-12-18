export type LetterStatus = 'correct' | 'present' | 'absent' | 'pending';

export interface GameState {
  guesses: string[];
  currentGuess: string;
  gameStatus: 'playing' | 'won' | 'lost';
  answer: string;
  gameDate: string;
}

export interface Stats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: Record<number, number>;
  lastPlayed: string | null;
}

export interface GameConfig {
  wordLength: number;
  maxAttempts: number;
}

export interface Theme {
  mode: 'light' | 'dark';
}

export type KeyboardKey = string; // 'a'-'z', 'enter', 'backspace'