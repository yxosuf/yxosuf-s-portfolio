import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { PageShell } from "../components/PageShell";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — yxosuf" },
      {
        name: "description",
        content: "Roles, education, and a timeline of work by yxosuf.",
      },
      { property: "og:title", content: "Experience — yxosuf" },
      {
        property: "og:description",
        content: "Roles, education, and a timeline of work by yxosuf.",
      },
    ],
  }),
  component: Experience,
});

type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  bullets: string[];
};

const roles: Role[] = [
  {
    company: "Company B",
    title: "Senior Software Engineer",
    period: "2024 — Present",
    location: "Remote",
    bullets: [
      "Lead frontend platform work powering core product surfaces.",
      "Drove migration of the design system to a headless, accessible foundation.",
      "Mentored engineers on performance, testing, and code quality.",
    ],
  },
  {
    company: "Project A",
    title: "Software Engineer",
    period: "2022 — 2024",
    location: "Remote",
    bullets: [
      "Shipped real-time collaborative features used by thousands of teams.",
      "Owned the front-of-stack from API design to interaction polish.",
    ],
  },
  {
    company: "Studio X",
    title: "Engineer & Designer",
    period: "2020 — 2022",
    bullets: [
      "Built marketing sites and bespoke web apps for a range of clients.",
      "Worn many hats: design, engineering, deployment, and client comms.",
    ],
  },
];

const education = [
  {
    school: "University of Somewhere",
    degree: "B.Sc. Computer Science",
    period: "2016 — 2020",
  },
];

function Experience() {
  return (
    <PageShell
      eyebrow="Career"
      title="Experience."
      intro="A condensed view of the roles and work that shaped how I build today."
    >
      <section>
        <p className="mb-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Work
        </p>
        <ol className="space-y-12">
          {roles.map((r) => (
            <li key={r.company} className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-12">
              <div>
                <p className="font-mono text-sm text-muted-foreground">{r.period}</p>
                {r.location && (
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {r.location}
                  </p>
                )}
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  {r.title}{" "}
                  <span className="text-muted-foreground">· {r.company}</span>
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {r.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-2 h-px w-3 shrink-0 bg-border" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20 border-t border-border pt-16">
        <p className="mb-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Education
        </p>
        <ul className="space-y-6">
          {education.map((e) => (
            <li key={e.school} className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-12">
              <p className="font-mono text-sm text-muted-foreground">{e.period}</p>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{e.degree}</h3>
                <p className="text-sm text-muted-foreground">{e.school}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 border-t border-border pt-16">
        <a
          href="#"
          className="inline-flex items-center gap-2 border border-foreground px-5 py-2.5 font-mono text-sm transition-colors hover:bg-foreground hover:text-background"
        >
          <Download className="h-4 w-4" />
          Download résumé (PDF)
        </a>
      </section>
    </PageShell>
  );
}
