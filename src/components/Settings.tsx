import { useEffect, useRef } from 'react';
import { useTheme } from '../hooks/useTheme';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Settings({ isOpen, onClose }: SettingsProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const { themeSetting, setTheme } = useTheme();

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

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <div
        ref={modalRef}
        className="modal settings-modal"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        <header className="modal-header">
          <h2 id="settings-title">Settings</h2>
          <button className="close-button" onClick={onClose} aria-label="Close settings">
            ×
          </button>
        </header>

        <div className="settings-content">
          <section className="setting-group">
            <h3>Theme</h3>
            <div className="theme-options">
              {(['light', 'dark', 'system'] as const).map((mode) => (
                <button
                  key={mode}
                  className={`theme-option ${themeSetting === mode ? 'active' : ''}`}
                  onClick={() => setTheme(mode)}
                >
                  <span className="theme-icon">
                    {mode === 'light' ? '☀️' : mode === 'dark' ? '🌙' : '💻'}
                  </span>
                  <span className="theme-label">
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="setting-group">
            <h3>Gameplay</h3>
            <label className="toggle-label">
              <input type="checkbox" defaultChecked={false} />
              <span>Hard Mode</span>
            </label>
            <label className="toggle-label">
              <input type="checkbox" defaultChecked={true} />
              <span>Animations</span>
            </label>
            <label className="toggle-label">
              <input type="checkbox" defaultChecked={false} />
              <span>Color Blind Mode</span>
            </label>
          </section>

          <section className="setting-group">
            <h3>Data</h3>
            <button className="danger-button" onClick={() => { if (confirm('Reset all statistics?')) { /* TODO */ } }}>
              Reset Statistics
            </button>
          </section>
        </div>

        <button className="close-button footer-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}