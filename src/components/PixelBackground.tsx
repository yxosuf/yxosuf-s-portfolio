import { useEffect, useRef } from "react";

/**
 * Background-only pixel grid. Orange gaps between cells; cells light up
 * orange where the mouse points, then break apart and fade.
 * Colour matches the orange dot beside Yoosuf's name (#ff5a00 family).
 */
export function PixelBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CELL = 30;
    const GAP = 2;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let heat = new Float32Array(0);
    let seed = new Float32Array(0);
    let mx = -9999;
    let my = -9999;
    let raf = 0;
    let running = false;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      heat = new Float32Array(cols * rows);
      seed = new Float32Array(cols * rows);
      for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(255, 90, 0, 0.07)";
      ctx.lineWidth = GAP;
      ctx.beginPath();
      for (let x = 0; x <= cols; x++) {
        ctx.moveTo(x * CELL, 0);
        ctx.lineTo(x * CELL, h);
      }
      for (let y = 0; y <= rows; y++) {
        ctx.moveTo(0, y * CELL);
        ctx.lineTo(w, y * CELL);
      }
      ctx.stroke();
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const v = heat[i];
          if (v <= 0.01) continue;
          const s = seed[i];
          const breakAmt = (1 - v) * 10 * (s - 0.5);
          const shrink = (1 - v) * 8;
          const px = x * CELL + GAP + breakAmt;
          const py = y * CELL + GAP + breakAmt * (s > 0.5 ? 1 : -1);
          const size = CELL - GAP * 2 - shrink;
          if (size <= 2) continue;
          const alpha = Math.min(0.55, v * 0.55);
          ctx.fillStyle =
            v > 0.75
              ? `rgba(255, 179, 0, ${alpha})`
              : `rgba(255, 90, 0, ${alpha})`;
          ctx.fillRect(px, py, size, size);
          if (v < 0.8 && v > 0.15) {
            ctx.fillStyle = `rgba(200, 30, 0, ${alpha * 0.8})`;
            ctx.fillRect(px + size * s, py - 6 * (1 - v), 5, 5);
          }
        }
      }
    };

    const tick = () => {
      let alive = false;
      const radius = CELL * 3.2;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const cx = x * CELL + CELL / 2;
          const cy = y * CELL + CELL / 2;
          const d = Math.hypot(cx - mx, cy - my);
          if (d < radius) {
            const target = 1 - d / radius;
            if (target > heat[i]) heat[i] = target;
          }
          if (heat[i] > 0.01) {
            heat[i] *= 0.94;
            alive = true;
          } else {
            heat[i] = 0;
          }
        }
      }
      draw();
      if (alive && !reduced) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (!running && !reduced) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      wake();
    };
    const onLeave = () => {
      mx = -9999;
      my = -9999;
      wake();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
