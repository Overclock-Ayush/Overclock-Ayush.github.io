import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { navLinks, personal } from '../data/profile.js';
import useActiveSection from '../hooks/useActiveSection.js';

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNavClick = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ink-200/70 bg-white/80 backdrop-blur-md dark:border-ink-700/70 dark:bg-ink-900/75'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between">
        <a
          href="#hero"
          onClick={handleNavClick('hero')}
          className="flex items-center gap-1.5 font-display text-[17px] font-semibold tracking-tight text-ink-900 dark:text-paper-50"
        >
          <span className="font-mono text-amber-deep dark:text-amber">{'>'}</span>
          {personal.name}
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={handleNavClick(link.id)}
                  className={`relative rounded-lg px-3 py-2 font-mono text-[13px] transition-colors duration-200 ${
                    isActive
                      ? 'text-amber-deep dark:text-amber'
                      : 'text-ink-600 hover:text-ink-900 dark:text-paper-300 dark:hover:text-paper-50'
                  }`}
                >
                  <span className="text-ink-400 dark:text-ink-500">// </span>
                  {link.label.toLowerCase()}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-0.5 left-3 right-3 h-px bg-amber-deep dark:bg-amber"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a href={personal.resumeFile} download className="btn-secondary !px-4 !py-2 text-[13px]">
            <Download size={15} />
            Resume
          </a>
          <a href="#contact" onClick={handleNavClick('contact')} className="btn-primary !px-4 !py-2 text-[13px]">
            Let&rsquo;s Connect
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-800 dark:border-ink-600 dark:bg-ink-800 dark:text-paper-100"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-ink-200 bg-white/95 backdrop-blur-md dark:border-ink-700 dark:bg-ink-900/95 lg:hidden"
          >
            <ul className="section-shell flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={handleNavClick(link.id)}
                    className={`block rounded-lg px-3 py-2.5 font-mono text-sm ${
                      activeId === link.id
                        ? 'bg-amber/10 text-amber-deep dark:text-amber'
                        : 'text-ink-700 dark:text-paper-200'
                    }`}
                  >
                    <span className="text-ink-400 dark:text-ink-500">// </span>
                    {link.label.toLowerCase()}
                  </a>
                </li>
              ))}
              <li className="mt-2 flex gap-3 px-1">
                <a href={personal.resumeFile} download className="btn-secondary flex-1 text-[13px]">
                  <Download size={15} />
                  Resume
                </a>
                <a href="#contact" onClick={handleNavClick('contact')} className="btn-primary flex-1 text-[13px]">
                  Let&rsquo;s Connect
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
