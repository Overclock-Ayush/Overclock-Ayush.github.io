export default function SocialLink({ href, label, icon: Icon, className = '' }) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
      aria-label={label}
      title={label}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 bg-white
        text-ink-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-deep hover:text-amber-deep
        dark:border-ink-600 dark:bg-ink-800 dark:text-paper-200 dark:hover:border-amber dark:hover:text-amber ${className}`}
    >
      <Icon size={18} strokeWidth={1.8} />
    </a>
  );
}
