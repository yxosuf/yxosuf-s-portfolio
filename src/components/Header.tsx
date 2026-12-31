import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { glowPointer } from "./Glow";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="relative flex h-16 w-full items-center justify-between px-5 sm:px-7">
        <Link
          to="/"
          className="font-mono text-sm font-medium tracking-tight"
          onClick={() => setOpen(false)}
        >
          yxosuf<span className="dev-wrap"><span className="dev-typing">.dev</span><span className="dev-cursor" aria-hidden="true" /></span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "selected-tab" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              onPointerMove={glowPointer}
              className="ember-tab"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block"><ThemeToggle /></div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            onPointerMove={glowPointer}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border md:hidden">
          <div className="flex w-full flex-col px-5 py-2 sm:px-7">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "selected-tab" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                onPointerMove={glowPointer}
                className="ember-tab my-1"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
