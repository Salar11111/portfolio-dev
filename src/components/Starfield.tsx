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

type WarpStar = {
  x: number;
  y: number;
  z: number;
  px: number;
  py: number;
  pz: number;
  r: number;
  a: number;
  gold: boolean;
};

const WARP_Z_NEAR = 14;
const WARP_Z_FAR = 1500;
const WARP_STAR_GOLD = 0.14;

function makeWarpStar(halfSpan: number): WarpStar {
  // Uniform screen-space placement: project a random point inside the frame
  // out to depth, so the tunnel is evenly populated with no center clumping.
  const ux = (Math.random() * 2 - 1) * halfSpan;
  const uy = (Math.random() * 2 - 1) * halfSpan;
  return {
    x: (ux * WARP_Z_FAR) / halfSpan,
    y: (uy * WARP_Z_FAR) / halfSpan,
    z: WARP_Z_FAR,
    px: 0,
    py: 0,
    pz: WARP_Z_FAR,
    r: 0.4 + Math.random() * 1.3,
    a: 0.35 + Math.random() * 0.6,
    gold: Math.random() < WARP_STAR_GOLD,
  };
}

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
    let warpStars: WarpStar[] = [];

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
      warping = true;
      jumpStart = performance.now();
      lastWarpNow = jumpStart;
      const count = Math.max(240, Math.min(520, Math.round((w * h) / 2600)));
      const halfSpan = Math.hypot(w, h) * 0.52;
      warpStars = Array.from({ length: count }, () => {
        const star = makeWarpStar(halfSpan);
        // Depth-biased: more stars in streak territory, fewer parked far away.
        star.z = WARP_Z_NEAR + Math.random() ** 1.35 * (WARP_Z_FAR - WARP_Z_NEAR);
        return star;
      });
    }

    function endWarp() {
      if (!warping) return;
      warping = false;
      jumpStart = 0;
      warpStars = [];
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
      // Smoothstep, not t^3: motion is visible from frame one, peaks at the cut.
      const s = t * t * (3 - 2 * t);
      const speed = 2.4 + 24 * s;
      const spin = (0.007 + 0.018 * s) * dt;
      const sinSpin = Math.sin(spin);
      const cosSpin = Math.cos(spin);
      const focal = Math.min(w, h) * 1.05;
      const margin = 160;

      ctx!.clearRect(0, 0, w, h);
      ctx!.fillStyle = `rgba(0, 0, 0, ${0.3 + s * 0.5})`;
      ctx!.fillRect(0, 0, w, h);

      for (const star of warpStars) {
        star.px = star.x;
        star.py = star.y;
        star.pz = star.z;
        star.z -= speed * dt;
        const nx = star.x * cosSpin - star.y * sinSpin;
        const ny = star.x * sinSpin + star.y * cosSpin;
        star.x = nx;
        star.y = ny;

        // Long exposure: extend the trail to ~2.8 frames of travel.
        const zTail = star.pz + (star.pz - star.z) * 1.8;
        const psx = cx + (star.px / zTail) * focal;
        const psy = cy + (star.py / zTail) * focal;
        const sx = cx + (star.x / star.z) * focal;
        const sy = cy + (star.y / star.z) * focal;

        if (star.z <= WARP_Z_NEAR || sx < -margin || sx > w + margin || sy < -margin || sy > h + margin) {
          const fresh = makeWarpStar(Math.hypot(w, h) * 0.52);
          star.x = fresh.x;
          star.y = fresh.y;
          star.z = WARP_Z_FAR;
          continue;
        }

        const depth = 1 - star.z / WARP_Z_FAR;
        const alpha = Math.min(0.95, (0.2 + depth) * (star.a + 0.35));
        const color = star.gold
          ? `rgba(196, 165, 116, ${alpha})`
          : `rgba(240, 237, 232, ${alpha})`;
        const len = Math.hypot(sx - psx, sy - psy);

        if (len < 2.2) {
          ctx!.fillStyle = color;
          ctx!.beginPath();
          ctx!.arc(sx, sy, star.r * (0.6 + depth), 0, Math.PI * 2);
          ctx!.fill();
          continue;
        }

        ctx!.lineCap = 'round';
        const lw = star.r * (0.7 + depth * 2.8);
        if (len > 26) {
          const trail = ctx!.createLinearGradient(psx, psy, sx, sy);
          trail.addColorStop(0, 'rgba(0, 0, 0, 0)');
          trail.addColorStop(0.55, color);
          trail.addColorStop(1, color);
          ctx!.strokeStyle = trail;
        } else {
          ctx!.strokeStyle = color;
        }
        ctx!.lineWidth = Math.min(4, lw);
        ctx!.beginPath();
        ctx!.moveTo(psx, psy);
        ctx!.lineTo(sx, sy);
        ctx!.stroke();
      }

      if (s > 0.2) {
        const glowR = 16 + s * 52;
        const core = ctx!.createRadialGradient(cx, cy, 0, cx, cy, glowR);
        core.addColorStop(0, `rgba(240, 237, 232, ${0.07 + s * 0.12})`);
        core.addColorStop(0.55, `rgba(240, 237, 232, ${0.03 + s * 0.04})`);
        core.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx!.fillStyle = core;
        ctx!.fillRect(0, 0, w, h);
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
