'use client';

import { useEffect, useState } from 'react';
import { PERSON } from '@/lib/data';
import Coder from './Coder';
import LetterDrop from './LetterDrop';
import styles from './Hero.module.css';

export default function Hero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setReady(true);
      return;
    }
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={styles.section} id="home" aria-label="Introduction">
      <div className={styles.nameMask}>
        <LetterDrop as="h1" text={PERSON.name} className={styles.name} active={ready} step={48} />
        <span className={`${styles.shine} ${ready ? styles.shineOn : ''}`} aria-hidden />
        <span className={`${styles.rule} ${ready ? styles.ruleIn : ''}`} aria-hidden />
      </div>

      <p
        className={`${styles.meta} ${ready ? styles.reveal : ''}`}
        style={{ animationDelay: '720ms' }}
      >
        <span>{PERSON.title}</span>
        <span className={styles.dot} aria-hidden>·</span>
        <span>{PERSON.location}</span>
        <span className={styles.dot} aria-hidden>·</span>
        <span className={styles.avail}>
          <span className={styles.availDot} aria-hidden />
          {PERSON.availability}
        </span>
      </p>

      <p
        className={`${styles.bio} ${ready ? styles.reveal : ''}`}
        style={{ animationDelay: '880ms' }}
      >
        {PERSON.hero}
      </p>

      <div
        className={`${styles.ctas} ${ready ? styles.reveal : ''}`}
        style={{ animationDelay: '1040ms' }}
      >
        <a href="#projects" className={styles.ctaPrimary}>See the work</a>
      </div>

      <div className={styles.scrollLine} aria-hidden>
        <span className={styles.scrollDot} />
      </div>

      <Coder />
    </section>
  );
}
