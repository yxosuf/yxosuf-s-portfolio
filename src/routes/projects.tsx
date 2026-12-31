import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "../components/PageShell";
import { GlowCard, glowPointer } from "../components/Glow";
import { projects, pageMeta } from "../lib/portfolio";
import { ThemeArt, skillArt } from "../components/Art";

const categories = ["All", "Websites", "Products", "Motion", "Security"];
export const Route = createFileRoute("/projects")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => typeof search["category"] === "string" ? { category: search["category"] } : {},
  head: () => ({ meta: pageMeta("Projects — Yoosuf", "Selected websites, digital products, motion samples and authorised security research by Yoosuf. Every project has an honest status.") }),
  component: Projects,
});
function Projects() {
  const { category } = Route.useSearch();
  const selected = categories.includes(category ?? "") ? category : "All";
  const visible = projects.filter(p => selected === "All" || p.category === selected);
  return <PageShell eyebrow="Selected work / 01" title="Ideas, made real." intro="Websites, products and experiments. Some live, some still taking shape — each labelled for what it actually is.">
    <nav aria-label="Project filters" className="mb-8 flex flex-wrap gap-2">{categories.map(c => <Link key={c} to="/projects" search={c === "All" ? {} : { category: c }} resetScroll={false} aria-current={selected === c ? "page" : undefined} onPointerMove={glowPointer} className={`ember-tab ${selected === c ? "selected-tab" : ""}`}>{c}</Link>)}</nav>
    <p role="status" className="eyebrow mb-5">{visible.length} projects · {selected}</p>
    <div className="grid gap-5 sm:grid-cols-2">{visible.map((p, i) => <GlowCard key={p.title} label={p.title} className="project-card flex flex-col p-7"><ThemeArt dark={skillArt[i % skillArt.length][0]} light={skillArt[i % skillArt.length][1]} alt={p.title} className="project-art" /><div className="flex items-center justify-between gap-4"><span className="eyebrow">{p.category}</span><span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span></div><h2 className="mt-9 text-2xl font-medium tracking-tight">{p.title}</h2><span className="status-label mt-3 self-start">{p.status}</span><p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>{"url" in p && p.url ? <a href={p.url} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 self-start font-mono text-xs link-underline">{p.category === "Security" ? "Research profile" : "Visit website"}<ArrowUpRight size={14} /></a> : <p className="mt-7 font-mono text-xs text-muted-foreground">{p.status === "SAMPLE" ? "Sample work · no public demo" : "No public launch link"}</p>}</GlowCard>)}</div>
  </PageShell>;
}
