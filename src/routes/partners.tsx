import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";

export const Route = createFileRoute("/partners")({
  head: () => meta("Partners", "Current collaborations, partner profiles and partnership proposals."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Partners" title="Stronger together" text="Current collaborations, partner profiles and partnership proposals." />
      <Section title="Partner with us"><Cards items={[{ title: "Program partners", text: "Co-design and fund initiatives." },{ title: "Media partners", text: "Amplify inclusive stories." },{ title: "Academic partners", text: "Research and internships." },]} /></Section>
    </>
  );
}
