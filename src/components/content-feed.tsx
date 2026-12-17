import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, Camera, RefreshCw } from "lucide-react";
import {
  usePublishedArticles,
  usePublishedFilms,
  usePublishedMediaItems,
  usePublishedOpportunities,
  usePublishedPartners,
  usePublishedPrograms,
  type Article,
} from "@/lib/public-content";

function FeedMessage({ children, onRetry }: { children: React.ReactNode; onRetry?: () => void }) {
  return (
    <div className="rounded-xl border border-border bg-card px-6 py-8 text-sm text-muted-foreground">
      {children}
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 flex items-center gap-2 font-semibold text-primary"
        >
          <RefreshCw size={14} /> Try again
        </button>
      )}
    </div>
  );
}

function ArticleCards({ articles }: { articles: Article[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <article
          key={article.id}
          className="group overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-lg"
        >
          {article.lead_image && (
            <img
              src={article.lead_image}
              alt=""
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
          )}
          <div className="p-6 md:p-7">
            <div className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-strong">
              <span>{article.category}</span>
              <span>
                {article.published_at
                  ? new Date(article.published_at).toLocaleDateString(undefined, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : ""}
              </span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-medium leading-snug text-primary">
              {article.title}
            </h3>
            {article.standfirst && (
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">
                {article.standfirst}
              </p>
            )}
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
              <span>GRUDE Newsroom</span>
              <a
                href={`/story/${encodeURIComponent(article.slug)}`}
                className="inline-flex items-center gap-1 font-semibold text-primary"
              >
                Read story{" "}
                <ArrowUpRight
                  size={14}
                  className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HomeNewsFeed() {
  const { data, isPending, error, refetch } = usePublishedArticles();
  if (isPending) return <FeedMessage>Loading the latest GRUDE stories…</FeedMessage>;
  if (error)
    return (
      <FeedMessage onRetry={() => void refetch()}>
        Stories could not be loaded. Please try again.
      </FeedMessage>
    );
  if (!data?.length)
    return (
      <FeedMessage>
        New stories from GRUDE Media will appear here as soon as they are published.
      </FeedMessage>
    );
  const [featured, ...stories] = data.slice(0, 4);
  if (!featured)
    return <FeedMessage>New GRUDE stories will appear here after publication.</FeedMessage>;
  return (
    <div className="home-news-layout">
      <a href={`/story/${encodeURIComponent(featured.slug)}`} className="home-news-feature">
        {featured.lead_image ? (
          <img src={featured.lead_image} alt="" loading="lazy" />
        ) : (
          <div className="home-news-art" aria-hidden="true">
            <Camera size={38} strokeWidth={1.2} />
            <span>GRUDE MEDIA</span>
          </div>
        )}
        <div className="home-news-feature-copy">
          <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.13em] text-accent-strong">
            <span>{featured.category}</span>
            {featured.published_at && (
              <time dateTime={featured.published_at}>
                {new Date(featured.published_at).toLocaleDateString(undefined, {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </time>
            )}
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-primary md:text-3xl">
            {featured.title}
          </h3>
          {featured.standfirst && (
            <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">
              {featured.standfirst}
            </p>
          )}
          <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-primary">
            Read the story <ArrowUpRight size={15} />
          </span>
        </div>
      </a>
      <div className="home-news-rail">
        {stories.length ? (
          stories.map((story) => (
            <a
              key={story.id}
              href={`/story/${encodeURIComponent(story.slug)}`}
              className="home-news-item"
            >
              <span className="home-news-item-index">{story.category}</span>
              <h3>{story.title}</h3>
              <div>
                <span>GRUDE Newsroom</span>
                {story.published_at && (
                  <time dateTime={story.published_at}>
                    {new Date(story.published_at).toLocaleDateString(undefined, {
                      day: "numeric",
                      month: "short",
                    })}
                  </time>
                )}
              </div>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))
        ) : (
          <div className="home-news-rail-note">
            <p className="eyebrow">From the field</p>
            <p>More reporting and community voices will be shared here.</p>
          </div>
        )}
        <Link to="/media" className="home-news-all">
          All newsroom stories <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  );
}

export function HomeOpportunityHighlights() {
  const { data, isPending, error, refetch } = usePublishedOpportunities();
  if (isPending) return <FeedMessage>Loading opportunities and events…</FeedMessage>;
  if (error)
    return (
      <FeedMessage onRetry={() => void refetch()}>
        Opportunities could not be loaded. Please try again.
      </FeedMessage>
    );
  if (!data?.length)
    return (
      <div className="home-opportunity-empty">
        <div>
          <p className="eyebrow">Join the movement</p>
          <h3>Find your way to make a difference.</h3>
          <p>Explore ways to volunteer, learn, collaborate and take part in GRUDE activities.</p>
        </div>
        <Link to="/opportunities" className="button-primary">
          Explore opportunities <ArrowUpRight size={15} />
        </Link>
      </div>
    );
  return (
    <div className="home-opportunity-layout">
      <div className="home-opportunity-intro">
        <p className="eyebrow">Take part</p>
        <h3>
          Open doors.
          <br />
          Shared progress.
        </h3>
        <p>Ways to learn, contribute and connect with GRUDE.</p>
        <Link to="/opportunities" className="text-link">
          View all opportunities <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="home-opportunity-list">
        {data.slice(0, 3).map((item) => (
          <Link key={item.id} to="/opportunities" className="home-opportunity-card">
            <span className="home-opportunity-icon">
              <CalendarDays size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="home-opportunity-meta">
                {item.kind}
                {item.deadline &&
                  ` · Deadline ${new Date(item.deadline).toLocaleDateString(undefined, { day: "numeric", month: "short" })}`}
              </span>
              <strong>{item.title}</strong>
              {item.location && <span className="home-opportunity-location">{item.location}</span>}
            </span>
            <ArrowUpRight size={16} className="shrink-0 text-accent-strong" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function MediaNewsFeed() {
  const { data, isPending, error, refetch } = usePublishedArticles();
  if (isPending) return <FeedMessage>Loading published stories…</FeedMessage>;
  if (error)
    return (
      <FeedMessage onRetry={() => void refetch()}>
        The newsroom archive could not be loaded. Please try again.
      </FeedMessage>
    );
  if (!data?.length)
    return <FeedMessage>No stories have been published yet. Please check back soon.</FeedMessage>;
  return <ArticleCards articles={data} />;
}

export function ProgramsGrid({ home = false }: { home?: boolean }) {
  const { data, isPending, error, refetch } = usePublishedPrograms();
  if (isPending) return <FeedMessage>Loading GRUDE programs…</FeedMessage>;
  if (error)
    return (
      <FeedMessage onRetry={() => void refetch()}>
        Programs could not be loaded. Please try again.
      </FeedMessage>
    );
  if (!data?.length) {
    if (!home)
      return <FeedMessage>Program information will appear here when it is published.</FeedMessage>;
    return (
      <div className="grid gap-5 md:grid-cols-3">
        {[
          [
            "Training Clubs",
            "Leadership and skills for youth. Opening doors through learning, confidence and connection.",
          ],
          [
            "GRUDE Media",
            "Journalism for social change. Elevating the voices and stories that deserve to be heard.",
          ],
          [
            "Vision Cinema",
            "Films that inspire action. Bringing a different perspective to the stories we share.",
          ],
        ].map(([title, description], index) => (
          <Link
            key={title}
            to="/our-work"
            className="program-card group flex flex-col rounded-xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary font-display text-lg text-primary">
                0{index + 1}
              </span>
              <ArrowUpRight size={17} className="text-accent-strong" />
            </div>
            <h3 className="mt-7 font-display text-2xl text-primary">{title}</h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{description}</p>
            <span className="mt-6 border-t border-border pt-4 text-xs font-semibold text-primary">
              Explore program
            </span>
          </Link>
        ))}
      </div>
    );
  }
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {data.map((program) => (
        <article
          key={program.id}
          className="overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-lg"
        >
          {program.image && (
            <img
              src={program.image}
              alt=""
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
          )}
          <div className="p-6">
            <p className="eyebrow">GRUDE program</p>
            <h3 className="mt-3 font-display text-2xl text-primary">{program.name}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {program.description || "A GRUDE initiative for inclusive development."}
            </p>
            <Link
              to="/our-work"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-primary"
            >
              Learn more <ArrowUpRight size={14} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function FilmsGrid() {
  const { data, isPending, error, refetch } = usePublishedFilms();
  if (isPending) return <FeedMessage>Loading films…</FeedMessage>;
  if (error)
    return (
      <FeedMessage onRetry={() => void refetch()}>
        The film catalogue could not be loaded. Please try again.
      </FeedMessage>
    );
  if (!data?.length)
    return (
      <FeedMessage>
        New films and screening information will appear here when published.
      </FeedMessage>
    );
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {data.map((film) => (
        <article key={film.id} className="overflow-hidden rounded-xl border border-border bg-card">
          {film.poster && (
            <img
              src={film.poster}
              alt=""
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          )}
          <div className="p-6">
            <p className="eyebrow">
              {[film.genre, film.duration_min ? `${film.duration_min} min` : null]
                .filter(Boolean)
                .join(" · ") || "GRUDE Vision Cinema"}
            </p>
            <h3 className="mt-3 font-display text-2xl text-primary">{film.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {film.synopsis || "A GRUDE Vision Cinema production."}
            </p>
            {film.director && (
              <p className="mt-4 text-xs text-muted-foreground">Directed by {film.director}</p>
            )}
            {film.trailer_url && (
              <a
                href={film.trailer_url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-primary"
              >
                Watch trailer <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function OpportunitiesGrid() {
  const { data, isPending, error, refetch } = usePublishedOpportunities();
  if (isPending) return <FeedMessage>Loading opportunities…</FeedMessage>;
  if (error)
    return (
      <FeedMessage onRetry={() => void refetch()}>
        Opportunities could not be loaded. Please try again.
      </FeedMessage>
    );
  if (!data?.length)
    return (
      <FeedMessage>
        There are no open calls right now. Check back for new opportunities.
      </FeedMessage>
    );
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {data.map((item) => (
        <article key={item.id} className="rounded-xl border border-border bg-card p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-strong">
              {item.kind}
            </span>
            {item.deadline && (
              <span className="text-xs text-muted-foreground">
                Closes {new Date(item.deadline).toLocaleDateString()}
              </span>
            )}
          </div>
          <h3 className="mt-5 font-display text-2xl text-primary">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            {item.description || "Contact GRUDE to learn more about this opportunity."}
          </p>
          {item.location && (
            <p className="mt-4 text-xs font-medium text-muted-foreground">{item.location}</p>
          )}
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary"
          >
            Express interest <ArrowUpRight size={14} />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function MediaLibraryGrid() {
  const { data, isPending, error, refetch } = usePublishedMediaItems();
  if (isPending) return <FeedMessage>Loading the multimedia library…</FeedMessage>;
  if (error)
    return (
      <FeedMessage onRetry={() => void refetch()}>
        The multimedia library could not be loaded. Please try again.
      </FeedMessage>
    );
  if (!data?.length)
    return (
      <FeedMessage>
        Photos, videos and audio from GRUDE will appear here after publication.
      </FeedMessage>
    );
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((item) => {
        const kind = item.kind.toLowerCase();
        return (
          <article
            key={item.id}
            className="overflow-hidden rounded-xl border border-border bg-card"
          >
            {kind === "video" ? (
              <video
                controls
                preload="metadata"
                aria-label={item.title}
                className="aspect-[4/3] w-full bg-primary object-cover"
              >
                <source src={item.url} />
                Your browser does not support embedded video.
              </video>
            ) : kind === "audio" || kind === "podcast" ? (
              <div className="grid aspect-[4/3] place-items-center bg-secondary p-6">
                <audio controls preload="metadata" aria-label={item.title} className="w-full">
                  <source src={item.url} />
                  Your browser does not support embedded audio.
                </audio>
              </div>
            ) : (
              <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Open ${item.title}`}>
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition hover:scale-[1.02]"
                />
              </a>
            )}
            <div className="p-5">
              <p className="eyebrow">
                {item.kind}
                {item.theme ? ` · ${item.theme}` : ""}
              </p>
              <h3 className="mt-2 font-display text-xl text-primary">{item.title}</h3>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function PartnersGrid() {
  const { data, isPending, error, refetch } = usePublishedPartners();
  if (isPending) return <FeedMessage>Loading GRUDE partners…</FeedMessage>;
  if (error)
    return (
      <FeedMessage onRetry={() => void refetch()}>
        Partner profiles could not be loaded. Please try again.
      </FeedMessage>
    );
  if (!data?.length)
    return (
      <FeedMessage>
        Approved partner profiles will be listed here as collaborations are confirmed.
      </FeedMessage>
    );
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((partner) => (
        <article
          key={partner.id}
          className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-border bg-card p-7 text-center"
        >
          {partner.logo && (
            <img
              src={partner.logo}
              alt={`${partner.name} logo`}
              loading="lazy"
              className="mb-5 max-h-16 max-w-48 object-contain"
            />
          )}
          <h3 className="font-display text-xl text-primary">{partner.name}</h3>
          {partner.website && (
            <a
              href={partner.website}
              target="_blank"
              rel="noreferrer"
              className="mt-3 text-xs font-semibold text-accent-strong"
            >
              Visit partner <ArrowUpRight size={12} className="inline" />
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
