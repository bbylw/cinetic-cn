import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import type { Palette } from "../lib/content";

const TAU = Math.PI * 2;

type InkSplashProps = {
  palette: Palette;
  playKey: number;
  className?: string;
  frameRef?: RefObject<HTMLSpanElement | null>;
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutQuart = (v: number) => 1 - Math.pow(1 - v, 4);

type Arm = {
  angle: number;
  len: number;
  bend: number;
  thick: number;
  tone: number;
};
type Dot = { angle: number; dist: number; r: number; tone: number };

/** An ink burst on paper: "jump" at frame ~225, re-imagined for the browser. */
export function InkSplash({ palette, playKey, className, frameRef }: InkSplashProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rand = mulberry32(hashString(palette.id) * 7919 + 101);

    const arms: Arm[] = Array.from({ length: 22 }, (_, i) => ({
      angle: (i / 22) * TAU + (rand() - 0.5) * 0.3,
      len: 0.24 + 0.22 * Math.pow(rand(), 0.85),
      bend: (rand() - 0.5) * 0.55,
      thick: 0.05 + 0.05 * rand(),
      tone: i % 3,
    }));

    const core = Array.from({ length: 8 }, (_, i) => ({
      angle: (i / 8) * TAU + rand() * 0.7,
      dist: 0.035 + 0.075 * rand(),
      r: 0.105 + 0.075 * rand(),
    }));

    const inkBits: Dot[] = Array.from({ length: 20 }, () => ({
      angle: rand() * TAU,
      dist: 0.3 + 0.22 * rand(),
      r: 0.006 + 0.022 * Math.pow(rand(), 1.6),
      tone: rand() > 0.55 ? 1 : 0,
    }));

    const drops: Dot[] = Array.from({ length: 30 }, () => ({
      angle: rand() * TAU,
      dist: 0.28 + 0.26 * rand(),
      r: 0.005 + 0.012 * Math.pow(rand(), 1.4),
      tone: Math.floor(rand() * 3),
    }));

    const ink = palette.ink;
    const drop = palette.drops;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let lastFrame = -1;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (p: number) => {
      const q = clamp01((p - 0.05) / 0.95);
      const grow = easeOutQuart(clamp01(q / 0.52));
      const ring = 0.055 * Math.sin(clamp01((q - 0.5) / 0.5) * Math.PI) * (1 - q);
      const jitter = 0.035 * Math.sin(q * 21) * Math.exp(-3.2 * q);
      const scale = grow * (1 + ring + jitter);
      const m = Math.min(w, h);
      const cx = w * 0.5;
      const cy = h * 0.52;

      ctx.clearRect(0, 0, w, h);
      if (scale <= 0.001) return;

      // Wide shadow arms
      for (const arm of arms) {
        const col = arm.tone === 0 ? ink[1] : arm.tone === 1 ? ink[2] : ink[3];
        ctx.fillStyle = col;
        for (let k = 0; k <= 7; k++) {
          const t = k / 7;
          const dist = arm.len * t * scale;
          const a = arm.angle + arm.bend * t;
          const x = cx + Math.cos(a) * dist * m;
          const y = cy + Math.sin(a) * dist * m * 0.92;
          const r = arm.thick * (1 - 0.74 * Math.pow(t, 1.15)) * m * Math.pow(scale, 0.7);
          if (r < 0.4) continue;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, TAU);
          ctx.fill();
        }
      }

      // Core cluster
      ctx.fillStyle = ink[2];
      for (const c of core) {
        const x = cx + Math.cos(c.angle) * c.dist * m * scale;
        const y = cy + Math.sin(c.angle) * c.dist * m * 0.86 * scale;
        ctx.beginPath();
        ctx.arc(x, y, c.r * m * scale, 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = ink[3];
      for (const c of core) {
        const x = cx + Math.cos(c.angle) * c.dist * m * scale * 0.8;
        const y = cy + Math.sin(c.angle) * c.dist * m * 0.7 * scale;
        ctx.beginPath();
        ctx.arc(x - 0.02 * m * scale, y - 0.025 * m * scale, c.r * m * scale * 0.62, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = ink[4];
      for (const c of core.slice(0, 5)) {
        const x = cx + Math.cos(c.angle + 0.4) * c.dist * m * scale * 0.7;
        const y = cy + Math.sin(c.angle + 0.4) * c.dist * m * 0.6 * scale;
        ctx.beginPath();
        ctx.arc(x - 0.03 * m * scale, y - 0.035 * m * scale, c.r * m * scale * 0.26, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Ink flecks
      for (const b of inkBits) {
        const x = cx + Math.cos(b.angle) * b.dist * m * scale;
        const y = cy + Math.sin(b.angle) * b.dist * m * 0.88 * scale;
        ctx.fillStyle = b.tone ? ink[2] : ink[1];
        ctx.beginPath();
        ctx.arc(x, y, b.r * m * Math.sqrt(scale), 0, TAU);
        ctx.fill();
      }

      // Accent droplets (violet / tangerine / pink)
      for (const d of drops) {
        const x = cx + Math.cos(d.angle) * d.dist * m * scale;
        const y = cy + Math.sin(d.angle) * d.dist * m * 0.9 * scale;
        ctx.fillStyle = drop[d.tone];
        ctx.beginPath();
        ctx.arc(x, y, d.r * m * Math.sqrt(scale), 0, TAU);
        ctx.fill();
      }
    };

    const duration = 1800;
    let start = 0;
    let progress = reduce ? 1 : 0;
    let started = false;

    const render = (p: number) => {
      progress = p;
      draw(p);
      const frame = Math.min(299, Math.round(clamp01((p - 0.05) / 0.95) * 270));
      if (frame !== lastFrame && frameRef?.current) {
        frameRef.current.textContent = String(frame).padStart(3, "0");
        lastFrame = frame;
      }
    };

    const tick = (now: number) => {
      const p = reduce ? 1 : clamp01((now - start) / duration);
      render(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    const play = () => {
      cancelAnimationFrame(raf);
      lastFrame = -1;
      if (frameRef?.current) frameRef.current.textContent = "000";
      if (reduce) {
        render(1);
        return;
      }
      start = performance.now();
      raf = requestAnimationFrame(tick);
    };

    resize();
    if (reduce) render(1);

    const io = new IntersectionObserver(
      (entries) => {
        if (started || !entries[0]?.isIntersecting) return;
        started = true;
        play();
      },
      { threshold: 0.2 },
    );
    io.observe(wrap);

    const ro = new ResizeObserver(() => {
      resize();
      draw(progress);
    });
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [palette, playKey, frameRef]);

  return (
    <div
      ref={wrapRef}
      className={className}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0 }}
    >
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
