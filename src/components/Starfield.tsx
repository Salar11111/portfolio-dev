'use client';

import { useEffect, useRef } from 'react';
import { FLOAT_LOGOS } from '@/lib/floatLogos';
import { SPACE_JUMP_END_EVENT, SPACE_JUMP_EVENT, SPACE_JUMP_MS } from '@/lib/spaceJump';
import { createWarpField } from '@/lib/warpField';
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
  arm: number;
  theta: number;
  scatter: number;
  lane: number;
  pace: number;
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
  sprite: number;
  arm: number;
  theta: number;
  scatter: number;
  lane: number;
  pace: number;
};

const ARM_COUNT = 4;
const SPIRAL_TURNS = 1.15;
const THETA_MAX = Math.PI * 2 * SPIRAL_TURNS;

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
    arm: 0,
    theta: 0,
    scatter: 0,
    lane: 0,
    pace: 1,
  };
}

function makeLogo(w: number, h: number, anywhere: boolean, paths: Path2D[], sprite = 0): DriftLogo {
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
    sprite,
    arm: 0,
    theta: 0,
    scatter: 0,
    lane: 0,
    pace: 1,
  };
}

function seedSpiral(
  item: { arm: number; theta: number; scatter: number; lane: number; pace: number },
  index: number,
  nearCore: boolean,
) {
  item.arm = index % ARM_COUNT;
  item.theta = nearCore ? Math.random() * THETA_MAX * 0.16 : Math.random() * THETA_MAX;
  item.scatter = Math.random() * 2 - 1;
  item.lane = (Math.random() - 0.5) * 0.42;
  item.pace = 0.82 + Math.random() * 0.36;
}

function seedWarpMark(
  item: { arm: number; theta: number; scatter: number; lane: number; pace: number },
  index: number,
) {
  const roll = Math.random();
  seedSpiral(item, index, roll < 0.34);
  if (roll < 0.46) {
    item.theta = Math.random() * THETA_MAX * 0.16;
    item.scatter = (Math.random() * 2 - 1) * 0.42;
    item.lane = (Math.random() - 0.5) * 1.8;
    return;
  }
  if (roll < 0.92) {
    item.theta = Math.random() * THETA_MAX;
    item.scatter = (Math.random() * 2 - 1) * 0.48;
    item.lane = (Math.random() - 0.5) * 0.34;
    return;
  }
  item.lane = Math.random() * Math.PI * 2;
  item.scatter = (Math.random() * 2 - 1) * 0.25;
  item.theta = Math.random() * THETA_MAX;
}

function spiralPose(
  theta: number,
  arm: number,
  lane: number,
  scatter: number,
  cx: number,
  cy: number,
  reach: number,
) {
  const u = theta / THETA_MAX;
  const ang = theta + (arm * Math.PI * 2) / ARM_COUNT + lane;
  const rad = Math.max(6, 22 + u * (reach - 22) + scatter * (14 + Math.max(0, u) * 62));
  const x = cx + Math.cos(ang) * rad;
  const y = cy + Math.sin(ang) * rad;
  const dr = (reach - 22) / THETA_MAX;
  const tx = -Math.sin(ang) * rad + Math.cos(ang) * dr;
  const ty = Math.cos(ang) * rad + Math.sin(ang) * dr;
  return { x, y, rad, tangent: Math.atan2(ty, tx) };
}

function rasterLogo(paths: Path2D[], color: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;
  ctx.scale(32 / 24, 32 / 24);
  ctx.fillStyle = color;
  for (const path of paths) ctx.fill(path);
  return canvas;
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
    const paperSprites: HTMLCanvasElement[] = [];
    const goldSprites: HTMLCanvasElement[] = [];
    for (const paths of logoPaths) {
      paperSprites.push(rasterLogo(paths, '#F0EDE8'));
      goldSprites.push(rasterLogo(paths, '#C4A574'));
    }
    let stars: Star[] = [];
    let logos: DriftLogo[] = [];
    let frameId = 0;
    let alive = true;
    let warping = false;
    let jumpStart = 0;
    let lastWarpNow = 0;
    let cruiseStars = 0;
    let warpLogos = 0;
    const warpField = createWarpField(paperSprites, goldSprites);
    if (warpField) {
      warpField.canvas.className = styles.canvas;
      warpField.canvas.style.display = 'none';
      warpField.canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(warpField.canvas);
    }

    function pickLogo() {
      const sprite = Math.floor(Math.random() * logoPaths.length);
      return { paths: logoPaths[sprite], sprite };
    }

    function spawnLogo(w: number, h: number, anywhere: boolean) {
      const picked = pickLogo();
      return makeLogo(w, h, anywhere, picked.paths, picked.sprite);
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
      logos = Array.from({ length: logoCount(w, h) }, () => spawnLogo(w, h, true));
    }

    function beginWarp() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      warping = true;
      canvas!.width = w;
      canvas!.height = h;
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.imageSmoothingEnabled = true;
      jumpStart = performance.now();
      lastWarpNow = jumpStart;
      cruiseStars = stars.length;
      const filled = Math.min(2800, Math.round((w * h) / 700));
      while (stars.length < filled) {
        const star = makeStar(w, h, true);
        star.gold = Math.random() < 0.42;
        star.bit = null;
        stars.push(star);
      }
      warpLogos = Math.min(3600, Math.max(2200, Math.round((w * h) / 560)));
      warpField?.resize(w, h);
      warpField?.begin();
      while (logos.length < warpLogos) {
        const logo = spawnLogo(w, h, true);
        logo.gold = Math.random() < 0.58;
        logo.size = 11 + Math.random() * 6;
        logo.a = 0.72 + Math.random() * 0.26;
        logos.push(logo);
      }
      stars.forEach((star, index) => seedWarpMark(star, index));
      logos.forEach((logo, index) => seedWarpMark(logo, index));
    }

    function endWarp() {
      if (!warping) return;
      warping = false;
      jumpStart = 0;
      warpField?.end();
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
      const reach = Math.hypot(w, h) * 0.44;
      const warpStars = Math.max(cruiseStars, Math.min(2800, Math.round((w * h) / 700)));
      const targetStars = warpStars;
      while (stars.length < targetStars) {
        const star = makeStar(w, h, true);
        star.gold = Math.random() < 0.42;
        seedSpiral(star, stars.length, true);
        stars.push(star);
      }
      const targetLogos = Math.min(4000, warpLogos + Math.round(rush * 280));
      while (logos.length < targetLogos) {
        const logo = spawnLogo(w, h, true);
        logo.gold = Math.random() < 0.58;
        logo.size = 10 + Math.random() * 6;
        logo.a = 0.7 + Math.random() * 0.28;
        seedWarpMark(logo, logos.length);
        logos.push(logo);
      }

      ctx!.fillStyle = '#000';
      ctx!.fillRect(0, 0, w, h);

      const turn = (0.006 + rush * 0.055) * dt * THETA_MAX;
      const starDraws: { x: number; y: number; size: number; alpha: number; gold: boolean }[] = [];
      const logoDraws: { x: number; y: number; size: number; alpha: number; gold: boolean; sprite: number }[] = [];

      for (const star of stars) {
        star.theta += turn * star.pace;
        if (star.theta > THETA_MAX) seedWarpMark(star, star.arm);
        const pose = spiralPose(star.theta, star.arm, star.lane, star.scatter, cx, cy, reach);
        const head = Math.min(1, pose.rad / 80);
        const alpha = Math.min(0.92, (star.a + rush * 0.22) * (0.35 + head * 0.65));
        const size = Math.max(1.4, star.r * (1.3 + rush * 0.5));
        if (warpField) {
          starDraws.push({ x: pose.x, y: pose.y, size, alpha, gold: star.gold });
        } else {
          const rgb = star.gold ? '196, 165, 116' : '240, 237, 232';
          ctx!.fillStyle = `rgba(${rgb}, ${alpha})`;
          ctx!.fillRect(pose.x, pose.y, size, size);
        }
      }

      for (const logo of logos) {
        logo.theta += turn * logo.pace * 0.9;
        if (logo.theta > THETA_MAX) {
          seedWarpMark(logo, logo.arm);
          const picked = pickLogo();
          logo.paths = picked.paths;
          logo.sprite = picked.sprite;
        }
        const pose = spiralPose(logo.theta, logo.arm, logo.lane, logo.scatter, cx, cy, reach);
        if (pose.x < -16 || pose.x > w + 16 || pose.y < -16 || pose.y > h + 16) continue;
        const near = Math.min(1, pose.rad / reach);
        const draw = Math.max(7, logo.size * (0.86 + near * 0.22));
        const alpha = Math.min(1, logo.a * (0.84 + near * 0.16));
        if (warpField) {
          logoDraws.push({ x: pose.x, y: pose.y, size: draw, alpha, gold: logo.gold, sprite: logo.sprite });
        } else {
          const sprite = (logo.gold ? goldSprites : paperSprites)[logo.sprite];
          ctx!.globalAlpha = alpha;
          if (sprite) ctx!.drawImage(sprite, pose.x - draw / 2, pose.y - draw / 2, draw, draw);
        }
      }
      ctx!.globalAlpha = 1;
      warpField?.draw(w, h, starDraws, logoDraws);

      const core = ctx!.createRadialGradient(cx, cy, 0, cx, cy, 46);
      core.addColorStop(0, 'rgba(240, 237, 232, 0.42)');
      core.addColorStop(0.45, 'rgba(196, 165, 116, 0.16)');
      core.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx!.fillStyle = core;
      ctx!.beginPath();
      ctx!.arc(cx, cy, 46, 0, Math.PI * 2);
      ctx!.fill();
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
            Object.assign(logo, spawnLogo(w, h, false));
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
        canvas!.width = window.innerWidth;
        canvas!.height = window.innerHeight;
        ctx!.setTransform(1, 0, 0, 1, 0, 0);
        warpField?.resize(window.innerWidth, window.innerHeight);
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
      warpField?.destroy();
    };
  }, []);

  return <canvas ref={ref} className={styles.canvas} aria-hidden="true" />;
}
