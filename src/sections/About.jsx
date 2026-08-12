import { GraduationCap, Layers, Target, Terminal } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const pillars = [
  {
    icon: GraduationCap,
    title: 'Foundation',
    body: 'MCA graduate (CGPA 8.80) with a strong base in DSA, OOP, DBMS, Operating Systems, and system design.',
  },
  {
    icon: Layers,
    title: 'What I build',
    body: 'Full-stack applications on the MERN stack, backend services in Java and Node.js, and enterprise logic on the Salesforce platform (Apex, LWC).',
  },
  {
    icon: Terminal,
    title: 'How I work',
    body: 'SDLC and Agile practices, feature-branch Git workflows, and a habit of profiling and optimizing before calling something done.',
  },
  {
    icon: Target,
    title: 'What I\u2019m targeting',
    body: 'Software Engineering and Full-Stack Development roles where I can own real backend and product problems end to end.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-shell py-24 sm:py-28">
      <SectionHeading eyebrow="// about" title="A software engineer in the making, with the numbers to back it up." />

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {pillars.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.08}>
            <div className="card-surface h-full p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-glow">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber/10 text-amber-deep dark:bg-amber/10 dark:text-amber">
                <pillar.icon size={19} />
              </span>
              <h3 className="mt-4 font-display text-[15px] font-semibold text-ink-900 dark:text-paper-50">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-paper-300">{pillar.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
