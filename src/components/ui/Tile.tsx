import { type LetterStatus } from '../../types';

interface TileProps {
  letter: string;
  status: LetterStatus;
  isCurrent?: boolean;
  animationDelay?: number;
}

export function Tile({ letter, status, isCurrent, animationDelay = 0 }: TileProps) {
  const statusClass = status === 'pending' && isCurrent ? 'current' : status;

  return (
    <div
      className={`tile ${statusClass}`}
      style={{ animationDelay: `${animationDelay}ms` }}
      aria-label={letter ? `${letter}, ${status}` : 'empty'}
      role="gridcell"
    >
      <span className="tile-letter">{letter.toUpperCase()}</span>
    </div>
  );
}