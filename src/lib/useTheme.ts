import { useCallback, useEffect, useState } from 'react';
export type Theme = 'light' | 'dark';
const key = 'ds-theme';
const preferred = (): Theme => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem(key) as Theme | null) ?? preferred());
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem(key, theme); }, [theme]);
  const toggleTheme = useCallback(() => setTheme((current) => (current === 'dark' ? 'light' : 'dark')), []);
  return { theme, setTheme, toggleTheme };
}
