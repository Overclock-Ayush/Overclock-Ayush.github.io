import SectionHeading from '../components/SectionHeading.jsx';
import TimelineItem from '../components/TimelineItem.jsx';
import { education } from '../data/profile.js';

export default function Education() {
  return (
    <section id="education" className="section-shell py-24 sm:py-28">
      <SectionHeading eyebrow="// education" title="Academic background" />

      <div className="mt-12 max-w-2xl">
        {education.map((edu, i) => (
          <TimelineItem
            key={edu.id}
            title={edu.degree}
            subtitle={edu.institution}
            duration={edu.duration}
            detail={edu.detail}
            featured={edu.current}
            isLast={i === education.length - 1}
            delay={i * 0.08}
          />
        ))}
      </div>
    </section>
  );
}
