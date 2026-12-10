import { createContext, useEffect, useState, type ReactNode } from 'react';
type Theme = 'dark' | 'light';
export const ThemeContext = createContext<{theme: Theme; toggleTheme: () => void} | null>(null);
export function ThemeProvider({children}: {children: ReactNode}) {
  const [theme, setTheme] = useState<Theme>(() => { try { return localStorage.getItem('ester-theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; } });
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('ester-theme', theme); } catch { /* Storage may be unavailable. */ } }, [theme]);
  return <ThemeContext.Provider value={{theme, toggleTheme: () => setTheme(t => t === 'dark' ? 'light' : 'dark')}}>{children}</ThemeContext.Provider>;
}
