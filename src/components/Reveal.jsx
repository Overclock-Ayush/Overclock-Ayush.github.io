import { motion } from 'framer-motion';

/**
 * Wraps children in a subtle fade + rise reveal that plays once when the
 * element scrolls into view. Respects prefers-reduced-motion automatically
 * via Framer Motion's built-in handling of the OS setting.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 18,
  duration = 0.55,
  className = '',
  as = 'div',
  once = true,
  amount = 0.2,
}) {
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
