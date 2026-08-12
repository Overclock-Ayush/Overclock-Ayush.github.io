import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full
        border border-ink-200 bg-white/90 text-ink-800 shadow-soft-light backdrop-blur transition-all duration-200
        hover:-translate-y-1 hover:border-amber-deep hover:text-amber-deep
        dark:border-ink-600 dark:bg-ink-800/90 dark:text-paper-100 dark:hover:border-amber dark:hover:text-amber"
    >
      <ArrowUp size={18} />
    </button>
  );
}
