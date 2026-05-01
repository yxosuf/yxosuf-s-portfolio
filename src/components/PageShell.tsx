import type { ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <header className="fade-in-up mb-12 sm:mb-20">
        {eyebrow && (
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {intro}
          </p>
        )}
      </header>
      <div className="fade-in-up">{children}</div>
    </div>
  );
}
