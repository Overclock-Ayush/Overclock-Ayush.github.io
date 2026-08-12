import SectionHeading from '../components/SectionHeading.jsx';
import TimelineItem from '../components/TimelineItem.jsx';
import { experience } from '../data/profile.js';

export default function Experience() {
  return (
    <section id="experience" className="bg-paper-100/60 py-24 dark:bg-ink-800/30 sm:py-28">
      <div className="section-shell">
        <SectionHeading eyebrow="// experience" title="Where I've worked" />

        <div className="mt-12 max-w-2xl">
          {experience.map((exp, i) => (
            <TimelineItem
              key={exp.id}
              title={exp.role}
              subtitle={exp.org}
              duration={exp.duration}
              points={exp.points}
              tech={exp.tech}
              featured={exp.featured}
              isLast={i === experience.length - 1}
              delay={i * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
