import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, Cards, meta } from "@/components/site";
import { NewsletterForm } from "@/components/forms";

export const Route = createFileRoute("/")({
  head: () => meta("Generation Awake and United for Inclusive Development", "GRUDE is a youth-led nonprofit using media, cinema, trainings and conferences for inclusive development."),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-24">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Génération Réveillée et Unie pour le Développement Inclusif</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-tight md:text-7xl">A generation awake, united for inclusive development.</h1>
          <p className="mt-6 max-w-2xl text-lg opacity-85">Youth-led nonprofit using media, cinema, trainings and conferences so no one is left behind.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/about" className="rounded-md bg-accent px-5 py-3 font-semibold text-accent-foreground">Discover GRUDE</Link>
            <Link to="/our-work" className="rounded-md border border-primary-foreground/40 px-5 py-3">Explore Our Work</Link>
            <Link to="/media" className="rounded-md border border-primary-foreground/40 px-5 py-3">Read the Latest</Link>
            <Link to="/opportunities" className="rounded-md border border-primary-foreground/40 px-5 py-3">Volunteer</Link>
            <Link to="/partners" className="rounded-md border border-primary-foreground/40 px-5 py-3">Partner with Us</Link>
          </div>
        </div>
      </section>
      <Section title="Impact at a glance">
        <div className="grid gap-5 sm:grid-cols-4">
          {[["500+","Youth trained"],["120","Stories published"],["3","Films produced"],["10","Areas of work"]].map(([n,l]) => (
            <div key={l} className="rounded-xl bg-secondary p-6 text-center"><p className="font-display text-4xl font-bold text-primary">{n}</p><p className="text-sm text-muted-foreground">{l}</p></div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Illustrative figures, to be verified (2026).</p>
      </Section>
      <Section title="Featured programs">
        <Cards items={[
          { title: "Training Clubs", text: "Leadership and skills for youth.", meta: "Program" },
          { title: "GRUDE Media", text: "Journalism for social change.", meta: "Program" },
          { title: "GRUDE Vision Cinema", text: "Films that inspire action.", meta: "Program" },
        ]} />
      </Section>
      <Section title="Latest from GRUDE Media">
        <Cards items={[
          { title: "Youth unemployment: voices from Bujumbura", text: "By GRUDE Newsroom", meta: "Youth · 10 Dec 2026" },
          { title: "Disability and the workplace", text: "By Egide Ininahazwe", meta: "Human rights · 28 Nov 2026" },
          { title: "Closing the digital gap", text: "By GRUDE Newsroom", meta: "Technology · 15 Nov 2026" },
        ]} />
      </Section>
      <Section>
        <div className="rounded-2xl bg-accent p-10 text-accent-foreground md:flex md:items-center md:justify-between">
          <div><h2 className="font-display text-3xl font-bold">Stay informed</h2><p>Get our stories and opportunities in your inbox.</p></div>
          <NewsletterForm />
        </div>
      </Section>
    </>
  );
}
