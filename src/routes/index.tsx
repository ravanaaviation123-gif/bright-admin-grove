import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BookOpen, Camera, Clapperboard, Sprout } from "lucide-react";
import { Section, Cards, meta } from "@/components/site";
import { NewsletterForm } from "@/components/forms";
import generationArt from "@/assets/generation-together.asset.json";

export const Route = createFileRoute("/")({
  head: () => meta("Generation Awake and United for Inclusive Development", "GRUDE is a youth-led nonprofit using media, cinema, trainings and conferences for inclusive development."),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="overflow-hidden border-b border-border bg-secondary">
        <div className="site-container grid items-center gap-12 py-12 md:grid-cols-[1.1fr_0.9fr] md:gap-14 md:py-16 lg:gap-20">
          <div>
            <p className="eyebrow flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> Youth-led. Purpose-driven.</p>
            <h1 className="mt-6 font-display text-[44px] font-medium leading-[1.07] tracking-[-0.045em] text-primary sm:text-6xl lg:text-[72px]">A generation awake.<br />A future <span className="italic text-accent-strong">for everyone.</span></h1>
            <p className="mt-6 max-w-md text-base leading-8 text-muted-foreground">United for inclusive development. We use media, cinema, training and dialogue to create a world where no one is left behind.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link to="/about" className="button-primary">Discover GRUDE <ArrowUpRight size={17} /></Link>
              <Link to="/our-work" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">Explore Our Work <ArrowRight size={17} /></Link>
            </div>
            <div className="mt-12 flex items-center gap-3 border-t border-border pt-5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary/15 text-primary"><Sprout size={17} /></span><p className="max-w-80 text-[10px] font-medium leading-5 uppercase tracking-[0.1em] text-muted-foreground">Génération Réveillée et Unie pour le Développement Inclusif</p></div>
          </div>
          <figure className="relative mx-auto w-full max-w-lg">
            <div className="overflow-hidden rounded-t-[140px] rounded-b-2xl bg-primary/10"><img src={generationArt.url} alt="Editorial illustration of young people collaborating with notebooks, a camera and a laptop" width={1152} height={1440} fetchPriority="high" className="aspect-[4/4.5] w-full object-cover" /></div>
            <div className="absolute -bottom-3 left-4 right-4 flex items-center gap-4 rounded-xl border border-border bg-card px-6 py-4 shadow-sm md:-left-6 md:right-10"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-primary"><Sprout size={22} /></span><div><p className="font-display text-xl text-primary">Different voices. Shared purpose.</p><p className="mt-1 text-[11px] text-muted-foreground">Awake, united, and moving forward.</p></div></div>
            <figcaption className="mt-7 text-right text-[9px] uppercase tracking-widest text-muted-foreground">An illustration of our shared vision</figcaption>
          </figure>
        </div>
      </section>
      <section className="site-container py-10">
        <div className="grid gap-8 md:grid-cols-[1fr_3fr] md:items-center">
          <div><p className="eyebrow">Our collective impact</p><h2 className="mt-3 font-display text-2xl text-primary">Small steps.<br />Lasting change.</h2></div>
          <div className="grid grid-cols-2 gap-y-7 sm:grid-cols-4">{[["500+", "Youth trained"], ["120", "Stories published"], ["3", "Films produced"], ["10", "Areas of work"]].map(([n, l]) => <div key={l} className="border-l border-border pl-6"><p className="font-display text-4xl font-medium tracking-tight text-primary lg:text-5xl">{n}<span className="text-accent">.</span></p><p className="mt-2 text-xs text-muted-foreground">{l}</p></div>)}</div>
        </div>
        <p className="mt-6 text-right text-[10px] text-muted-foreground">Illustrative figures, to be verified (2026).</p>
      </section>
      <div className="border-t border-border">
        <Section>
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">What moves us</p><h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-primary md:text-5xl">Many paths. One purpose.</h2></div><Link to="/our-work" className="text-link">All our programs <ArrowUpRight size={16} /></Link></div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { title: "Training Clubs", text: "Leadership and skills for youth. Opening doors through learning, confidence and connection.", icon: BookOpen, number: "01", label: "Empower", to: "/our-work" as const },
              { title: "GRUDE Media", text: "Journalism for social change. Elevating the voices and stories that deserve to be heard.", icon: Camera, number: "02", label: "Amplify", to: "/media" as const },
              { title: "Vision Cinema", text: "Films that inspire action. Bringing a different perspective to the stories we share.", icon: Clapperboard, number: "03", label: "Inspire", to: "/cinema" as const },
            ].map((p) => <Link key={p.title} to={p.to} className="program-card group flex flex-col rounded-xl border border-border bg-card p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"><div className="flex items-start justify-between"><span className="grid h-14 w-14 place-items-center rounded-xl bg-secondary text-primary"><p.icon size={25} strokeWidth={1.4} /></span><span className="text-[11px] text-muted-foreground">{p.number} / {p.label}</span></div><h3 className="mt-8 font-display text-3xl tracking-tight text-primary">{p.title}</h3><p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">{p.text}</p><span className="mt-7 flex items-center justify-between border-t border-border pt-5 text-xs font-semibold text-primary">Explore program <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span></Link>)}
          </div>
        </Section>
      </div>
      <Section>
        <div className="grid gap-8 rounded-2xl bg-primary px-8 py-12 text-primary-foreground md:grid-cols-[1.4fr_1fr] md:items-center md:px-14 md:py-14"><div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">Our reason for being</p><h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight md:text-4xl">Inclusion isn't an ambition.<br />It's where we begin.</h2></div><div><p className="text-sm leading-7 opacity-75">We believe everyone deserves to live with dignity, contribute to their community, and shape their own future.</p><Link to="/about" className="mt-6 inline-flex items-center gap-3 text-xs font-semibold">Meet the generation behind GRUDE <ArrowUpRight size={17} /></Link></div></div>
      </Section>
      <Section>
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">From our newsroom</p><h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-primary">Stories that matter.</h2></div><Link to="/media" className="text-link">Read the Latest <ArrowUpRight size={16} /></Link></div>
        <Cards items={[
          { title: "Youth unemployment: voices from Bujumbura", text: "By GRUDE Newsroom", meta: "Youth · 10 Dec 2026" },
          { title: "Disability and the workplace", text: "By Egide Ininahazwe", meta: "Human rights · 28 Nov 2026" },
          { title: "Closing the digital gap", text: "By GRUDE Newsroom", meta: "Technology · 15 Nov 2026" },
        ]} />
      </Section>
      <Section>
        <div className="flex flex-col justify-between gap-8 border-y border-border py-10 md:flex-row md:items-center"><div><p className="eyebrow">There's a place for you</p><h2 className="mt-3 font-display text-3xl text-primary">Be part of what comes next.</h2></div><div className="flex flex-wrap gap-3"><Link to="/opportunities" className="button-primary">Volunteer <ArrowUpRight size={16} /></Link><Link to="/partners" className="button-outline">Partner with Us <ArrowUpRight size={16} /></Link></div></div>
      </Section>
      <Section>
        <div className="grid gap-8 rounded-2xl bg-secondary p-8 md:grid-cols-2 md:items-center md:p-12"><div><p className="eyebrow">Stay connected</p><h2 className="mt-3 font-display text-3xl font-medium text-primary">A little inspiration in your inbox.</h2><p className="mt-3 text-sm text-muted-foreground">Get our stories and opportunities. Stay informed.</p></div><NewsletterForm /></div>
      </Section>
    </>
  );
}
