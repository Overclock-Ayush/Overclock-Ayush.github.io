import { useEffect, useMemo, useRef, useState } from 'react';

/**
 * Renders a block of code lines with a one-time typewriter effect.
 * Falls back to showing the full snippet instantly when the user has
 * requested reduced motion.
 */
export default function TypedCode({ lines, speed = 18, startDelay = 400, className = '' }) {
  const fullText = useMemo(() => lines.join('\n'), [lines]);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);
  const reduceMotion = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    if (reduceMotion.current) {
      setTyped(fullText);
      setDone(true);
      return undefined;
    }

    let i = 0;
    let timeoutId;
    let intervalId;

    timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        i += 1;
        setTyped(fullText.slice(0, i));
        if (i >= fullText.length) {
          clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [fullText, speed, startDelay]);

  const renderedLines = typed.split('\n');

  return (
    <pre
      className={`overflow-x-auto whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed sm:text-sm ${className}`}
      aria-label={fullText}
    >
      <code>
        {renderedLines.map((line, idx) => (
          <span key={idx} className="block">
            {line}
            {idx === renderedLines.length - 1 && (
              <span
                className={`ml-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] bg-amber align-middle ${
                  done ? 'animate-blink' : ''
                }`}
                aria-hidden="true"
              />
            )}
          </span>
        ))}
      </code>
    </pre>
  );
}
