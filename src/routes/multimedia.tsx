import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";

export const Route = createFileRoute("/multimedia")({
  head: () => meta("Multimedia", "Photo gallery, video library, podcasts and audio programs."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Multimedia" title="See, watch and listen" text="Photo gallery, video library, podcasts and audio programs." />
      <Section title="Library"><Cards items={[{ title: "Photo gallery", text: "Organized by program, event, date and theme.", meta: "Photos" },{ title: "Video library", text: "Reports, interviews and short films.", meta: "Videos" },{ title: "Podcasts", text: "Conversations on inclusion and youth.", meta: "Audio" },]} /></Section>
    </>
  );
}
