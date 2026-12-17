import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";
import { MediaNewsFeed } from "@/components/content-feed";

export const Route = createFileRoute("/media")({
  head: () =>
    meta("GRUDE Media", "Newsroom: articles, reports, interviews, investigations and opinion."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="GRUDE Media"
        title="Journalism that wakes a generation"
        text="Newsroom: articles, reports, interviews, investigations and opinion."
      />
      <Section title="Latest stories">
        <MediaNewsFeed />
      </Section>
      <Section title="Editorial standards">
        <Cards
          items={[
            { title: "Editorial policy", text: "Independence and conflicts of interest." },
            { title: "Corrections policy", text: "Transparent updates to published content." },
            { title: "Complaints", text: "Contact our editors at grudeasbl@gmail.com." },
          ]}
        />
      </Section>
    </>
  );
}
