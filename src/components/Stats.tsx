import { useEffect, useRef } from 'react';
import { type Stats } from '../hooks/useStats';

interface StatsProps {
  stats: Stats;
  isOpen: boolean;
  onClose: () => void;
}

export function Stats({ stats, isOpen, onClose }: StatsProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      modalRef.current?.focus();
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { stats: gameStats, winRate, maxGuess } = stats;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="stats-title">
      <div
        ref={modalRef}
        className="modal stats-modal"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        <header className="modal-header">
          <h2 id="stats-title">Statistics</h2>
          <button className="close-button" onClick={onClose} aria-label="Close statistics">
            ×
          </button>
        </header>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-value">{gameStats.gamesPlayed}</span>
            <span className="stat-label">Played</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{winRate}%</span>
            <span className="stat-label">Win %</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{gameStats.currentStreak}</span>
            <span className="stat-label">Current Streak</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{gameStats.maxStreak}</span>
            <span className="stat-label">Max Streak</span>
          </div>
        </div>

        <h3 className="distribution-title">Guess Distribution</h3>
        <div className="distribution">
          {[1, 2, 3, 4, 5, 6].map((guess) => {
            const count = gameStats.guessDistribution[guess] || 0;
            const percentage = gameStats.gamesWon > 0
              ? Math.round((count / gameStats.gamesWon) * 100)
              : 0;
            return (
              <div key={guess} className="distribution-row">
                <span className="distribution-guess">{guess}</span>
                <div className="distribution-bar-container">
                  <div
                    className="distribution-bar"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="distribution-count">{count}</span>
              </div>
            );
          })}
        </div>

        <button className="close-button footer-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}