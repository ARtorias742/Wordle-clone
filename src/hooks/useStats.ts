import { useState, useEffect, useCallback } from 'react';
import { getStats, saveStats, type StoredStats } from '../utils/storage';

export function useStats() {
  const [stats, setStats] = useState<StoredStats>(() => getStats());

  useEffect(() => {
    setStats(getStats());
  }, []);

  const recordWin = useCallback((guesses: number) => {
    setStats((prev) => {
      const newStats = {
        gamesPlayed: prev.gamesPlayed + 1,
        gamesWon: prev.gamesWon + 1,
        currentStreak: prev.currentStreak + 1,
        maxStreak: Math.max(prev.maxStreak, prev.currentStreak + 1),
        guessDistribution: {
          ...prev.guessDistribution,
          [guesses]: (prev.guessDistribution[guesses] || 0) + 1,
        },
        lastPlayed: new Date().toISOString().split('T')[0],
      };
      saveStats(newStats);
      return newStats;
    });
  }, []);

  const recordLoss = useCallback(() => {
    setStats((prev) => {
      const newStats = {
        ...prev,
        gamesPlayed: prev.gamesPlayed + 1,
        currentStreak: 0,
        lastPlayed: new Date().toISOString().split('T')[0],
      };
      saveStats(newStats);
      return newStats;
    };
  }, []);

  const resetStats = useCallback(() => {
    const reset = {
      gamesPlayed: 0,
      gamesWon: 0,
      currentStreak: 0,
      maxStreak: 0,
      guessDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
      lastPlayed: null,
    };
    saveStats(reset);
    setStats(reset);
  }, []);

  const winRate = stats.gamesPlayed > 0
    ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
    : 0;

  const maxGuess = Math.max(...Object.entries(stats.guessDistribution)
    .filter(([, count]) => count > 0)
    .map(([guess]) => parseInt(guess, 10)), 0);

  return {
    stats,
    recordWin,
    recordLoss,
    resetStats,
    winRate,
    maxGuess,
  };
}