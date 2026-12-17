import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, meta } from "@/components/site";
import { MediaLibraryGrid } from "@/components/content-feed";

export const Route = createFileRoute("/multimedia")({
  head: () => meta("Multimedia", "Photo gallery, video library, podcasts and audio programs."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Multimedia"
        title="See, watch and listen"
        text="Photo gallery, video library, podcasts and audio programs."
      />
      <Section title="Library">
        <MediaLibraryGrid />
      </Section>
    </>
  );
}
