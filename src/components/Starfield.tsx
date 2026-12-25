'use client';

import { useEffect, useRef } from 'react';
import styles from './Starfield.module.css';

type Star = {
  x: number;
  y: number;
  r: number;
  a: number;
  tw: number;
  vx: number;
  vy: number;
  gold: boolean;
  bit: string | null;
};

const BITS = ['0', '1', '01', '10', '101', '010'];

function makeStar(w: number, h: number, anywhere: boolean): Star {
  const gold = Math.random() < 0.16;
  const isBit = Math.random() < 0.16;
  const bit = isBit ? BITS[Math.floor(Math.random() * BITS.length)] : null;
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : h + 18,
    r: gold ? 1.15 + Math.random() * 1.15 : 0.35 + Math.random() * 1.05,
    a: bit ? 0.18 + Math.random() * 0.28 : 0.22 + Math.random() * 0.62,
    tw: Math.random() * Math.PI * 2,
    vx: (Math.random() - 0.5) * 0.12,
    vy: -(bit ? 0.09 + Math.random() * 0.16 : 0.05 + Math.random() * 0.16),
    gold,
    bit,
  };
}

export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars: Star[] = [];
    let frameId = 0;
    let alive = true;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(48, Math.min(150, Math.round((w * h) / 16000)));
      stars = Array.from({ length: count }, () => makeStar(w, h, true));
    }

    function paint(time: number) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx!.clearRect(0, 0, w, h);

      for (const star of stars) {
        if (!reduced) {
          star.x += star.vx;
          star.y += star.vy;
          star.tw += 0.012;
          if (star.y < -8) {
            Object.assign(star, makeStar(w, h, false));
          } else if (star.x < -8) {
            star.x = w + 8;
          } else if (star.x > w + 8) {
            star.x = -8;
          }
        }

        const flicker = reduced ? 1 : 0.45 + (Math.sin(star.tw) * 0.5 + 0.5) * 0.55;
        const alpha = star.a * flicker;
        const color = star.gold
          ? `rgba(196, 165, 116, ${alpha})`
          : `rgba(240, 237, 232, ${alpha})`;
        ctx!.fillStyle = color;
        ctx!.shadowColor = star.gold ? 'rgba(196, 165, 116, 0.7)' : 'rgba(240, 237, 232, 0.55)';

        if (star.bit) {
          ctx!.font = '500 10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
          ctx!.shadowBlur = 5;
          ctx!.fillText(star.bit, star.x, star.y);
        } else {
          if (star.r > 1.35) {
            ctx!.shadowBlur = 8;
          } else {
            ctx!.shadowBlur = 0;
          }
          ctx!.beginPath();
          ctx!.arc(star.x, star.y, star.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      ctx!.shadowBlur = 0;
    }

    function loop(time: number) {
      if (!alive) return;
      paint(time);
      if (!reduced) frameId = requestAnimationFrame(loop);
    }

    function onResize() {
      resize();
      if (reduced) paint(0);
    }

    function onVisibility() {
      if (reduced) return;
      if (document.hidden) {
        cancelAnimationFrame(frameId);
        return;
      }
      frameId = requestAnimationFrame(loop);
    }

    resize();
    frameId = requestAnimationFrame(loop);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      alive = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className={styles.canvas} aria-hidden="true" />;
}
