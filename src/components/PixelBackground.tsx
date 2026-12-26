import { useEffect, useRef } from "react";

/**
 * Background-only broken-brick gravity reveal. At rest: invisible, no dot.
 * The pointer has gravity: small bricks near it are pulled and bump,
 * gaps open between them, and the orange behind shows through.
 * Smooth motion, no shadows, no circle.
 */
export function PixelBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CELL = 22;
    const GAP = 3;
    const RADIUS = 170;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let heat = new Float32Array(0);
    let seed = new Float32Array(0);
    let tx = -9999;
    let ty = -9999;
    let mx = -9999;
    let my = -9999;
    let raf = 0;
    let running = false;

    const pageBg = () => {
      const c = getComputedStyle(document.body).backgroundColor;
      return c && c !== "rgba(0, 0, 0, 0)" ? c : "#0b0b0d";
    };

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
      ctx.clearRect(0, 0, w, h);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (mx < -1000) return;
      const bg = pageBg();
      const x0 = Math.max(0, Math.floor((mx - RADIUS) / CELL));
      const x1 = Math.min(cols - 1, Math.ceil((mx + RADIUS) / CELL));
      const y0 = Math.max(0, Math.floor((my - RADIUS) / CELL));
      const y1 = Math.min(rows - 1, Math.ceil((my + RADIUS) / CELL));
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const i = y * cols + x;
          const v = heat[i];
          if (v <= 0.015) continue;
          const s = seed[i];
          const cx = x * CELL + CELL / 2;
          const cy = y * CELL + CELL / 2;
          ctx.fillStyle = `rgba(255, 102, 0, ${Math.min(0.95, v * 1.15)})`;
          ctx.fillRect(cx - CELL / 2, cy - CELL / 2, CELL, CELL);
          const dx = mx - cx;
          const dy = my - cy;
          const d = Math.max(24, Math.hypot(dx, dy));
          const pull = v * v * 11;
          const ox = (dx / d) * pull + (s - 0.5) * v * 4;
          const oy = (dy / d) * pull + (0.5 - s) * v * 4;
          const size = CELL - GAP + v * 3;
          const px = cx - size / 2 + ox;
          const py = cy - size / 2 + oy;
          ctx.fillStyle = bg;
          ctx.fillRect(px, py, size, size);
          if (v > 0.35) {
            ctx.strokeStyle = `rgba(255, 122, 0, ${Math.min(1, (v - 0.35) * 1.8)})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(px + size * (0.2 + s * 0.3), py);
            ctx.lineTo(px + size / 2, py + size / 2);
            ctx.lineTo(px + size * (0.6 + s * 0.3), py + size);
            ctx.stroke();
          }
        }
      }
    };

    const tick = () => {
      if (tx > -1000) {
        if (mx < -1000) {
          mx = tx;
          my = ty;
        } else {
          mx += (tx - mx) * 0.16;
          my += (ty - my) * 0.16;
        }
      }
      let alive = tx > -1000;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const cx = x * CELL + CELL / 2;
          const cy = y * CELL + CELL / 2;
          const d = Math.hypot(cx - mx, cy - my);
          const target = d < RADIUS ? Math.pow(1 - d / RADIUS, 1.6) : 0;
          heat[i] += (target - heat[i]) * 0.14;
          if (heat[i] > 0.01) alive = true;
          else heat[i] = 0;
        }
      }
      draw();
      if (alive && !reduced) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const wake = () => {
      if (!running && !reduced) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      wake();
    };
    const onLeave = () => {
      tx = -9999;
      ty = -9999;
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
