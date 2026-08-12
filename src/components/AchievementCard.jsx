import { Trophy } from 'lucide-react';
import Reveal from './Reveal.jsx';

export default function AchievementCard({ achievement, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div className="card-surface relative overflow-hidden p-7 sm:p-8">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber/10 blur-2xl" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-amber-deep dark:text-amber">
              <Trophy size={14} />
              {achievement.date}
            </span>
            <h3 className="mt-2 font-display text-xl font-semibold text-ink-900 dark:text-paper-50">
              {achievement.label}
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-600 dark:text-paper-300">
              {achievement.description}
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-amber/30 bg-amber/5 px-6 py-5 text-center dark:border-amber/25 dark:bg-amber/10">
            <p className="font-display text-3xl font-bold text-gradient sm:text-4xl">{achievement.stat}</p>
            <p className="mt-1 max-w-[14rem] font-mono text-[11px] leading-snug text-ink-600 dark:text-paper-300">
              {achievement.statLabel}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
