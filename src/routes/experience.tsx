import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { PageShell } from "../components/PageShell";
import { GlowCard, glowPointer } from "../components/Glow";
import { experience, pageMeta } from "../lib/portfolio";
export const Route = createFileRoute("/experience")({ head: () => ({ meta: pageMeta("Experience — Yoosuf", "Yoosuf’s hands-on work, AI studies at ESOFT, skills and downloadable resume. No invented titles or employers.") }), component: Experience });
function Experience() {
  return <PageShell eyebrow="My path / 02" title="Learning by doing." intro="Different disciplines, the same thread: curiosity, careful research and hands-on work.">
    <section><h2 className="eyebrow mb-6">Work & practice</h2><div className="space-y-4">{experience.map((e, i) => <GlowCard key={e.title} label={e.title} className="grid gap-4 p-7 sm:p-8 md:grid-cols-[150px_1fr]"><div><span className="eyebrow">{String(i + 1).padStart(2, "0")}</span><p className="mt-3 text-xs font-mono text-muted-foreground">{e.label}</p></div><div><h3 className="text-xl font-medium tracking-tight">{e.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.detail}</p></div></GlowCard>)}</div></section>
    <section className="mt-14"><h2 className="eyebrow mb-6">Education</h2><GlowCard label="ESOFT education" className="p-8"><p className="status-label inline-block">CURRENTLY STUDYING</p><h3 className="mt-5 text-xl font-medium">HND in Digital Technologies</h3><p className="mt-2 text-muted-foreground">AI Solution & Applications · ESOFT Metro Campus</p><p className="mt-3 text-sm text-muted-foreground">Pearson BTEC Level 5</p></GlowCard></section>
    <section className="mt-14 border-t border-border pt-10"><h2 className="eyebrow mb-5">Languages</h2><div className="flex flex-wrap gap-3">{["Sinhala", "Tamil", "English", "Spanish · intermediate, studying"].map(l => <span key={l} className="rounded-lg border border-border px-4 py-3 text-sm">{l}</span>)}</div></section>
    <section className="mt-12"><a href="/yoosuf-resume.pdf" download="Yoosuf-Resume.pdf" onPointerMove={glowPointer} className="ember ember-button"><Download size={17} /> Download Resume (PDF)</a><p className="mt-4 text-xs text-muted-foreground">A concise resume using my confirmed portfolio details.</p></section>
  </PageShell>;
}
