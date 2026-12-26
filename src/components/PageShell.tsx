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
    <div className="mx-auto max-w-[88rem] px-6 py-16 sm:px-10 sm:py-24 lg:px-12">
      <header className="fade-in-up mb-12 sm:mb-20">
        {eyebrow && (
          <p className="mb-4 eyebrow">
            {eyebrow}
          </p>
        )}
        <h1 className="page-title">{title}</h1>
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
