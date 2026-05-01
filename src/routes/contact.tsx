import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PageShell } from "../components/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — yxosuf" },
      {
        name: "description",
        content: "Get in touch with yxosuf — email and social links.",
      },
      { property: "og:title", content: "Contact — yxosuf" },
      {
        property: "og:description",
        content: "Get in touch with yxosuf — email and social links.",
      },
    ],
  }),
  component: Contact,
});

const EMAIL = "hello@yxosuf.dev";

const socials = [
  { label: "GitHub", handle: "@yxosuf", href: "https://github.com/yxosuf" },
  { label: "Twitter / X", handle: "@yxosuf", href: "https://x.com/yxosuf" },
  {
    label: "LinkedIn",
    handle: "in/yxosuf",
    href: "https://linkedin.com/in/yxosuf",
  },
  { label: "Read.cv", handle: "/yxosuf", href: "https://read.cv/yxosuf" },
];

function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  };

  return (
    <PageShell
      eyebrow="Say hello"
      title="Let's work together."
      intro="I'm open to interesting projects, collaborations, and conversations. The fastest way to reach me is email."
    >
      <section className="border border-border p-8 sm:p-12">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Email
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="text-2xl font-semibold tracking-tight link-underline sm:text-4xl"
          >
            {EMAIL}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 border border-border px-3 py-1.5 font-mono text-xs transition-colors hover:bg-accent"
            aria-label="Copy email address"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy
              </>
            )}
          </button>
        </div>
      </section>

      <section className="mt-12">
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Elsewhere
        </p>
        <ul className="divide-y divide-border border-y border-border">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:px-4 hover:bg-accent"
              >
                <div className="flex items-baseline gap-6">
                  <span className="w-28 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </span>
                  <span className="text-base sm:text-lg">{s.handle}</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
