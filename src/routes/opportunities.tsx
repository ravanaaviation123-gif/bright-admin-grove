import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, meta } from "@/components/site";
import { OpportunitiesGrid } from "@/components/content-feed";

export const Route = createFileRoute("/opportunities")({
  head: () =>
    meta(
      "Opportunities",
      "Volunteering, internships, training, calls for applications and events.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Opportunities"
        title="Join the movement"
        text="Volunteering, internships, training, calls for applications and events."
      />
      <Section title="Open calls">
        <OpportunitiesGrid />
      </Section>
    </>
  );
}
