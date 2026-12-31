import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PageShell } from "../components/PageShell";
import { GlowCard, glowPointer } from "../components/Glow";
import { pageMeta } from "../lib/portfolio";
import { ThemeArt } from "../components/Art";
export const Route = createFileRoute("/contact")({ head: () => ({ meta: pageMeta("Contact — Yoosuf", "Contact Yoosuf in Sri Lanka through WhatsApp, email, Instagram or HackerOne.") }), component: Contact });
const EMAIL = "yxosuf@gmail.com";
const socials = [{ label: "GitHub", handle: "@yxosuf", href: "https://github.com/yxosuf" }, { label: "LinkedIn", handle: "Yoosuf Mohamed", href: "https://www.linkedin.com/in/yoosuf-mohamed-39b281267/" }, { label: "X", handle: "@yxosufdev", href: "https://x.com/yxosufdev" }, { label: "Instagram", handle: "@_yxosuf", href: "https://www.instagram.com/_yxosuf/" }, { label: "HackerOne", handle: "yxosuf", href: "https://hackerone.com/yxosuf" }];
function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setError(false); } catch { setError(true); } };
  return <PageShell eyebrow="Say hello / 03" title="Let’s connect." intro="A project, an idea, or just a conversation. You can reach me directly — no forms, no fuss.">
    <ThemeArt dark="wave-dark" light="wave-light" alt="Wave art" className="art-band" /><GlowCard label="Email contact" className="p-7 sm:p-10"><p className="eyebrow">Email</p><div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3"><a href={`mailto:${EMAIL}`} className="break-all text-xl font-medium tracking-tight sm:text-3xl link-underline justify-self-start">{EMAIL}</a><button type="button" onClick={copy} aria-label="Copy email address" onPointerMove={glowPointer} className="ember ember-button copy-button">{copied ? <Check size={16} /> : <Copy size={16} />}<span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span></button></div><p role="status" className="mt-3 text-xs text-muted-foreground">{error ? "Please select and copy the email address directly." : copied ? "Email copied to clipboard." : "A direct line to me."}</p></GlowCard>
    <a href="https://wa.me/94781218663" target="_blank" rel="noreferrer" onPointerMove={glowPointer} className="ember-card mt-5 flex items-center justify-between gap-4 p-7 sm:p-10"><div><p className="eyebrow">WhatsApp</p><p className="mt-4 text-2xl font-medium tracking-tight">+94 78 121 8663</p><p className="mt-2 text-sm text-muted-foreground">Sri Lanka · Send me a message</p></div><ArrowUpRight className="shrink-0" size={22} /></a>
    <section className="mt-14"><h2 className="eyebrow mb-6">Elsewhere</h2><ul className="space-y-3">{socials.map(s => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" onPointerMove={glowPointer} className="ember ember-card grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-7 py-6"><div className="min-w-0 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-12"><span className="eyebrow sm:w-28">{s.label}</span><span className="text-lg">{s.handle}</span></div><ArrowUpRight size={18} /></a></li>)}</ul></section>
  </PageShell>;
}
