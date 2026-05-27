import { useState, useEffect } from 'react';

const THEME_KEY = 'taskflow-theme';

export function useTheme() {
  const [isDark, setIsDark] = useState(
    () => document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
      localStorage.setItem(THEME_KEY, 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem(THEME_KEY, 'light');
    }
  }, [isDark]);

  function toggleTheme() {
    const html = document.documentElement;
    html.classList.add('transition-colors', 'duration-[400ms]');
    setIsDark(d => !d);
    setTimeout(() => html.classList.remove('transition-colors', 'duration-[400ms]'), 420);
  }

  return { isDark, toggleTheme };
}
