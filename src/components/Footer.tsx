export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs font-mono text-muted-foreground sm:flex-row sm:items-center">
        <p>© {year} yxosuf. All rights reserved.</p>
        <div className="flex gap-6">
          <a
            href="https://github.com/yxosuf"
            target="_blank"
            rel="noreferrer"
            className="link-underline hover:text-foreground"
          >
            github
          </a>
          <a
            href="https://x.com/yxosuf"
            target="_blank"
            rel="noreferrer"
            className="link-underline hover:text-foreground"
          >
            twitter
          </a>
          <a
            href="mailto:hello@yxosuf.dev"
            className="link-underline hover:text-foreground"
          >
            email
          </a>
        </div>
      </div>
    </footer>
  );
}
