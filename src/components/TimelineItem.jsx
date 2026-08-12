import Reveal from './Reveal.jsx';

export default function TimelineItem({
  title,
  subtitle,
  duration,
  detail,
  points,
  tech,
  featured = false,
  isLast = false,
  delay = 0,
}) {
  return (
    <Reveal delay={delay} className="relative flex gap-5 sm:gap-6">
      {/* Rail */}
      <div className="flex flex-col items-center">
        <span
          className={`mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 ${
            featured
              ? 'border-amber-deep bg-amber-deep dark:border-amber dark:bg-amber'
              : 'border-ink-300 bg-white dark:border-ink-500 dark:bg-ink-800'
          }`}
        />
        {!isLast && <span className="w-px flex-1 bg-ink-200 dark:bg-ink-700" />}
      </div>

      {/* Content */}
      <div className={`flex-1 pb-10 ${isLast ? 'pb-1' : ''}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-paper-50">{title}</h3>
          <span className="font-mono text-xs text-ink-500 dark:text-paper-400">{duration}</span>
        </div>
        <p className="mt-0.5 text-sm font-medium text-ink-600 dark:text-paper-300">{subtitle}</p>
        {detail && <p className="mt-0.5 font-mono text-xs text-amber-deep dark:text-amber">{detail}</p>}

        {points && points.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {points.map((point, i) => (
              <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-ink-600 dark:text-paper-300">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-300 dark:bg-ink-500" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {tech && tech.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <span key={t} className="chip !py-0.5 !text-[11px]">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}
