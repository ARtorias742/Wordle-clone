import { useMemo } from 'react';
import { Tile } from './ui/Tile';
import { type GameState, type LetterStatus } from '../types';

interface BoardProps {
  gameState: GameState;
  letterStatuses: Record<string, LetterStatus>;
  animationKey: number;
}

export function Board({ gameState, letterStatuses, animationKey }: BoardProps) {
  const { guesses, currentGuess, gameStatus, answer, maxAttempts = 6, wordLength = 5 } = gameState;

  const rows = useMemo(() => {
    const rows: Array<{ guess: string; status: LetterStatus[]; isCurrent: boolean }> = [];

    // Previous guesses
    gameState.guesses.forEach((guess) => {
      rows.push({
        guess,
        status: guess.split('').map((_, i) => {
          // This would come from the checkGuess function
          // For now, we'll compute from letterStatuses
          return 'pending' as const;
        }),
        isCurrent: false,
      });
    });

    // Current guess
    if (gameStatus === 'playing' || gameStatus === 'lost') {
      rows.push({
        guess: currentGuess,
        status: Array(wordLength).fill('pending'),
        isCurrent: true,
      });
    }

    // Empty rows for remaining attempts
    while (rows.length < maxAttempts) {
      rows.push({
        guess: '',
        status: Array(wordLength).fill('pending'),
        isCurrent: false,
      });
    }

    return rows;
  }, [gameState.guesses, gameState.currentGuess, gameStatus, animationKey]);

  return (
    <div className="board" role="region" aria-label="Wordle board">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="board-row">
          {Array.from({ length: 5 }).map((_, colIndex) => (
            <Tile
              key={colIndex}
              letter={row.guess[colIndex] || ''}
              status={row.status[colIndex] || 'pending'}
              isCurrent={row.isCurrent}
              animationDelay={colIndex * 100}
            />
          ))}
        </div>
      ))}
    </div>
  );
}