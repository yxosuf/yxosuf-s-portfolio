import { ThemeArt } from "./Art";
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border"><ThemeArt dark="wave-dark" light="wave-light" alt="" className="footer-wave" />
      <div className="mx-auto flex max-w-[88rem] flex-col items-start justify-between gap-4 px-6 py-8 sm:px-10 lg:px-12 text-xs font-mono text-muted-foreground sm:flex-row sm:items-center">
        <p>© {year} yxosuf. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href="https://github.com/yxosuf" target="_blank" rel="noreferrer" className="link-underline">GitHub</a>
          <a href="https://www.linkedin.com/in/yoosuf-mohamed-39b281267/" target="_blank" rel="noreferrer" className="link-underline">LinkedIn</a>
          <a href="https://x.com/yxosufdev" target="_blank" rel="noreferrer" className="link-underline">X</a>
          <a href="https://www.instagram.com/_yxosuf/" target="_blank" rel="noreferrer" className="link-underline">Instagram</a>
          <a href="https://hackerone.com/yxosuf" target="_blank" rel="noreferrer" className="link-underline">HackerOne</a>
          <a href="mailto:yxosuf@gmail.com" className="link-underline">Email</a>
        </div>
      </div>
    </footer>
  );
}
