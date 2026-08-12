import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : 'text-left'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description && (
        <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-600 dark:text-paper-300 ${align === 'center' ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
