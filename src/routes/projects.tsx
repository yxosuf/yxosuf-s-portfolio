import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github } from "lucide-react";
import { PageShell } from "../components/PageShell";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — yxosuf" },
      {
        name: "description",
        content: "Selected projects and open-source work by yxosuf.",
      },
      { property: "og:title", content: "Projects — yxosuf" },
      {
        property: "og:description",
        content: "Selected projects and open-source work by yxosuf.",
      },
    ],
  }),
  component: Projects,
});

type Project = {
  title: string;
  year: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
};

const projects: Project[] = [
  {
    title: "Project Alpha",
    year: "2026",
    description:
      "A real-time collaborative editor with end-to-end encryption and offline-first sync.",
    stack: ["TypeScript", "React", "CRDT", "Rust"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Open Source Library",
    year: "2025",
    description:
      "A zero-dependency utility library for handling complex async flows in TypeScript.",
    stack: ["TypeScript", "Vitest"],
    repoUrl: "#",
  },
  {
    title: "Design System",
    year: "2025",
    description:
      "Headless component primitives with a strict accessibility and theming contract.",
    stack: ["React", "Radix", "Tailwind"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Developer CLI",
    year: "2024",
    description:
      "A small command-line tool for scaffolding internal services with sensible defaults.",
    stack: ["Node.js", "TypeScript"],
    repoUrl: "#",
  },
  {
    title: "Personal Site",
    year: "2024",
    description:
      "This portfolio. Minimal, fast, and built with TanStack Start and Tailwind v4.",
    stack: ["TanStack", "React", "Tailwind"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Experiment 0x",
    year: "2023",
    description:
      "An exploration into rendering large datasets in the browser without breaking a sweat.",
    stack: ["WebGL", "TypeScript"],
    repoUrl: "#",
  },
];

function Projects() {
  return (
    <PageShell
      eyebrow="Selected work"
      title="Projects."
      intro="A small selection of things I've built — some shipped, some experiments, all crafted with care."
    >
      <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
        {projects.map((p) => (
          <li
            key={p.title}
            className="group flex flex-col bg-background p-8 transition-colors hover:bg-accent"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-tight">{p.title}</h2>
              <span className="font-mono text-xs text-muted-foreground">
                {p.year}
              </span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {p.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                >
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-4 font-mono text-xs">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 link-underline"
                >
                  Live <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              {p.repoUrl && (
                <a
                  href={p.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 link-underline"
                >
                  <Github className="h-3 w-3" /> Repo
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
