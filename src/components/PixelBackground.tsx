import { useEffect, useRef } from "react";

/**
 * Background-only broken-brick reveal. At rest: invisible.
 * Behind the wall is solid orange (the dot colour beside Yoosuf's name).
 * Where the mouse points, small bricks bump up and break apart,
 * revealing the orange behind them. Away from the pointer, nothing.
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
    const RADIUS = 150;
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
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, RADIUS);
      g.addColorStop(0, "rgba(255, 122, 0, 0.95)");
      g.addColorStop(0.6, "rgba(255, 90, 0, 0.85)");
      g.addColorStop(1, "rgba(255, 90, 0, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(mx, my, RADIUS, 0, Math.PI * 2);
      ctx.fill();
      const bg = pageBg();
      const x0 = Math.max(0, Math.floor((mx - RADIUS) / CELL));
      const x1 = Math.min(cols - 1, Math.ceil((mx + RADIUS) / CELL));
      const y0 = Math.max(0, Math.floor((my - RADIUS) / CELL));
      const y1 = Math.min(rows - 1, Math.ceil((my + RADIUS) / CELL));
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const i = y * cols + x;
          const v = heat[i];
          const s = seed[i];
          const cx = x * CELL + CELL / 2;
          const cy = y * CELL + CELL / 2;
          const d = Math.hypot(cx - mx, cy - my);
          if (d > RADIUS) continue;
          const edge = 1 - d / RADIUS;
          const bump = v * 6;
          const ang = Math.atan2(cy - my, cx - mx);
          const ox = Math.cos(ang) * v * 7 + (s - 0.5) * v * 6;
          const oy = Math.sin(ang) * v * 7 + (0.5 - s) * v * 6;
          const size = CELL - GAP + bump;
          const px = cx - size / 2 + ox;
          const py = cy - size / 2 + oy;
          ctx.globalAlpha = Math.min(1, edge * 2.2);
          ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
          ctx.fillRect(px + 3, py + 4 + v * 4, size, size);
          ctx.fillStyle = bg;
          ctx.fillRect(px, py, size, size);
          if (v > 0.25) {
            ctx.strokeStyle = `rgba(255, 122, 0, ${Math.min(1, v)})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(px + size * (0.2 + s * 0.3), py);
            ctx.lineTo(px + size / 2, py + size / 2);
            ctx.lineTo(px + size * (0.6 + s * 0.3), py + size);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      }
    };

    const tick = () => {
      let alive = false;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const cx = x * CELL + CELL / 2;
          const cy = y * CELL + CELL / 2;
          const d = Math.hypot(cx - mx, cy - my);
          if (d < RADIUS) {
            const target = Math.pow(1 - d / RADIUS, 1.3);
            if (target > heat[i]) heat[i] = target;
          }
          if (heat[i] > 0.01) {
            heat[i] *= 0.95;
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
        if (mx < -1000) ctx.clearRect(0, 0, w, h);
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
