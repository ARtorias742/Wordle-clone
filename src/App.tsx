import { useEffect } from 'react';
import { useGame } from './hooks/useGame';
import { useTheme } from './hooks/useTheme';
import { Board } from './components/Board';
import { Keyboard } from './components/Keyboard';
import { Stats } from './components/Stats';
import { Settings } from './components/Settings';
import { type LetterStatus } from './types';

function App() {
  const {
    gameState,
    letterStatuses,
    showStats,
    setShowStats,
    showSettings,
    setShowSettings,
    animationKey,
    handleKeyDown,
    newGame,
  } = useGame();

  const { mode } = useTheme();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }, [mode]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const isGameOver = gameState.gameStatus !== 'playing';
  const remainingAttempts = 6 - gameState.guesses.length;

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">WORDLE</h1>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setShowSettings(true)} aria-label="Settings">
            ⚙️
          </button>
          <button className="icon-button" onClick={() => setShowStats(true)} aria-label="Statistics">
            📊
          </button>
        </div>
      </header>

      <main className="main">
        <div className="game-container">
          <div className="game-info">
            <div className="attempts-remaining" aria-live="polite">
              {isGameOver ? '' : `${remainingAttempts} attempt{remainingAttempts !== 1 ? 's' : ''} left`}
            </div>
          </div>

          <Board
            gameState={gameState}
            letterStatuses={letterStatuses}
            animationKey={animationKey}
          />

          <Keyboard
            letterStatuses={letterStatuses}
            onKeyClick={(key) => {
              if (key === 'enter') {
                // Handle enter
              } else if (key === 'backspace') {
                // Handle backspace
              } else {
                // Handle letter
              }
            }}
            disabled={isGameOver}
          />
        </div>

        {isGameOver && (
          <div className="game-over" role="alert" aria-live="polite">
            {gameState.gameStatus === 'won' ? (
              <>
                <h2 className="win-message">You got it!</h2>
                <p className="answer-reveal">The word was <strong>{gameState.answer.toUpperCase()}</strong></p>
              </>
            ) : (
              <>
                <h2 className="lose-message">Game Over</h2>
                <p className="answer-reveal">The word was <strong>{gameState.answer.toUpperCase()}</strong></p>
              </>
            )}
            <button className="new-game-button" onClick={newGame}>
              New Game
            </button>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>
          Built with React + TypeScript + Vite |{' '}
          <a href="https://github.com/ARtorias742/Wordle-clone" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </footer>

      <Stats stats={gameState.stats} isOpen={showStats} onClose={() => setShowStats(false)} />
      <Settings isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  );
}

export default App;