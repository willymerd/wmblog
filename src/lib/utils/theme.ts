/**
 * Theme utilities for managing light/dark mode
 */

export type Theme = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

const THEME_KEY = 'theme';
const THEME_ATTRIBUTE = 'data-theme';
const DARK_CLASS = 'dark';

/**
 * Get the current theme from localStorage
 */
export function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  
  try {
    return localStorage.getItem(THEME_KEY) as Theme | null;
  } catch {
    return null;
  }
}

/**
 * Store theme in localStorage
 */
export function setStoredTheme(theme: Theme): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore localStorage errors
  }
}

/**
 * Get system theme preference
 */
export function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light';
  
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Resolve theme to actual light/dark value
 */
export function resolveTheme(theme: Theme): ResolvedTheme {
  if (theme === 'system') {
    return getSystemTheme();
  }
  return theme;
}

/**
 * Apply theme to document
 */
export function applyTheme(theme: ResolvedTheme): void {
  if (typeof document === 'undefined') return;
  
  const html = document.documentElement;
  
  if (theme === 'dark') {
    html.classList.add(DARK_CLASS);
  } else {
    html.classList.remove(DARK_CLASS);
  }
  
  html.setAttribute(THEME_ATTRIBUTE, theme);
}

/**
 * Get current resolved theme from document
 */
export function getCurrentTheme(): ResolvedTheme {
  if (typeof document === 'undefined') return 'light';
  
  return document.documentElement.classList.contains(DARK_CLASS) ? 'dark' : 'light';
}

/**
 * Initialize theme system
 */
export function initializeTheme(): ResolvedTheme {
  const stored = getStoredTheme();
  const theme = stored || 'system';
  const resolved = resolveTheme(theme);
  
  applyTheme(resolved);
  
  return resolved;
}

/**
 * Toggle between light and dark themes
 */
export function toggleTheme(): ResolvedTheme {
  const current = getCurrentTheme();
  const newTheme: ResolvedTheme = current === 'dark' ? 'light' : 'dark';
  
  applyTheme(newTheme);
  setStoredTheme(newTheme);
  
  return newTheme;
}

/**
 * Set specific theme
 */
export function setTheme(theme: Theme): ResolvedTheme {
  const resolved = resolveTheme(theme);
  
  applyTheme(resolved);
  setStoredTheme(theme);
  
  return resolved;
}

/**
 * Listen for system theme changes
 */
export function watchSystemTheme(callback: (theme: ResolvedTheme) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  
  const handler = (e: MediaQueryListEvent) => {
    const stored = getStoredTheme();
    if (!stored || stored === 'system') {
      const systemTheme = e.matches ? 'dark' : 'light';
      applyTheme(systemTheme);
      callback(systemTheme);
    }
  };
  
  mediaQuery.addEventListener('change', handler);
  
  return () => {
    mediaQuery.removeEventListener('change', handler);
  };
}

/**
 * Theme script to prevent FOUC - should be inlined in <head>
 */
export const themeScript = `
(function() {
  function getStoredTheme() {
    try {
      return localStorage.getItem('theme');
    } catch {
      return null;
    }
  }
  
  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.setAttribute('data-theme', theme);
  }
  
  const stored = getStoredTheme();
  const theme = stored === 'system' || !stored ? getSystemTheme() : stored;
  
  applyTheme(theme);
})();
`;

/**
 * Create theme context for React-like components
 */
export class ThemeManager {
  private listeners: Set<(theme: ResolvedTheme) => void> = new Set();
  private systemWatcher?: () => void;
  
  constructor() {
    this.init();
  }
  
  private init() {
    if (typeof window === 'undefined') return;
    
    // Initialize theme
    initializeTheme();
    
    // Watch system changes
    this.systemWatcher = watchSystemTheme((theme) => {
      this.notifyListeners(theme);
    });
  }
  
  private notifyListeners(theme: ResolvedTheme) {
    this.listeners.forEach(listener => listener(theme));
  }
  
  getCurrentTheme(): ResolvedTheme {
    return getCurrentTheme();
  }
  
  getStoredTheme(): Theme {
    return getStoredTheme() || 'system';
  }
  
  setTheme(theme: Theme): ResolvedTheme {
    const resolved = setTheme(theme);
    this.notifyListeners(resolved);
    return resolved;
  }
  
  toggleTheme(): ResolvedTheme {
    const resolved = toggleTheme();
    this.notifyListeners(resolved);
    return resolved;
  }
  
  subscribe(listener: (theme: ResolvedTheme) => void): () => void {
    this.listeners.add(listener);
    
    return () => {
      this.listeners.delete(listener);
    };
  }
  
  destroy() {
    this.systemWatcher?.();
    this.listeners.clear();
  }
}

// Global theme manager instance
export const themeManager = new ThemeManager();