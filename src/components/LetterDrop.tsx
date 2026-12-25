'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './LetterDrop.module.css';

type Props = {
  text: string;
  as?: 'h1' | 'h2';
  className?: string;
  /** When provided, controls the reveal externally (Hero); otherwise reveals on scroll. */
  active?: boolean;
  baseDelay?: number;
  step?: number;
  lineClassName?: (lineIndex: number) => string;
  onReveal?: () => void;
};

export default function LetterDrop({
  text,
  as = 'h2',
  className = '',
  active,
  baseDelay = 0,
  step = 45,
  lineClassName,
  onReveal,
}: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [vis, setVis] = useState(false);
  const revealRef = useRef(onReveal);
  revealRef.current = onReveal;
  const isActive = active ?? vis;

  useEffect(() => {
    if (active !== undefined) {
      if (active) revealRef.current?.();
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVis(true);
      revealRef.current?.();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVis(true);
          revealRef.current?.();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  const Tag = as;
  let index = 0;

  return (
    <Tag ref={ref} className={`${styles.heading} ${className}`} aria-label={text.replace(/\n/g, ' ')}>
      {text.split('\n').map((line, li) => (
        <span key={li} className={`${styles.line} ${lineClassName?.(li) ?? ''}`} aria-hidden>
          {line.split(' ').map((word, wi) => (
            <span key={`${li}-${wi}`} className={styles.word}>
              {Array.from(word).map((ch, ci) => {
                const delay = baseDelay + index * step;
                index += 1;
                return (
                  <span key={ci} className={styles.letterMask}>
                    <span
                      className={`${styles.letter} ${isActive ? styles.letterIn : ''}`}
                      style={{ transitionDelay: `${delay}ms` }}
                    >
                      {ch}
                    </span>
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
