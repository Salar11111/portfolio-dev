'use client';

import { useLayoutEffect } from 'react';
import { ARRIVAL_KEY, endSpaceJump } from '@/lib/spaceJump';

export default function Arrival() {
  useLayoutEffect(() => {
    if (sessionStorage.getItem(ARRIVAL_KEY) !== '1') return;
    sessionStorage.removeItem(ARRIVAL_KEY);
    endSpaceJump();
    document.documentElement.dataset.arrival = 'in';
    const timer = window.setTimeout(() => {
      delete document.documentElement.dataset.arrival;
    }, 280);
    return () => {
      window.clearTimeout(timer);
      delete document.documentElement.dataset.arrival;
    };
  }, []);

  return null;
}
