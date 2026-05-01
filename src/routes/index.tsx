import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "yxosuf — Software Engineer" },
      {
        name: "description",
        content:
          "yxosuf is a software engineer building thoughtful, well-crafted digital products.",
      },
      { property: "og:title", content: "yxosuf — Software Engineer" },
      {
        property: "og:description",
        content:
          "yxosuf is a software engineer building thoughtful, well-crafted digital products.",
      },
    ],
  }),
  component: Index,
});

const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Postgres",
  "Tailwind",
  "Rust",
  "AWS",
];

function Index() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 sm:py-32">
      {/* Hero */}
      <section className="fade-in-up">
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          ◆ Available for select work
        </p>
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl md:text-8xl">
          yxosuf.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Software engineer building thoughtful, well-crafted digital products.
          Focused on the intersection of design, performance, and detail.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 border border-foreground bg-foreground px-5 py-2.5 font-mono text-sm text-background transition-colors hover:bg-background hover:text-foreground"
          >
            View work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 border border-foreground px-5 py-2.5 font-mono text-sm transition-colors hover:bg-foreground hover:text-background"
          >
            Get in touch
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="mt-32 grid gap-12 border-t border-border pt-16 md:grid-cols-[200px_1fr] md:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            About
          </p>
        </div>
        <div className="space-y-6 text-base leading-relaxed sm:text-lg">
          <p>
            I'm a software engineer with a focus on building products that feel
            obvious in hindsight — fast, clear, and considered down to the pixel.
          </p>
          <p>
            Over the years I've shipped work across web platforms, developer
            tooling, and design systems. I care about the boring parts that make
            software feel good: empty states, error handling, keyboard
            navigation, and load times measured in milliseconds.
          </p>
          <p>
            When I'm not writing code, I'm usually reading, sketching new
            ideas, or experimenting with whatever new framework I shouldn't be
            using in production.
          </p>
        </div>
      </section>

      {/* Stack */}
      <section className="mt-20 grid gap-12 border-t border-border pt-16 md:grid-cols-[200px_1fr] md:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Stack
          </p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {stack.map((s) => (
            <li
              key={s}
              className="border border-border px-3 py-1.5 font-mono text-xs"
            >
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* Highlights */}
      <section className="mt-20 grid gap-12 border-t border-border pt-16 md:grid-cols-[200px_1fr] md:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Recently
          </p>
        </div>
        <div>
          <ul className="divide-y divide-border">
            {[
              { y: "2026", t: "Shipped a new design system at Project A" },
              { y: "2025", t: "Open-sourced a TypeScript utility library" },
              { y: "2024", t: "Joined the team at Company B as a Senior Engineer" },
            ].map((item) => (
              <li
                key={item.t}
                className="flex items-baseline gap-6 py-4 font-mono text-sm"
              >
                <span className="w-12 shrink-0 text-muted-foreground">
                  {item.y}
                </span>
                <span>{item.t}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/experience"
            className="mt-8 inline-flex items-center gap-2 font-mono text-sm link-underline"
          >
            Full experience
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
