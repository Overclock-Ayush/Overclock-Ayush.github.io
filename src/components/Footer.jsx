import { ArrowUp, Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { personal } from '../data/profile.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-200 bg-white dark:border-ink-700 dark:bg-ink-900">
      <div className="section-shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 font-display text-base font-semibold text-ink-900 dark:text-paper-50">
            <span className="font-mono text-amber-deep dark:text-amber">{'>'}</span>
            {personal.name}
          </p>
          <p className="mt-1 font-mono text-xs text-ink-500 dark:text-paper-400">
            Built with React &amp; curiosity.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-600 transition-colors hover:border-amber-deep hover:text-amber-deep dark:border-ink-600 dark:text-paper-300 dark:hover:border-amber dark:hover:text-amber"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-600 transition-colors hover:border-amber-deep hover:text-amber-deep dark:border-ink-600 dark:text-paper-300 dark:hover:border-amber dark:hover:text-amber"
          >
            <Github size={16} />
          </a>
          <a
            href={personal.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-600 transition-colors hover:border-amber-deep hover:text-amber-deep dark:border-ink-600 dark:text-paper-300 dark:hover:border-amber dark:hover:text-amber"
          >
            <Code2 size={16} />
          </a>
          <a
            href={personal.socials.email}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-600 transition-colors hover:border-amber-deep hover:text-amber-deep dark:border-ink-600 dark:text-paper-300 dark:hover:border-amber dark:hover:text-amber"
          >
            <Mail size={16} />
          </a>
        </div>

        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
          <p className="font-mono text-xs text-ink-500 dark:text-paper-400">
            &copy; {year} {personal.name}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 font-mono text-xs text-ink-600 transition-colors hover:text-amber-deep dark:text-paper-300 dark:hover:text-amber"
          >
            Back to top
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
