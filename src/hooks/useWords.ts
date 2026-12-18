import { useMemo } from 'react';
import { getDailyWord, isValidGuess, evaluateGuess, type LetterStatus } from '../utils/words';

export function useWords() {
  const dailyWord = useMemo(() => getDailyWord(), []);

  const validateGuess = (guess: string): boolean => {
    return isValidGuess(guess);
  };

  const checkGuess = (guess: string): LetterStatus[] => {
    return evaluateGuess(guess, dailyWord);
  };

  return {
    dailyWord,
    validateGuess,
    checkGuess,
  };
}