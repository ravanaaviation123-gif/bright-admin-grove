import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  UserRound,
  X,
} from "lucide-react";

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
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="utility-bar">
        <div className="site-container flex h-8 items-center justify-between gap-4 text-[10px]">
          <span className="font-medium tracking-wide">
            BUJUMBURA, BURUNDI <span className="px-2 opacity-40">/</span> INCLUSIVE DEVELOPMENT FOR
            ALL
          </span>
          <a
            href="mailto:grudeasbl@gmail.com"
            className="hidden items-center gap-2 opacity-85 transition hover:opacity-100 sm:flex"
          >
            <Mail size={12} /> grudeasbl@gmail.com
          </a>
        </div>
      </div>
      <div className="site-container flex h-20 items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="GRUDE home"
          onClick={() => setOpen(false)}
          className="flex min-w-0 items-center gap-4"
        >
          <span className="text-[32px] font-extrabold tracking-[-0.07em] text-primary">
            GRUDE<span className="text-accent">.</span>
          </span>
          <span className="hidden max-w-40 border-l border-border pl-4 text-[10px] font-semibold leading-relaxed uppercase tracking-[0.12em] text-muted-foreground sm:block">
            Awake. United.
            <br />
            Inclusive by nature.
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-5">
          <Link
            to="/login"
            className="hidden items-center gap-2 text-xs font-medium text-muted-foreground transition hover:text-primary sm:flex"
          >
            <UserRound size={14} /> Staff login
          </Link>
          <Link to="/opportunities" className="button-primary hidden text-xs sm:inline-flex">
            Get involved <ArrowUpRight size={16} />
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-navigation"
            onClick={() => setOpen(!open)}
            className="rounded-lg border border-border p-2.5 text-primary lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav
        id="site-navigation"
        aria-label="Main navigation"
        className={`${open ? "block" : "hidden"} border-t border-border/70 lg:block`}
      >
        <div className="site-container grid gap-1 py-3 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between lg:py-0">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="nav-link"
              activeProps={{ className: "nav-link nav-link-active" }}
            >
              {n.label}
            </Link>
          ))}
          <div className="sm:hidden">
            <Link to="/login" onClick={() => setOpen(false)} className="nav-link">
              Staff login <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="site-container grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="text-4xl font-extrabold tracking-[-0.07em]">
            GRUDE<span className="text-accent">.</span>
          </p>
          <p className="mt-5 max-w-xs text-sm leading-7 opacity-70">
            Génération Réveillée et Unie pour le Développement Inclusif — Generation Awake and
            United for Inclusive Development.
          </p>
          <p className="mt-6 flex items-center gap-2 text-xs font-medium">
            <Heart size={15} className="text-accent" /> A future where no one is left behind.
          </p>
        </div>
        <div>
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] opacity-50">
            Explore GRUDE
          </h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-xs">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="w-fit opacity-75 transition hover:opacity-100 hover:underline underline-offset-4"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="text-sm">
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] opacity-50">
            Let's connect
          </h2>
          <a
            href="mailto:grudeasbl@gmail.com"
            className="flex items-center gap-3 opacity-80 hover:opacity-100"
          >
            <Mail size={16} /> grudeasbl@gmail.com
          </a>
          <p className="mt-4 flex items-center gap-3 opacity-65">
            <MapPin size={16} /> Bujumbura, Burundi
          </p>
          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 border-b border-primary-foreground/30 pb-2 text-xs"
          >
            Start a conversation <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="site-container flex flex-col gap-3 py-6 text-[10px] opacity-55 sm:flex-row sm:justify-between">
          <p>© 2026 GRUDE asbl. All rights reserved.</p>
          <p>Privacy · Terms · Editorial policy · Accessibility · Safeguarding</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-intro relative overflow-hidden border-b border-border bg-secondary">
      <div className="site-container relative py-10 md:py-14">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-[11px] font-medium text-muted-foreground transition hover:text-primary"
        >
          Home <ArrowRight size={12} /> {eyebrow}
        </Link>
        <div className="page-hero-grid">
          <div className="page-hero-copy">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {eyebrow}
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.055em] text-primary sm:text-5xl md:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              {text}
            </p>
          </div>
          <aside className="page-hero-card" aria-label="GRUDE's guiding values">
            <div className="page-hero-card-heading">
              <span className="page-hero-icon">
                <HeartHandshake size={20} />
              </span>
              <span>What guides us</span>
            </div>
            <p className="page-hero-statement">
              Development is stronger when everyone has a place.
            </p>
            <div className="page-hero-values">
              {["Inclusion", "Equality", "Dignity", "Empowerment"].map((value) => (
                <span key={value}>{value}</span>
              ))}
            </div>
            <div className="page-hero-card-ring" aria-hidden="true" />
          </aside>
        </div>
      </div>
    </section>
  );
}

export function Section({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="site-container pt-16 md:pt-20">
      {title && (
        <div className="mb-8 flex items-center gap-5">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-primary md:text-4xl">
            {title}
          </h2>
          <span className="h-px flex-1 bg-border" />
        </div>
      )}
      {children}
    </section>
  );
}

export function Cards({ items }: { items: { title: string; text: string; meta?: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i, index) => (
        <article
          key={i.title}
          className="editorial-card group rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl md:p-7"
        >
          <div className="editorial-card-top mb-7 flex items-center justify-between">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-secondary text-xs font-bold text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px flex-1 bg-border mx-4" />
            <span className="h-2 w-2 rounded-full bg-accent" />
          </div>
          {i.meta && (
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-strong">
              {i.meta}
            </p>
          )}
          <h3 className="font-display text-2xl font-semibold leading-snug tracking-[-0.035em] text-primary">
            {i.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">{i.text}</p>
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
