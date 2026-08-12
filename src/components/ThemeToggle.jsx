import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle, className = '' }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className={`group relative inline-flex h-9 w-9 items-center justify-center rounded-lg border
        border-ink-200 bg-white text-ink-700 transition-colors duration-200
        hover:border-amber-deep hover:text-amber-deep
        dark:border-ink-600 dark:bg-ink-800 dark:text-paper-200 dark:hover:border-amber dark:hover:text-amber
        ${className}`}
    >
      {isDark ? (
        <Sun size={17} strokeWidth={2} />
      ) : (
        <Moon size={17} strokeWidth={2} />
      )}
    </button>
  );
}
