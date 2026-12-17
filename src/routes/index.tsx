import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  Clapperboard,
  Sprout,
  UsersRound,
} from "lucide-react";
import { Section, meta } from "@/components/site";
import { NewsletterForm } from "@/components/forms";
import { HomeNewsFeed, HomeOpportunityHighlights, ProgramsGrid } from "@/components/content-feed";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Generation Awake and United for Inclusive Development",
      "GRUDE is a youth-led nonprofit using media, cinema, trainings and conferences for inclusive development.",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="home-hero overflow-hidden border-b border-border bg-secondary">
        <div className="site-container grid items-center gap-12 py-12 md:grid-cols-[1.1fr_0.9fr] md:gap-14 md:py-16 lg:gap-20">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent" /> Youth-led · Burundi · Open to the
              world
            </p>
            <h1 className="mt-6 font-display text-[44px] font-bold leading-[1.04] tracking-[-0.06em] text-primary sm:text-6xl lg:text-[72px]">
              A generation awake.
              <br />A future <span className="italic text-accent-strong">for everyone.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-8 text-muted-foreground">
              United for inclusive development. We use media, cinema, training and dialogue to
              create a world where no one is left behind.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/about" className="button-primary">
                Discover GRUDE <ArrowUpRight size={17} />
              </Link>
              <Link
                to="/our-work"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                Explore Our Work <ArrowRight size={17} />
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-3 border-t border-border pt-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Sprout size={18} />
              </span>
              <p className="max-w-80 text-[10px] font-medium leading-5 uppercase tracking-[0.1em] text-muted-foreground">
                Génération Réveillée et Unie pour le Développement Inclusif
              </p>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-lg">
            <div
              role="img"
              aria-label="Illustration representing GRUDE's media, cinema, education and community work"
              className="home-hero-image home-hero-art overflow-hidden rounded-[1.25rem]"
            >
              <div className="home-art-kicker">
                <span className="home-art-mark">G.</span>
                <span>COMMUNITY · MEDIA · IMPACT</span>
              </div>
              <div className="home-art-orbit home-art-orbit-one" />
              <div className="home-art-orbit home-art-orbit-two" />
              <div className="home-art-disc">
                <UsersRound size={52} strokeWidth={1.2} />
                <span>GRUDE</span>
                <small>AWAKE · UNITED · INCLUSIVE</small>
              </div>
              <div className="home-art-tile home-art-tile-top">
                <Camera size={19} />
                <span>STORIES WITH PURPOSE</span>
              </div>
              <div className="home-art-tile home-art-tile-left">
                <BookOpen size={19} />
                <span>LEARNING TOGETHER</span>
              </div>
              <div className="home-art-tile home-art-tile-right">
                <Clapperboard size={19} />
                <span>VOICES ON SCREEN</span>
              </div>
              <div className="home-art-footer">
                <span className="home-art-footer-icon">
                  <Sprout size={21} />
                </span>
                <div>
                  <p>Different voices. Shared purpose.</p>
                  <small>Awake, united, and moving forward.</small>
                </div>
              </div>
            </div>
          </figure>
        </div>
      </section>
      <Section>
        <HomeOpportunityHighlights />
      </Section>
      <Section>
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">From our newsroom</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-primary md:text-5xl">
              Stories that matter.
            </h2>
          </div>
          <Link to="/media" className="text-link">
            Read the Latest <ArrowUpRight size={16} />
          </Link>
        </div>
        <HomeNewsFeed />
      </Section>
      <section className="site-container py-12">
        <div className="grid gap-8 rounded-2xl border border-border bg-card p-7 md:grid-cols-[1fr_2.1fr] md:items-center md:p-10">
          <div>
            <p className="eyebrow">A movement with purpose</p>
            <h2 className="mt-3 max-w-xs font-display text-3xl leading-tight text-primary">
              Inclusive by principle. Accountable in practice.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-4">
            {[
              ["10", "Areas of intervention"],
              ["4", "Guiding values"],
              ["3", "Governance bodies"],
              ["2024", "Founded"],
            ].map(([n, l]) => (
              <div key={l} className="border-l border-border pl-5">
                <p className="font-display text-3xl font-medium tracking-tight text-primary lg:text-4xl">
                  {n}
                  <span className="text-accent">.</span>
                </p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
          <p className="text-right text-[10px] text-muted-foreground md:col-span-2">
            Institutional facts from GRUDE's project brief. Program outcomes are reported
            separately.
          </p>
        </div>
      </section>
      <div className="border-t border-border">
        <Section>
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">What moves us</p>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-primary md:text-5xl">
                Many paths. One purpose.
              </h2>
            </div>
            <Link to="/our-work" className="text-link">
              All our programs <ArrowUpRight size={16} />
            </Link>
          </div>
          <ProgramsGrid home />
        </Section>
      </div>
      <Section>
        <div className="grid gap-8 rounded-2xl bg-primary px-8 py-12 text-primary-foreground md:grid-cols-[1.4fr_1fr] md:items-center md:px-14 md:py-14">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
              Our reason for being
            </p>
            <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight md:text-4xl">
              Inclusion isn't an ambition.
              <br />
              It's where we begin.
            </h2>
          </div>
          <div>
            <p className="text-sm leading-7 opacity-75">
              We believe everyone deserves to live with dignity, contribute to their community, and
              shape their own future.
            </p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-3 text-xs font-semibold">
              Meet the generation behind GRUDE <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </Section>
      <Section>
        <div className="flex flex-col justify-between gap-8 border-y border-border py-10 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">There's a place for you</p>
            <h2 className="mt-3 font-display text-3xl text-primary">Be part of what comes next.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/opportunities" className="button-primary">
              Volunteer <ArrowUpRight size={16} />
            </Link>
            <Link to="/partners" className="button-outline">
              Partner with Us <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </Section>
      <Section>
        <div className="grid gap-8 rounded-2xl bg-secondary p-8 md:grid-cols-2 md:items-center md:p-12">
          <div>
            <p className="eyebrow">Stay connected</p>
            <h2 className="mt-3 font-display text-3xl font-medium text-primary">
              A little inspiration in your inbox.
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Get our stories and opportunities. Stay informed.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </Section>
    </>
  );
}
