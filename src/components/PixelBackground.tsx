import { useEffect, useRef } from "react";

/**
 * Background-only irregular gravity bricks. At rest: invisible.
 * Staggered rectangular bricks, broken irregular edge (no circle),
 * pointer gravity pulls and rotates them, orange behind shows
 * through widening gaps. Settles and fades when the pointer stops.
 */
export function PixelBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const BW = 24;
    const BH = 24;
    const GAP = 4;
    const RADIUS = 92;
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
    let energy = 0;
    let lastMove = 0;
    let raf = 0;
    let running = false;
    let bgCache = "";
    const active = new Set<number>();

    const pageBg = () => {
      if (!bgCache) {
        const c = getComputedStyle(document.body).backgroundColor;
        bgCache = c && c !== "rgba(0, 0, 0, 0)" ? c : "#0b0b0d";
      }
      return bgCache;
    };
    const brickX = (x: number, y: number) => x * BW + (y % 2 === 1 ? -BW / 2 : 0);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      cols = Math.ceil(w / BW) + 1;
      rows = Math.ceil(h / BH);
      heat = new Float32Array(cols * rows);
      active.clear();
      seed = new Float32Array(cols * rows);
      for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
      ctx.clearRect(0, 0, w, h);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (mx < -1000) return;
      const bg = pageBg();
      const x0 = Math.max(0, Math.floor((mx - RADIUS - BW) / BW));
      const x1 = Math.min(cols - 1, Math.ceil((mx + RADIUS + BW) / BW));
      const y0 = Math.max(0, Math.floor((my - RADIUS) / BH));
      const y1 = Math.min(rows - 1, Math.ceil((my + RADIUS) / BH));
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const i = y * cols + x;
          const v = heat[i];
          if (v <= 0.02) continue;
          const s = seed[i];
          const bx = brickX(x, y);
          const by = y * BH;
          const cx = bx + BW / 2;
          const cy = by + BH / 2;
          ctx.fillStyle = `rgba(255, 102, 0, ${Math.min(1, v * 1.5)})`;
          ctx.fillRect(bx - 2, by - 2, BW + 4, BH + 4);
          const dx = mx - cx;
          const dy = my - cy;
          const d = Math.max(26, Math.hypot(dx, dy));
          const pull = v * v * 36;
          const ox = (dx / d) * pull + (s - 0.5) * v * 7;
          const oy = (dy / d) * pull + (0.5 - s) * v * 7;
          const bw2 = BW - GAP + v * 4;
          const bh2 = BH - GAP + v * 3;
          ctx.save();
          ctx.translate(cx + ox, cy + oy);
          ctx.rotate((s - 0.5) * v * 0.38);
          ctx.fillStyle = bg;
          ctx.fillRect(-bw2 / 2, -bh2 / 2, bw2, bh2);
          if (v > 0.4) {
            ctx.strokeStyle = `rgba(255, 122, 0, ${Math.min(1, (v - 0.4) * 2)})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-bw2 * (0.1 + s * 0.25), -bh2 / 2);
            ctx.lineTo(0, 0);
            ctx.lineTo(bw2 * (0.15 + s * 0.25), bh2 / 2);
            ctx.stroke();
          }
          ctx.restore();
        }
      }
    };

    const tick = () => {
      if (tx > -1000) {
        if (mx < -1000) {
          mx = tx;
          my = ty;
        } else {
          mx += (tx - mx) * 0.18;
          my += (ty - my) * 0.18;
        }
      }
      energy *= 0.94;
      const stillFor = performance.now() - lastMove; const strength = stillFor < 900 ? 1 : Math.max(0, 1 - (stillFor - 900) / 1300);
      let alive = tx > -1000;
      if (mx > -1000) {
        const reachMax = RADIUS * 1.17;
        const x0 = Math.max(0, Math.floor((mx - reachMax - BW) / BW));
        const x1 = Math.min(cols - 1, Math.ceil((mx + reachMax + BW) / BW));
        const y0 = Math.max(0, Math.floor((my - reachMax) / BH));
        const y1 = Math.min(rows - 1, Math.ceil((my + reachMax) / BH));
        for (let y = y0; y <= y1; y++)
          for (let x = x0; x <= x1; x++) active.add(y * cols + x);
      }
      for (const i of [...active]) {
        const x = i % cols;
        const y = Math.floor(i / cols);
        const cx = brickX(x, y) + BW / 2;
        const cy = y * BH + BH / 2;
        const d = mx > -1000 ? Math.hypot(cx - mx, cy - my) : Infinity;
        const reach = RADIUS * (0.62 + seed[i] * 0.55);
        const target =
          d < reach ? Math.pow(1 - d / reach, 1.5) * strength : 0;
        heat[i] += (target - heat[i]) * (target < heat[i] ? 0.24 : 0.16);
        if (heat[i] > 0.01) alive = true;
        else { heat[i] = 0; active.delete(i); }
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
      const moved = Math.hypot(e.clientX - tx, e.clientY - ty);
      energy = Math.min(1, energy + moved / 220);
      lastMove = performance.now();
      tx = e.clientX;
      ty = e.clientY;
      wake();
    };
    const onLeave = () => {
      tx = -9999;
      ty = -9999;
      mx = -9999;
      my = -9999;
      energy = 0;
      wake();
    };

    resize();
    const themeObs = new MutationObserver(() => { bgCache = ""; });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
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
