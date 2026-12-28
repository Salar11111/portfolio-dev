'use client';

import { useEffect, useRef } from 'react';
import { FLOAT_LOGOS } from '@/lib/floatLogos';
import { SPACE_JUMP_END_EVENT, SPACE_JUMP_EVENT, SPACE_JUMP_MS } from '@/lib/spaceJump';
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
  ang: number;
  dist: number;
};

type DriftLogo = {
  x: number;
  y: number;
  size: number;
  a: number;
  tw: number;
  vx: number;
  vy: number;
  gold: boolean;
  paths: Path2D[];
  ang: number;
  dist: number;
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
    ang: 0,
    dist: 0,
  };
}

function makeLogo(w: number, h: number, anywhere: boolean, paths: Path2D[]): DriftLogo {
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : h + 28,
    size: 14 + Math.random() * 4,
    a: 0.16 + Math.random() * 0.12,
    tw: Math.random() * Math.PI * 2,
    vx: (Math.random() - 0.5) * 0.08,
    vy: -(0.06 + Math.random() * 0.1),
    gold: Math.random() < 0.16,
    paths,
    ang: 0,
    dist: 0,
  };
}

function seedPolar(item: { x: number; y: number; ang: number; dist: number }, cx: number, cy: number) {
  const dx = item.x - cx;
  const dy = item.y - cy;
  item.ang = Math.atan2(dy, dx);
  item.dist = Math.max(3, Math.hypot(dx, dy));
}

function logoCount(w: number, h: number) {
  return Math.max(5, Math.min(10, Math.round((w * h) / 130000)));
}

export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const logoPaths = FLOAT_LOGOS.map((logo) => logo.paths.map((d) => new Path2D(d)));
    let stars: Star[] = [];
    let logos: DriftLogo[] = [];
    let frameId = 0;
    let alive = true;
    let warping = false;
    let jumpStart = 0;
    let lastWarpNow = 0;
    let cruiseStars = 0;

    function pickLogoPaths() {
      return logoPaths[Math.floor(Math.random() * logoPaths.length)];
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(48, Math.min(150, Math.round((w * h) / 16000)));
      stars = Array.from({ length: count }, () => makeStar(w, h, true));
      logos = Array.from({ length: logoCount(w, h) }, () => makeLogo(w, h, true, pickLogoPaths()));
    }

    function beginWarp() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;
      warping = true;
      jumpStart = performance.now();
      lastWarpNow = jumpStart;
      cruiseStars = stars.length;
      for (const star of stars) seedPolar(star, cx, cy);
      for (const logo of logos) seedPolar(logo, cx, cy);
    }

    function endWarp() {
      if (!warping) return;
      warping = false;
      jumpStart = 0;
      resize();
    }

    function paintWarp(now: number) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;
      const dt = Math.min(2.2, Math.max(0.35, (now - lastWarpNow) / 16.67));
      lastWarpNow = now;
      const t = Math.min(1, (now - jumpStart) / SPACE_JUMP_MS);
      const rush = t * t * t;
      const reach = Math.hypot(w, h) * 0.62;
      const warpStars = Math.max(cruiseStars, Math.min(280, Math.round((w * h) / 4800)));
      const targetStars = cruiseStars + Math.round((warpStars - cruiseStars) * rush);
      while (stars.length < targetStars) {
        const star = makeStar(w, h, true);
        seedPolar(star, cx, cy);
        stars.push(star);
      }

      ctx!.clearRect(0, 0, w, h);
      ctx!.fillStyle = `rgba(0, 0, 0, ${0.06 + rush * 0.28})`;
      ctx!.fillRect(0, 0, w, h);

      const spin = (0.007 + rush * 0.12) * dt;

      for (const star of stars) {
        star.dist += (0.28 + star.dist * 0.01) * (0.16 + rush * 12.4) * dt;
        star.ang += spin;
        if (star.dist > reach) {
          star.ang = Math.random() * Math.PI * 2;
          star.dist = 4 + Math.random() * 28;
        }
        const x = cx + Math.cos(star.ang) * star.dist;
        const y = cy + Math.sin(star.ang) * star.dist;
        const stretch = rush * (16 + star.r * 14 + rush * 130);
        const alpha = Math.min(0.95, star.a + rush * 0.35);
        const color = star.gold
          ? `rgba(196, 165, 116, ${alpha})`
          : `rgba(240, 237, 232, ${alpha})`;
        if (stretch < 2.2) {
          ctx!.fillStyle = color;
          ctx!.beginPath();
          ctx!.arc(x, y, star.r, 0, Math.PI * 2);
          ctx!.fill();
        } else {
          ctx!.strokeStyle = color;
          ctx!.lineWidth = Math.max(1, star.r * (1 + rush * 1.4));
          ctx!.lineCap = 'round';
          ctx!.beginPath();
          for (let i = 5; i >= 0; i -= 1) {
            const u = i / 5;
            const trailAng = star.ang - spin * 2.4 * u;
            const trailDist = Math.max(0, star.dist - stretch * u);
            const tx = cx + Math.cos(trailAng) * trailDist;
            const ty = cy + Math.sin(trailAng) * trailDist;
            if (i === 5) ctx!.moveTo(tx, ty);
            else ctx!.lineTo(tx, ty);
          }
          ctx!.stroke();
        }
      }

      for (const logo of logos) {
        logo.dist += (0.22 + logo.dist * 0.01) * (0.14 + rush * 10.2) * dt;
        logo.ang += spin;
        if (logo.dist > reach) {
          logo.ang = Math.random() * Math.PI * 2;
          logo.dist = 8 + Math.random() * 24;
          logo.paths = pickLogoPaths();
        }
        const x = cx + Math.cos(logo.ang) * logo.dist;
        const y = cy + Math.sin(logo.ang) * logo.dist;
        const scale = (logo.size / 24) * (1 + rush * 1.8);
        const alpha = Math.min(0.55, logo.a + rush * 0.2);
        ctx!.save();
        ctx!.translate(x, y);
        ctx!.rotate(logo.ang + Math.PI / 2);
        ctx!.scale(scale, scale);
        ctx!.translate(-12, -12);
        ctx!.fillStyle = logo.gold
          ? `rgba(196, 165, 116, ${alpha})`
          : `rgba(240, 237, 232, ${alpha})`;
        for (const path of logo.paths) ctx!.fill(path);
        ctx!.restore();
      }

      if (t > 0.88) {
        const blast = (t - 0.88) / 0.12;
        const maxR = Math.hypot(w, h) * 0.62;
        const core = ctx!.createRadialGradient(cx, cy, 0, cx, cy, 40 + blast * 180);
        core.addColorStop(0, `rgba(240, 237, 232, ${0.95 * (1 - blast * 0.35)})`);
        core.addColorStop(0.45, `rgba(240, 237, 232, ${0.28 * (1 - blast)})`);
        core.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx!.fillStyle = core;
        ctx!.fillRect(0, 0, w, h);

        ctx!.strokeStyle = `rgba(240, 237, 232, ${0.85 * (1 - blast)})`;
        ctx!.lineWidth = 2 + blast * 10;
        ctx!.beginPath();
        ctx!.arc(cx, cy, 18 + blast * maxR, 0, Math.PI * 2);
        ctx!.stroke();

        ctx!.strokeStyle = `rgba(196, 165, 116, ${0.55 * (1 - blast)})`;
        ctx!.lineWidth = 1.4;
        ctx!.beginPath();
        ctx!.arc(cx, cy, 8 + blast * maxR * 0.72, 0, Math.PI * 2);
        ctx!.stroke();
      }
    }

    function paint() {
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
          ctx!.shadowBlur = star.r > 1.35 ? 8 : 0;
          ctx!.beginPath();
          ctx!.arc(star.x, star.y, star.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      ctx!.shadowBlur = 0;

      for (const logo of logos) {
        if (!reduced) {
          logo.x += logo.vx;
          logo.y += logo.vy;
          logo.tw += 0.01;
          if (logo.y < -logo.size) {
            Object.assign(logo, makeLogo(w, h, false, pickLogoPaths()));
          } else if (logo.x < -logo.size) {
            logo.x = w + logo.size;
          } else if (logo.x > w + logo.size) {
            logo.x = -logo.size;
          }
        }

        const flicker = reduced ? 1 : 0.5 + (Math.sin(logo.tw) * 0.5 + 0.5) * 0.5;
        const alpha = logo.a * flicker;
        ctx!.save();
        ctx!.translate(logo.x, logo.y);
        ctx!.scale(logo.size / 24, logo.size / 24);
        ctx!.translate(-12, -12);
        ctx!.fillStyle = logo.gold
          ? `rgba(196, 165, 116, ${alpha})`
          : `rgba(240, 237, 232, ${alpha})`;
        for (const path of logo.paths) ctx!.fill(path);
        ctx!.restore();
      }
    }

    function loop(now: number) {
      if (!alive) return;
      if (warping) paintWarp(now);
      else paint();
      if (!reduced) frameId = requestAnimationFrame(loop);
    }

    function onResize() {
      if (warping) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas!.width = Math.floor(window.innerWidth * dpr);
        canvas!.height = Math.floor(window.innerHeight * dpr);
        ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
        return;
      }
      resize();
      if (reduced) paint();
    }

    function onJump() {
      if (reduced) return;
      beginWarp();
    }

    function onJumpEnd() {
      endWarp();
      if (reduced) paint();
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
    window.addEventListener(SPACE_JUMP_EVENT, onJump);
    window.addEventListener(SPACE_JUMP_END_EVENT, onJumpEnd);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      alive = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener(SPACE_JUMP_EVENT, onJump);
      window.removeEventListener(SPACE_JUMP_END_EVENT, onJumpEnd);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className={styles.canvas} aria-hidden="true" />;
}
