import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Code2 } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import SocialLink from '../components/SocialLink.jsx';
import TypedCode from '../components/TypedCode.jsx';
import { personal } from '../data/profile.js';

const codeLines = [
  'const engineer = {',
  '  name: "Ayush Sahu",',
  '  role: "Full-Stack Software Engineer",',
  '  languages: ["Java", "JavaScript", "C++"],',
  '  stack: ["React", "Node.js", "Express", "MongoDB"],',
  '  rank: "Top 0.5% — TCS CodeVita",',
  '  status: "open to opportunities",',
  '};',
];

const scrollTo = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Background */}
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_10%,transparent_75%)]" />
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] h-[26rem] w-[26rem] rounded-full bg-amber/20 blur-[110px] dark:bg-amber/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-6rem] left-[-8%] h-[22rem] w-[22rem] rounded-full bg-cyan/20 blur-[110px] dark:bg-cyan/10"
        aria-hidden="true"
      />

      <div className="section-shell relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* Copy */}
        <div>
          <Reveal>
            <span className="eyebrow inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-deep dark:bg-amber" />
              // whoami
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink-900 dark:text-paper-50 sm:text-5xl lg:text-[3.4rem]">
              {personal.name}
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-3 text-lg font-medium text-gradient sm:text-xl">{personal.headline}</p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-600 dark:text-paper-300">
              {personal.summary}
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" onClick={scrollTo('projects')} className="btn-primary">
              View Projects
              <ArrowRight size={16} />
            </a>
            <a href={personal.resumeFile} download className="btn-secondary">
              <Download size={16} />
              Download Resume
            </a>
          </Reveal>

          <Reveal delay={0.3} className="mt-8 flex items-center gap-3">
            <SocialLink href={personal.socials.linkedin} label="LinkedIn" icon={Linkedin} />
            <SocialLink href={personal.socials.github} label="GitHub" icon={Github} />
            <SocialLink href={personal.socials.leetcode} label="LeetCode" icon={Code2} />
          </Reveal>
        </div>

        {/* Visual: profile photo + signature typed-code panel */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-48 sm:w-56 lg:w-64"
          >
            <div className="animate-float">
              <div className="absolute inset-0 -z-10 rounded-[1.75rem] bg-gradient-to-br from-amber/40 via-cyan/20 to-transparent blur-xl" />
              <picture>
                <source srcSet={personal.photo.webp} type="image/webp" />
                <img
                  src={personal.photo.jpg}
                  alt={`Portrait of ${personal.name}`}
                  width="256"
                  height="256"
                  className="relative aspect-square w-full rounded-[1.75rem] border border-ink-200/70 object-cover shadow-soft dark:border-ink-600"
                  loading="eager"
                  fetchPriority="high"
                />
              </picture>
            </div>
          </motion.div>

          <Reveal delay={0.35} className="relative mt-8">
            <div className="card-surface overflow-hidden">
              <div className="flex items-center gap-1.5 border-b border-ink-100 px-4 py-3 dark:border-ink-700">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                <span className="ml-3 font-mono text-[11px] text-ink-400 dark:text-paper-500">profile.js</span>
              </div>
              <div className="px-5 py-5">
                <TypedCode lines={codeLines} className="text-ink-700 dark:text-paper-200" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
