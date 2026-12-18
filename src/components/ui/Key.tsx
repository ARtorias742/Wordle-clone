import { type LetterStatus } from '../../types';

interface KeyProps {
  key: string;
  label: string;
  status: LetterStatus;
  isWide?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function Key({ key, label, status, isWide, onClick, disabled }: KeyProps) {
  return (
    <button
      type="button"
      className={`key ${status} ${isWide ? 'wide' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={key === 'enter' ? 'Enter' : key === 'backspace' ? 'Backspace' : key}
      aria-pressed={status !== 'pending'}
    >
      <span className="key-label">{label}</span>
    </button>
  );
}