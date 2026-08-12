import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';

export default function ProjectCard({ project, featured = false }) {
  const { name, date, tagline, description, tech, tags, points, stack, github, demo } = project;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`card-surface group flex h-full flex-col overflow-hidden p-6 sm:p-7 ${
        featured ? 'lg:p-8' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink-900 dark:text-paper-50">{name}</h3>
          <p className="mt-1 font-mono text-xs text-ink-500 dark:text-paper-400">{date}</p>
        </div>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${name} on GitHub`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-200
              text-ink-600 transition-colors duration-200 group-hover:border-amber-deep group-hover:text-amber-deep
              dark:border-ink-600 dark:text-paper-300 dark:group-hover:border-amber dark:group-hover:text-amber"
          >
            <Github size={16} />
          </a>
        )}
      </div>

      <p className="mt-3 text-[15px] font-medium leading-snug text-ink-800 dark:text-paper-100">{tagline}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-paper-300">{description}</p>

      {stack && (
        <div className="mt-5 flex flex-wrap items-center gap-1.5 font-mono text-[11.5px] text-ink-500 dark:text-paper-400">
          <span className="rounded-md bg-paper-100 px-2 py-1 dark:bg-ink-700/70">{stack.frontend}</span>
          <span aria-hidden="true">&rarr;</span>
          <span className="rounded-md bg-paper-100 px-2 py-1 dark:bg-ink-700/70">{stack.backend}</span>
          <span aria-hidden="true">&rarr;</span>
          <span className="rounded-md bg-paper-100 px-2 py-1 dark:bg-ink-700/70">{stack.database}</span>
        </div>
      )}

      <ul className="mt-5 space-y-2">
        {points.map((point, i) => (
          <li key={i} className="flex gap-2 text-[13.5px] leading-relaxed text-ink-600 dark:text-paper-300">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-deep dark:bg-amber" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="chip !py-0.5 !text-[11px]">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-ink-100 pt-4 dark:border-ink-700">
        {tech.map((t, i) => (
          <span key={t} className="flex items-center gap-2 font-mono text-[11px] text-ink-500 dark:text-paper-400">
            {i > 0 && <span className="text-ink-300 dark:text-ink-600" aria-hidden="true">&middot;</span>}
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4 pt-1">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[12.5px] font-medium text-ink-800 transition-colors hover:text-amber-deep dark:text-paper-100 dark:hover:text-amber"
          >
            View on GitHub
            <ArrowUpRight size={13} />
          </a>
        )}
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[12.5px] font-medium text-ink-800 transition-colors hover:text-amber-deep dark:text-paper-100 dark:hover:text-amber"
          >
            Live Demo
            <ArrowUpRight size={13} />
          </a>
        )}
      </div>
    </motion.article>
  );
}
