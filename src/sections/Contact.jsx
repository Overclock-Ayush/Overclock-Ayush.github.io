import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { personal } from '../data/profile.js';

const infoItems = [
  { icon: Mail, label: 'Email', value: personal.email, href: personal.socials.email },
  { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone.replace(/\s+/g, '')}` },
  { icon: Linkedin, label: 'LinkedIn', value: 'ayush-sahu', href: personal.socials.linkedin },
  { icon: Github, label: 'GitHub', value: 'Overclock-Ayush', href: personal.socials.github },
];

export default function Contact() {
  return (
    <section id="contact" className="section-shell py-24 sm:py-28">
      <SectionHeading
        eyebrow="// contact"
        title="Let's build something"
        description="Open to Software Engineering and Full-Stack Development roles. The fastest way to reach me is email — the form works too."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="space-y-3">
          {infoItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="card-surface flex items-center gap-4 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber/10 text-amber-deep dark:bg-amber/10 dark:text-amber">
                <item.icon size={17} />
              </span>
              <span>
                <span className="block font-mono text-[11px] text-ink-400 dark:text-paper-500">{item.label}</span>
                <span className="block text-sm font-medium text-ink-900 dark:text-paper-50">{item.value}</span>
              </span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
