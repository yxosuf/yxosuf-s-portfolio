# Portfolio for yxosuf

A minimal, typography-led black & white portfolio for a software developer. Built as a multi-route TanStack Start site so each section is shareable and SEO-friendly.

## Look & Feel

- Pure black & white palette: white background, near-black text, subtle gray for muted/borders. One soft hover/focus state (underline or invert).
- Large typographic hero, generous whitespace, tight grid for content.
- Sans-serif for UI/body, slightly heavier display weight for headings. Monospace accents for project tech tags and small labels (developer touch).
- Dark mode toggle (inverts to black bg / white text) — same minimal language.
- Subtle motion only: fade/slide-in on scroll, link underline transitions. No flashy animations.

## Pages & Structure

```text
/             Home — Hero + About
/projects     Projects / Work
/experience   Experience / Resume
/contact      Contact + Socials
```

Shared header (name "yxosuf" left, nav links right, theme toggle) and minimal footer (© year, socials) on every route via `__root.tsx`.

### Home (`/`)
- Hero: name, one-line role ("Software engineer building …"), short intro paragraph.
- About: 2–3 paragraph bio, optional portrait, list of core skills/stack as mono tags.
- Quick links to Projects and Contact.

### Projects (`/projects`)
- Responsive grid (1 col mobile → 2 col tablet → 3 col desktop) of project cards.
- Each card: title, one-line description, tech tags, links (live demo + GitHub).
- Optional thumbnail/screenshot per project (B&W or desaturated on hover-out, color on hover — still feels minimal).

### Experience (`/experience`)
- Vertical timeline: roles (company, title, dates, bullet highlights).
- Education section below.
- "Download résumé (PDF)" link if you provide one.

### Contact (`/contact`)
- Big "Let's work together" headline + email (mailto link, click-to-copy).
- Social links: GitHub, LinkedIn, X/Twitter, etc. as a clean text list.
- (Optional) simple contact form — say the word and I'll add it with Lovable Cloud later.

## Content Handling

- I'll scaffold each page with clearly-marked placeholders matching the structure above.
- As soon as you send your bio, project list (title, description, stack, links), roles, and socials, I'll drop them straight in — no rework needed.

## Responsive & Accessibility

- Mobile-first; verified at 375px (your current viewport) up to wide desktop.
- Mobile nav collapses to a hamburger sheet.
- High contrast (B&W = great a11y), keyboard-focusable links, semantic landmarks, alt text on images.

## Technical Notes

- TanStack Start file-based routes: `index.tsx`, `projects.tsx`, `experience.tsx`, `contact.tsx`. Each route defines its own `head()` (title, description, og:title, og:description) for SEO and sharing.
- Shared `Header` and `Footer` components rendered from `__root.tsx`.
- Theme toggle persists in `localStorage` and applies the existing `.dark` class already wired in `styles.css`.
- Tweak `--background`, `--foreground`, `--muted-foreground`, `--border` in `styles.css` to the strict B&W palette; keep the rest of the design tokens.
- Typography via a Google Font pair (e.g. Inter + JetBrains Mono) loaded in `__root.tsx` head.
- shadcn/ui primitives (button, sheet, separator) restyled to the minimal palette.

Reply with your details (or say "use placeholders for now") and I'll build it.