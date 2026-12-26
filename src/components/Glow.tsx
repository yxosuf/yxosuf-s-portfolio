import type { PointerEvent, ReactNode } from "react";

export function glowPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - box.top}px`);
}

export function GlowCard({ children, className = "", label }: { children: ReactNode; className?: string; label: string }) {
  return <article tabIndex={0} aria-label={label} onPointerMove={glowPointer} className={`ember ember-card ${className}`}>{children}</article>;
}
