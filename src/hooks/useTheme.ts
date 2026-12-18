import { useState, useEffect, useCallback } from 'react';
import { getSettings, saveSettings, type StoredSettings } from '../utils/storage';

export function useTheme() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [systemPreference, setSystemPreference] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const settings = getSettings();
    applyTheme(settings.darkMode);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemPreference(mediaQuery.matches ? 'dark' : 'light');

    const handleChange = (e: MediaQueryListEvent) => {
      setSystemPreference(e.matches ? 'dark' : 'light');
      const settings = getSettings();
      if (settings.darkMode === 'system') {
        applyTheme('system');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const applyTheme = useCallback((setting: 'light' | 'dark' | 'system') => {
    const prefersDark = systemPreference === 'dark';
    const isDark = setting === 'dark' || (setting === 'system' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
    setMode(isDark ? 'dark' : 'light');
  }, [systemPreference]);

  const toggleTheme = useCallback(() => {
    const settings = getSettings();
    const newMode = settings.darkMode === 'dark' ? 'light' : 'dark';
    saveSettings({ ...settings, darkMode: newMode });
    applyTheme(newMode);
  }, [applyTheme]);

  const setTheme = useCallback((newSetting: 'light' | 'dark' | 'system') => {
    const settings = getSettings();
    saveSettings({ ...settings, darkMode: newSetting });
    applyTheme(newSetting);
  }, [applyTheme]);

  return {
    mode,
    systemPreference,
    themeSetting: getSettings().darkMode,
    setTheme,
    toggleTheme,
  };
}