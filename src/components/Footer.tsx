export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[88rem] flex-col items-start justify-between gap-4 px-6 py-8 sm:px-10 lg:px-12 text-xs font-mono text-muted-foreground sm:flex-row sm:items-center">
        <p>© {year} yxosuf. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="https://hackerone.com/yxosuf" target="_blank" rel="noreferrer" className="link-underline">HackerOne</a>
          <a href="mailto:yxosuf@gmail.com" className="link-underline">Email</a>
        </div>
      </div>
    </footer>
  );
}
