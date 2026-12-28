'use client';

import { useLayoutEffect, useState } from 'react';
import { ARRIVAL_KEY, endSpaceJump } from '@/lib/spaceJump';
import styles from './Arrival.module.css';

export default function Arrival() {
  const [active, setActive] = useState(false);

  useLayoutEffect(() => {
    if (sessionStorage.getItem(ARRIVAL_KEY) !== '1') return;
    sessionStorage.removeItem(ARRIVAL_KEY);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      endSpaceJump();
      return;
    }

    document.documentElement.dataset.arrival = 'in';
    setActive(true);
    endSpaceJump();
    const timer = window.setTimeout(() => {
      setActive(false);
      delete document.documentElement.dataset.arrival;
    }, 560);
    return () => {
      window.clearTimeout(timer);
      delete document.documentElement.dataset.arrival;
    };
  }, []);

  if (!active) return null;
  return <div className={styles.veil} aria-hidden="true" />;
}
