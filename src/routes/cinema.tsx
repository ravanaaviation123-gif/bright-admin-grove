import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";
import { FilmsGrid } from "@/components/content-feed";

export const Route = createFileRoute("/cinema")({
  head: () =>
    meta("GRUDE Vision Cinema", "Films, documentaries, trailers and screenings for social change."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="GRUDE Vision Cinema"
        title="Stories on screen that change lives"
        text="Films, documentaries, trailers and screenings for social change."
      />
      <Section title="Film catalogue">
        <FilmsGrid />
      </Section>
      <Section title="Get involved">
        <Cards
          items={[
            { title: "Screenings", text: "Upcoming community screenings and festivals." },
            { title: "Film proposals", text: "Submit your story idea." },
            { title: "Casting & internships", text: "Join our productions." },
          ]}
        />
      </Section>
    </>
  );
}
