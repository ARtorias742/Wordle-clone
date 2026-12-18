const STATS_KEY = 'wordle-stats';
const SETTINGS_KEY = 'wordle-settings';
const GAME_STATE_KEY = 'wordle-game-state';

export interface StoredStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: Record<number, number>;
  lastPlayed: string | null;
}

export interface StoredSettings {
  hardMode: boolean;
  darkMode: 'light' | 'dark' | 'system';
  colorBlindMode: boolean;
  animations: boolean;
}

export interface StoredGameState {
  guesses: string[];
  currentGuess: string;
  gameStatus: 'playing' | 'won' | 'lost';
  answer: string;
  gameDate: string;
}

const defaultStats: StoredStats = {
  gamesPlayed: 0,
  gamesWon: 0,
  currentStreak: 0,
  maxStreak: 0,
  guessDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
  lastPlayed: null,
};

const defaultSettings: StoredSettings = {
  hardMode: false,
  darkMode: 'system',
  colorBlindMode: false,
  animations: true,
};

export function getStats(): StoredStats {
  try {
    const stored = localStorage.getItem('wordle-stats');
    return stored ? JSON.parse(stored) : defaultStats;
  } catch {
    return defaultStats;
  }
}

export function saveStats(stats: StoredStats): void {
  try {
    localStorage.setItem('wordle-stats', JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats:', e);
  }
}

export function getSettings(): StoredSettings {
  try {
    const stored = localStorage.getItem('wordle-settings');
    return stored ? JSON.parse(stored) : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: StoredSettings): void {
  try {
    localStorage.setItem('wordle-settings', JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

export function getGameState(): StoredGameState | null {
  try {
    const stored = localStorage.getItem('wordle-game-state');
    if (!stored) return null;
    const state = JSON.parse(stored);
    // Only restore if it's today's game
    if (state.gameDate === getTodayString()) {
      return state;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveGameState(state: StoredGameState): void {
  try {
    localStorage.setItem('wordle-game-state', JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save game state:', e);
  }
}

export function clearGameState(): void {
  try {
    localStorage.removeItem('wordle-game-state');
  } catch (e) {
    console.error('Failed to clear game state:', e);
  }
}

function getTodayString(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}