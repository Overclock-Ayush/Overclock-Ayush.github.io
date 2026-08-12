import { Award } from 'lucide-react';
import Reveal from './Reveal.jsx';

export default function CertificationCard({ cert, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div className="card-surface flex h-full items-start gap-4 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-glow">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber/10 text-amber-deep dark:bg-amber/10 dark:text-amber">
          <Award size={18} />
        </span>
        <div>
          <h3 className="font-display text-[15px] font-semibold leading-snug text-ink-900 dark:text-paper-50">
            {cert.name}
          </h3>
          <p className="mt-1 text-sm text-ink-600 dark:text-paper-300">{cert.issuer}</p>
          <p className="mt-1 font-mono text-xs text-ink-500 dark:text-paper-400">{cert.date}</p>
        </div>
      </div>
    </Reveal>
  );
}
