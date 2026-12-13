import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";

export const Route = createFileRoute("/impact")({
  head: () => meta("Impact & Resources", "Impact figures, success stories, research, publications and annual reports."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Impact & Resources" title="Evidence of change" text="Impact figures, success stories, research, publications and annual reports." />
      <Section title="Highlights (illustrative, to be verified)"><Cards items={[{ title: "500+ youth trained", text: "Training Clubs participants since 2024.", meta: "Target" },{ title: "120 stories published", text: "GRUDE Media articles and reports.", meta: "Estimate" },{ title: "3 films produced", text: "Vision Cinema productions.", meta: "Verified" },]} /></Section>
      <Section title="Resources"><Cards items={[{ title: "Annual report 2026", text: "Our year in review.", meta: "Report" },{ title: "Case studies", text: "Lessons learned from programs.", meta: "Research" },{ title: "Community voices", text: "Stories shared with informed consent.", meta: "Stories" },]} /></Section>
    </>
  );
}
