import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";

export const Route = createFileRoute("/opportunities")({
  head: () => meta("Opportunities", "Volunteering, internships, training, calls for applications and events."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Opportunities" title="Join the movement" text="Volunteering, internships, training, calls for applications and events." />
      <Section title="Open calls"><Cards items={[{ title: "Volunteer journalist", text: "Send motivation letter and CV. Bujumbura.", meta: "Volunteer · Deadline 31 Jan 2027" },{ title: "Media internship", text: "Three-month newsroom internship.", meta: "Internship · Deadline 15 Feb 2027" },{ title: "Digital skills training", text: "Free training for youth.", meta: "Training · Rolling" },{ title: "Inclusion conference", text: "Annual youth conference.", meta: "Event · Mar 2027" },]} /></Section>
    </>
  );
}
