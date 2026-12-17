import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { meta } from "@/components/site";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/story/$slug")({
  head: () => meta("GRUDE Media story", "Read the latest reporting and stories from GRUDE Media."),
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = useQuery({
    queryKey: ["public", "article", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    staleTime: 15_000,
  });

  if (article.isPending)
    return <div className="site-container py-20 text-sm text-muted-foreground">Loading story…</div>;
  if (article.error)
    return (
      <div className="site-container py-20" role="alert">
        <p className="text-sm text-destructive">
          This story could not be loaded: {article.error.message}
        </p>
        <Link to="/media" className="button-outline mt-5">
          Back to GRUDE Media
        </Link>
      </div>
    );
  if (!article.data)
    return (
      <div className="site-container py-20">
        <p className="eyebrow">Story not found</p>
        <h1 className="mt-3 font-display text-4xl text-primary">This story is not available.</h1>
        <Link to="/media" className="button-outline mt-6">
          Back to GRUDE Media
        </Link>
      </div>
    );

  const story = article.data;
  return (
    <article className="site-container max-w-4xl py-12 md:py-20">
      <Link
        to="/media"
        className="mb-9 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary"
      >
        <ArrowLeft size={15} /> GRUDE Media
      </Link>
      <p className="eyebrow">{story.category}</p>
      <h1 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-primary md:text-6xl">
        {story.title}
      </h1>
      {story.standfirst && (
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{story.standfirst}</p>
      )}
      <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-b border-border pb-6 text-xs text-muted-foreground">
        <span>GRUDE Newsroom</span>
        {story.published_at && (
          <time dateTime={story.published_at}>
            {new Date(story.published_at).toLocaleDateString(undefined, {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        )}
        {story.updated_at !== story.created_at && (
          <span>Updated {new Date(story.updated_at).toLocaleDateString()}</span>
        )}
      </div>
      {story.lead_image && (
        <img
          src={story.lead_image}
          alt=""
          className="mt-8 max-h-[560px] w-full rounded-xl object-cover"
        />
      )}
      <div className="prose-grude mt-9">
        {(story.body || story.standfirst || "")
          .split(/\n{2,}/)
          .filter(Boolean)
          .map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
      </div>
      {!!story.tags?.length && (
        <div className="mt-9 flex flex-wrap gap-2">
          {story.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-secondary px-3 py-1 text-[10px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
