import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { skillGroups } from '../data/profile.js';

export default function Skills() {
  return (
    <section id="skills" className="bg-paper-100/60 py-24 dark:bg-ink-800/30 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="// skills"
          title="Technology I reach for"
          description="Organized the way I'd hand it to a tech lead — by where it sits in the stack, not by how flashy it sounds."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} delay={(i % 4) * 0.06}>
              <div className="card-surface h-full p-6">
                <p className="font-mono text-[11.5px] text-ink-400 dark:text-ink-500">{group.comment}</p>
                <h3 className="mt-1 font-display text-[15px] font-semibold text-ink-900 dark:text-paper-50">
                  {group.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
