import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const NAV = [
  { to: "/about", label: "About GRUDE" },
  { to: "/our-work", label: "Our Work" },
  { to: "/media", label: "GRUDE Media" },
  { to: "/cinema", label: "Vision Cinema" },
  { to: "/multimedia", label: "Multimedia" },
  { to: "/impact", label: "Impact & Resources" },
  { to: "/opportunities", label: "Opportunities" },
  { to: "/partners", label: "Partners" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="font-display text-2xl font-bold text-primary">GRUDE</Link>
        <nav className="hidden flex-wrap gap-4 text-sm lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-foreground/80 hover:text-primary" activeProps={{ className: "text-primary font-semibold" }}>{n.label}</Link>
          ))}
        </nav>
        <Link to="/login" className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground">Login</Link>
      </div>
      <nav className="flex gap-4 overflow-x-auto px-4 pb-2 text-sm lg:hidden">
        {NAV.map((n) => <Link key={n.to} to={n.to} className="shrink-0 text-foreground/80">{n.label}</Link>)}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">GRUDE</p>
          <p className="mt-2 text-sm opacity-80">Génération Réveillée et Unie pour le Développement Inclusif — Generation Awake and United for Inclusive Development.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {NAV.map((n) => <Link key={n.to} to={n.to} className="opacity-80 hover:opacity-100">{n.label}</Link>)}
        </div>
        <div className="text-sm opacity-80">
          <p>grudeasbl@gmail.com</p><p>Bujumbura, Burundi</p>
          <p className="mt-4">Privacy · Terms · Editorial policy · Accessibility · Safeguarding</p>
        </div>
      </div>
      <p className="border-t border-primary-foreground/20 py-4 text-center text-xs opacity-70">© 2026 GRUDE asbl. All rights reserved.</p>
    </footer>
  );
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold text-primary md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}

export function Section({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14">
      {title && <h2 className="mb-6 font-display text-3xl font-bold text-primary">{title}</h2>}
      {children}
    </section>
  );
}

export function Cards({ items }: { items: { title: string; text: string; meta?: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <article key={i.title} className="rounded-xl border bg-card p-6 transition hover:shadow-lg">
          {i.meta && <p className="text-xs font-semibold uppercase tracking-wider text-accent">{i.meta}</p>}
          <h3 className="mt-1 text-lg font-semibold">{i.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{i.text}</p>
        </article>
      ))}
    </div>
  );
}

export const meta = (title: string, description: string) => ({
  meta: [
    { title: `${title} | GRUDE` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | GRUDE` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
