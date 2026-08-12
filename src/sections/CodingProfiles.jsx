import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { codingProfiles } from '../data/profile.js';

const icons = {
  github: Github,
  leetcode: Code2,
  linkedin: Linkedin,
};

export default function CodingProfiles() {
  return (
    <section className="bg-paper-100/60 py-24 dark:bg-ink-800/30 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="// coding-profiles"
          title="Find me where the code lives"
          description="Version-controlled work, algorithmic practice, and professional history — three different views of the same engineer."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {codingProfiles.map((profile, i) => {
            const Icon = icons[profile.id] || Github;
            return (
              <Reveal key={profile.id} delay={i * 0.08}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface group flex h-full flex-col p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-glow"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber/10 text-amber-deep dark:bg-amber/10 dark:text-amber">
                      <Icon size={18} />
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-ink-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-deep dark:text-ink-500 dark:group-hover:text-amber"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-semibold text-ink-900 dark:text-paper-50">
                    {profile.platform}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600 dark:text-paper-300">
                    {profile.description}
                  </p>
                  <span className="mt-4 font-mono text-[12.5px] font-medium text-ink-800 dark:text-paper-100">
                    {profile.cta}
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
