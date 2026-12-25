'use client';

import { useEffect, useRef, useState } from 'react';

interface Props {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'right';
}

export default function ClipReveal({ children, className = '', delay = 0, direction = 'up' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVis(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVis(true); observer.unobserve(el); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fromClip = direction === 'right' ? 'inset(0 100% 0 0)' : 'inset(14% 0 0 0)';
  const fromTransform = direction === 'up' ? 'translateY(18px)' : 'none';

  return (
    <div ref={ref} className={className}>
      <div
        style={{
          clipPath:   vis ? 'inset(0 0% 0 0)' : fromClip,
          opacity:    vis ? 1 : (direction === 'up' ? 0 : 1),
          transform:  vis ? 'none' : fromTransform,
          transition: `clip-path 900ms ${delay}ms cubic-bezier(0.22,1,0.36,1),
                       opacity   700ms ${delay}ms ease,
                       transform 900ms ${delay}ms cubic-bezier(0.22,1,0.36,1)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
