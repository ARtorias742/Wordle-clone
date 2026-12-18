import { useState, useEffect, useCallback, useMemo } from 'react';
import { useWords } from './useWords';
import { useStats } from './useStats';
import { getGameState, saveGameState, clearGameState, type StoredGameState, type LetterStatus } from '../utils/storage';
import { getTodayString } from '../utils/date';
import { type GameState, type LetterStatus as LetterStatusType } from '../types';

const MAX_ATTEMPTS = 6;
const WORD_LENGTH = 5;

export function useGame() {
  const { dailyWord, validateGuess, checkGuess } = useWords();
  const { stats, recordWin, recordLoss } = useStats();

  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = getGameState();
    if (saved) {
      return {
        guesses: saved.guesses,
        currentGuess: saved.currentGuess,
        gameStatus: saved.gameStatus,
        answer: saved.answer,
        gameDate: saved.gameDate,
      };
    }
    return {
      guesses: [],
      currentGuess: '',
      gameStatus: 'playing',
      answer: '',
      gameDate: getTodayString(),
    };
  });

  const [showStats, setShowStats] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  // Initialize answer
  useEffect(() => {
    if (!gameState.answer && gameState.gameStatus === 'playing') {
      setGameState(prev => ({ ...prev, answer: dailyWord }));
    }
  }, [dailyWord]);

  // Restore saved game
  useEffect(() => {
    const saved = getGameState();
    if (saved && saved.gameDate === getTodayString()) {
      setGameState({
        guesses: saved.guesses,
        currentGuess: saved.currentGuess,
        gameStatus: saved.gameStatus,
        answer: saved.answer,
        gameDate: saved.gameDate,
      });
    }
  }, []);

  // Save game state
  useEffect(() => {
    if (gameState.gameStatus === 'playing') {
      saveGameState({
        guesses: gameState.guesses,
        currentGuess: gameState.currentGuess,
        gameStatus: gameState.gameStatus,
        answer: gameState.answer,
        gameDate: gameState.gameDate,
      });
    }
  }, [gameState.guesses, gameState.currentGuess, gameState.gameStatus, gameState.answer, gameState.gameDate]);

  // Clear game state on win/loss
  useEffect(() => {
    if (gameState.gameStatus !== 'playing') {
      clearGameState();
    }
  }, [gameState.gameStatus]);

  const currentRow = gameState.guesses.length;
  const isGameOver = gameState.gameStatus !== 'playing';
  const canEnter = gameState.currentGuess.length === WORD_LENGTH && validateGuess(gameState.currentGuess);

  const letterStatuses = useMemo(() => {
    const statuses: Record<string, LetterStatus> = {};
    gameState.guesses.forEach((guess) => {
      const statuses_ = checkGuess(guess);
      guess.split('').forEach((letter, i) => {
        const current = statuses[letter];
        const newStatus = statuses_[i];
        if (!current || priority(newStatus) > priority(current)) {
          statuses[letter] = newStatus;
        }
      });
    });
    return statuses;
  }, [gameState.guesses, checkGuess]);

  const priority = (status: LetterStatus): number => {
    switch (status) {
      case 'correct': return 3;
      case 'present': return 2;
      case 'absent': return 1;
      default: return 0;
    }
  };

  const addLetter = useCallback((letter: string) => {
    if (isGameOver || gameState.currentGuess.length >= WORD_LENGTH) return;
    setGameState(prev => ({
      ...prev,
      currentGuess: prev.currentGuess + letter,
    }));
    setAnimationKey(k => k + 1);
  }, [isGameOver, gameState.currentGuess.length]);

  const removeLetter = useCallback(() => {
    if (isGameOver || gameState.currentGuess.length === 0) return;
    setGameState(prev => ({
      ...prev,
      currentGuess: prev.currentGuess.slice(0, -1),
    }));
    setAnimationKey(k => k + 1);
  }, [isGameOver]);

  const enterGuess = useCallback(() => {
    if (isGameOver || !canEnter) return;

    const guess = gameState.currentGuess;
    const statuses = checkGuess(guess);
    const isWin = statuses.every(s => s === 'correct');
    const isLoss = !isWin && gameState.guesses.length === MAX_ATTEMPTS - 1;

    setGameState(prev => ({
      ...prev,
      guesses: [...prev.guesses, guess],
      currentGuess: '',
      gameStatus: isWin ? 'won' : isLoss ? 'lost' : 'playing',
    }));

    if (isWin) {
      recordWin(prev.guesses.length + 1);
    } else if (isLoss) {
      recordLoss();
    }

    setAnimationKey(k => k + 1);
  }, [isGameOver, canEnter, gameState.currentGuess, gameState.guesses.length, checkGuess, recordWin, recordLoss]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (isGameOver) return;

    if (e.key === 'Enter') {
      enterGuess();
    } else if (e.key === 'Backspace') {
      removeLetter();
    } else if (/^[a-z]$/i.test(e.key)) {
      addLetter(e.key.toLowerCase());
    }
  }, [isGameOver, addLetter, removeLetter, enterGuess]);

  const newGame = useCallback(() => {
    setGameState({
      guesses: [],
      currentGuess: '',
      gameStatus: 'playing',
      answer: dailyWord,
      gameDate: getTodayString(),
    });
    setAnimationKey(k => k + 1);
  }, [dailyWord]);

  return {
    gameState,
    dailyWord: gameState.answer,
    currentRow,
    isGameOver,
    canEnter,
    letterStatuses,
    showStats,
    setShowStats,
    showSettings,
    setShowSettings,
    animationKey,
    addLetter,
    removeLetter,
    enterGuess,
    handleKeyDown,
    newGame,
    stats: stats,
  };
}