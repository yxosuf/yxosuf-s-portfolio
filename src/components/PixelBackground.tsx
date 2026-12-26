import { useEffect, useRef } from "react";

/**
 * Background-only brick pixel wall. Small bricks with orange gaps.
 * Where the mouse points, bricks crack open like a portal door —
 * orange light through the cracks, pieces separating, then healing.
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
    const BW = 34;
    const BH = 16;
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

    const brickX = (x: number, y: number) =>
      x * BW + (y % 2 === 1 ? -BW / 2 : 0);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      cols = Math.ceil(w / BW) + 1;
      rows = Math.ceil(h / BH);
      heat = new Float32Array(cols * rows);
      seed = new Float32Array(cols * rows);
      for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (mx > -1000) {
        const g = ctx.createRadialGradient(mx, my, 0, mx, my, 190);
        g.addColorStop(0, "rgba(255, 90, 0, 0.16)");
        g.addColorStop(0.55, "rgba(200, 30, 0, 0.07)");
        g.addColorStop(1, "rgba(255, 90, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(mx - 190, my - 190, 380, 380);
      }
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const v = heat[i];
          const s = seed[i];
          const bx = brickX(x, y);
          const by = y * BH;
          ctx.strokeStyle = `rgba(255, 90, 0, ${0.06 + v * 0.5})`;
          ctx.lineWidth = GAP;
          ctx.strokeRect(bx + GAP / 2, by + GAP / 2, BW - GAP, BH - GAP);
          if (v <= 0.02) continue;
          const alpha = Math.min(0.5, v * 0.5);
          ctx.fillStyle =
            v > 0.75
              ? `rgba(255, 179, 0, ${alpha})`
              : `rgba(255, 90, 0, ${alpha})`;
          const split = v * 5;
          const half = (BW - GAP * 2) / 2;
          ctx.fillRect(bx + GAP - split, by + GAP, half, BH - GAP * 2);
          ctx.fillRect(bx + GAP + half + split, by + GAP, half, BH - GAP * 2);
          ctx.strokeStyle = `rgba(20, 5, 0, ${Math.min(0.85, v)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          const cx0 = bx + BW * (0.3 + s * 0.4);
          ctx.moveTo(cx0, by + GAP);
          ctx.lineTo(cx0 + (s - 0.5) * 10, by + BH / 2);
          ctx.lineTo(cx0 + (0.5 - s) * 8, by + BH - GAP);
          ctx.moveTo(cx0, by + BH / 2);
          ctx.lineTo(bx + BW * (s > 0.5 ? 0.95 : 0.05), by + BH * (0.3 + s * 0.4));
          ctx.stroke();
          ctx.strokeStyle = `rgba(255, 140, 0, ${Math.min(0.9, v)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx0 + 1.5, by + GAP);
          ctx.lineTo(cx0 + 1.5 + (s - 0.5) * 10, by + BH / 2);
          ctx.lineTo(cx0 + 1.5 + (0.5 - s) * 8, by + BH - GAP);
          ctx.stroke();
          if (v > 0.2 && v < 0.9) {
            ctx.fillStyle = `rgba(200, 30, 0, ${alpha})`;
            ctx.fillRect(bx + BW * s, by + BH + (1 - v) * 14, 4, 4);
          }
        }
      }
    };

    const tick = () => {
      let alive = false;
      const radius = 170;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const cx = brickX(x, y) + BW / 2;
          const cy = y * BH + BH / 2;
          const d = Math.hypot(cx - mx, cy - my);
          if (d < radius) {
            const target = Math.pow(1 - d / radius, 1.4);
            if (target > heat[i]) heat[i] = target;
          }
          if (heat[i] > 0.01) {
            heat[i] *= 0.955;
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
