import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown, ShieldCheck } from "lucide-react";
import { GlowCard, glowPointer } from "../components/Glow";
import { skills, pageMeta } from "../lib/portfolio";
import { ThemeArt, skillArt } from "../components/Art";
import { BlockSculpture } from "../components/BlockSculpture";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta("Yoosuf — Web Builder & Digital Operator, Sri Lanka", "Yoosuf’s personal portfolio: web building, AI-agent direction, bug bounty research and digital products. Real work, honest labels.") }),
  component: Index,
});
function Index() {
  return <div className="mx-auto max-w-[88rem] px-6 pb-24 pt-16 sm:px-10 sm:pt-28 lg:px-12">
    <section className="fade-in-up relative"><BlockSculpture />
      <p className="eyebrow mb-8 flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-primary" /> Sri Lanka · Web builder & digital operator</p>
      <h1 className="hero-title">Yoosuf<span className="text-primary">.</span></h1>
      <p className="mt-6 max-w-2xl text-2xl font-medium leading-snug tracking-tight sm:text-3xl">Curiosity across disciplines.<br /><span className="text-muted-foreground">Care in everything I create.</span></p>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">I build websites and digital products, direct AI agents, and explore security through bug bounty research. I study the data, make a plan, and build with intention.</p>
      <p className="mt-4 max-w-xl text-base font-medium leading-relaxed">If I don’t feel the art in what I’m doing, I’m not going to win.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link to="/projects" onPointerMove={glowPointer} className="ember-button primary-button">View work <ArrowUpRight size={17} /></Link>
        <Link to="/contact" onPointerMove={glowPointer} className="ember ember-button">Get in touch <ArrowUpRight size={17} /></Link>
      </div>
      <a href="#skills" className="mt-16 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">A little more about me <ArrowDown size={14} /></a>
    </section>
    <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0,1].map(k => <span key={k}>{["WEB","AI AGENTS","SECURITY","MOTION","HARDWARE","BUG BOUNTY","LOCAL AI","AUTOMATION"].map(w => <span key={w}>{w}<i className="marquee-dot" /></span>)}</span>)}</div></div>
    <section className="section-grid mt-16">
      <h2 className="eyebrow">01 / About</h2>
      <div><h3 className="mb-5 text-2xl font-medium tracking-tight">Many interests. One honest approach.</h3><p className="text-base leading-relaxed text-muted-foreground">I’m Yoosuf, from Sri Lanka. My work connects web design, AI-agent direction, security research and creative production. I’m currently studying an HND in AI at ESOFT.</p><p className="mt-4 text-base leading-relaxed text-muted-foreground">I work with AI to do technical work and understand systems conceptually — I don’t claim to hand-code everything. What matters to me is thoughtful work, real data and clear communication.</p><div className="mt-6 flex items-center gap-2 text-sm"><ShieldCheck size={17} className="text-primary" /> Build honestly. Research responsibly.</div></div>
    </section>
    <section id="skills" className="section-grid scroll-mt-24">
      <div><h2 className="eyebrow">02 / Skills</h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground">A toolkit beyond<br className="hidden md:block" /> a single stack.</p></div>
      <div className="grid gap-4 sm:grid-cols-2">{skills.map((s, i) => <GlowCard key={s.name} label={s.name} className="skill-card p-7"><ThemeArt dark={skillArt[i][0]} light={skillArt[i][1]} alt={s.name} className="card-art" /><span className="eyebrow">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-6 text-lg font-medium tracking-tight">{s.name}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.detail}</p></GlowCard>)}</div>
    </section>
    <section className="section-grid"><h2 className="eyebrow">03 / How I work</h2><div className="grid gap-6 sm:grid-cols-3">{[["Study", "Understand the problem, the data and the people."], ["Build", "Plan carefully. Use real content and honest labels."], ["Check", "Audit the details before sharing or launching."]].map(([title, detail]) => <div key={title}><h3 className="text-lg font-medium">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p></div>)}</div></section>
    <section className="mt-20 border-t border-border pt-12 flex flex-wrap items-center justify-between gap-6"><p className="text-2xl font-medium tracking-tight">Something worth building?</p><Link to="/contact" onPointerMove={glowPointer} className="ember ember-button">Get in touch <ArrowUpRight size={17} /></Link></section>
  </div>;
}
