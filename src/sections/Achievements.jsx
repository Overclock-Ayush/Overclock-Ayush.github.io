import { Users } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import AchievementCard from '../components/AchievementCard.jsx';
import { achievements, leadership } from '../data/profile.js';

export default function Achievements() {
  return (
    <section id="achievements" className="bg-paper-100/60 py-24 dark:bg-ink-800/30 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="// achievements"
          title="Competitive programming & recognition"
        />

        <div className="mt-12 space-y-4">
          {achievements.map((achievement, i) => (
            <AchievementCard key={achievement.id} achievement={achievement} delay={i * 0.08} />
          ))}
        </div>

        {leadership.length > 0 && (
          <div className="mt-6">
            {leadership.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.08}>
                <div className="card-surface flex flex-col gap-4 p-6 sm:flex-row sm:items-start">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-cyan-deep dark:bg-cyan/10 dark:text-cyan">
                    <Users size={18} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-[15px] font-semibold text-ink-900 dark:text-paper-50">
                        {item.org}
                      </h3>
                      <span className="font-mono text-xs text-ink-500 dark:text-paper-400">{item.duration}</span>
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {item.points.map((point, idx) => (
                        <li key={idx} className="flex gap-2 text-[13.5px] leading-relaxed text-ink-600 dark:text-paper-300">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-300 dark:bg-ink-500" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
