import { useCallback } from 'react';
import { Key } from './ui/Key';
import { type LetterStatus } from '../types';

const ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['enter', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'backspace'],
];

interface KeyboardProps {
  letterStatuses: Record<string, LetterStatus>;
  onKeyClick: (key: string) => void;
  disabled?: boolean;
}

export function Keyboard({ letterStatuses, onKeyClick, disabled }: KeyboardProps) {
  const handleKey = useCallback((key: string) => {
    if (!disabled) onKeyClick(key);
  }, [onKeyClick, disabled]);

  return (
    <div className="keyboard" role="region" aria-label="On-screen keyboard">
      {ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((key, keyIndex) => (
            <Key
              key={keyIndex}
              key={key}
              label={key === 'enter' ? '↵' : key === 'backspace' ? '⌫' : key.toUpperCase()}
              status={letterStatuses[key] || 'pending'}
              isWide={key === 'enter' || key === 'backspace'}
              onClick={() => handleKey(key)}
              disabled={disabled}
            />
          ))}
        </div>
      ))}
    </div>
  );
}