import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;

type InkFlowProps = {
  className?: string;
  base?: string;
  mid?: string;
  light?: string;
  accent?: string;
  seed?: number;
};

type Blob = {
  ax: number;
  ay: number;
  fx: number;
  fy: number;
  ph: number;
  r: number;
};

/** A slowly breathing mass of ink: overlapping circles union into one organic silhouette. */
const BLOBS: Blob[] = [
  { ax: 0.13, ay: 0.1, fx: 0.09, fy: 0.08, ph: 0.2, r: 0.23 },
  { ax: 0.21, ay: 0.15, fx: -0.07, fy: 0.1, ph: 1.4, r: 0.19 },
  { ax: 0.16, ay: 0.22, fx: 0.06, fy: -0.09, ph: 2.3, r: 0.175 },
  { ax: 0.26, ay: 0.11, fx: 0.05, fy: 0.06, ph: 4.1, r: 0.125 },
  { ax: 0.08, ay: 0.25, fx: -0.055, fy: 0.07, ph: 3.3, r: 0.115 },
];

export function InkFlow({
  className,
  base = "#0B4A9B",
  mid = "#0574C7",
  light = "#2E9BEF",
  accent = "#5CB3F2",
  seed = 1,
}: InkFlowProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let visible = true;
    let start = performance.now();

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      const m = Math.min(w, h);
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;

      const positions = BLOBS.map((b, i) => {
        const wob = seed * 0.7;
        const x =
          cx + w * (b.ax * Math.sin(t * b.fx * TAU + b.ph + wob) + 0.02 * Math.sin(t * 0.23 + i));
        const y = cy + h * (b.ay * Math.cos(t * b.fy * TAU + b.ph * 1.3 + wob));
        const r = m * b.r * (1 + 0.14 * Math.sin(t * 0.55 + b.ph * 2 + i));
        return { x, y, r };
      });

      // Union silhouette
      ctx.fillStyle = base;
      for (const p of positions) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fill();
      }

      // Inner tone, kept inside the silhouette
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = mid;
      positions.forEach((p, i) => {
        const k = 0.58 + 0.06 * Math.sin(t * 0.4 + i);
        ctx.beginPath();
        ctx.arc(p.x - p.r * 0.06, p.y - p.r * 0.08, p.r * k, 0, TAU);
        ctx.fill();
      });

      // Soft core light
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = light;
      positions.slice(0, 3).forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(
          p.x - p.r * 0.16,
          p.y - p.r * 0.2,
          p.r * (0.24 + 0.04 * Math.sin(t * 0.7 + i)),
          0,
          TAU,
        );
        ctx.fill();
      });

      // Crisp satellite drops circling the mass
      ctx.globalAlpha = 1;
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU + t * (0.16 + (i % 3) * 0.04) + seed;
        const orbit = m * (0.36 + 0.1 * Math.sin(t * 0.33 + i * 1.7));
        const x = cx + Math.cos(a) * orbit * 1.08;
        const y = cy + Math.sin(a) * orbit * 0.82;
        const r = m * (0.012 + (0.014 * ((i * 7) % 5)) / 5) * (1 + 0.2 * Math.sin(t * 0.9 + i));
        ctx.fillStyle = i % 4 === 0 ? accent : i % 3 === 0 ? light : mid;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      if (!running) return;
      draw(now);
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      const shouldRun = visible && !document.hidden && !reduce;
      if (shouldRun && !running) {
        running = true;
        raf = requestAnimationFrame(frame);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    const onVisibility = () => sync();

    resize();
    start = performance.now();
    if (reduce) {
      draw(start + 4000);
    } else {
      sync();
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(start + 4000);
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        sync();
      },
      { threshold: 0.01 },
    );
    io.observe(wrap);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [base, mid, light, accent, seed]);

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
