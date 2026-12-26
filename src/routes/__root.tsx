import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FlameShader } from "../components/FlameShader";
import { PixelBackground } from "../components/PixelBackground";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 items-center justify-center px-6">
        <div className="max-w-md text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Error 404
          </p>
          <h1 className="mt-4 text-6xl font-semibold tracking-tight">Not found.</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            This page doesn't exist — or it moved.
          </p>
          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex items-center justify-center border border-foreground px-5 py-2.5 font-mono text-sm transition-colors hover:bg-foreground hover:text-background"
            >
              ← Back home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Yoosuf — Web Builder & Digital Operator" },
      {
        name: "description",
        content: "Yoosuf’s personal portfolio — web building, AI-agent direction and authorised bug bounty research.",
      },
      { name: "author", content: "yxosuf" },
      { property: "og:title", content: "Yoosuf — Web Builder & Digital Operator" },
      {
        property: "og:description",
        content: "Yoosuf’s personal portfolio — web building, AI-agent direction and authorised bug bounty research.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <FlameShader />
      <PixelBackground />
      <Header />
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
