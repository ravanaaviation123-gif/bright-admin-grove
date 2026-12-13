import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";

export const Route = createFileRoute("/media")({
  head: () => meta("GRUDE Media", "Newsroom: articles, reports, interviews, investigations and opinion."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="GRUDE Media" title="Journalism that wakes a generation" text="Newsroom: articles, reports, interviews, investigations and opinion." />
      <Section title="Latest stories"><Cards items={[{ title: "Youth unemployment: voices from Bujumbura", text: "A field report on young graduates seeking work.", meta: "Youth · Dec 2026" },{ title: "Disability and the workplace", text: "An investigation into professional integration.", meta: "Human rights · Nov 2026" },{ title: "Closing the digital gap", text: "Explainer on digital exclusion in rural areas.", meta: "Technology · Nov 2026" },{ title: "Girls back to school", text: "Feature on education and gender.", meta: "Gender · Oct 2026" },{ title: "Elders and youth in dialogue", text: "Interview series on intergenerational ties.", meta: "Culture · Oct 2026" },{ title: "Opinion: climate and youth", text: "Why young people must lead.", meta: "Climate · Sep 2026" },]} /></Section>
      <Section title="Editorial standards"><Cards items={[{ title: "Editorial policy", text: "Independence and conflicts of interest." },{ title: "Corrections policy", text: "Transparent updates to published content." },{ title: "Complaints", text: "Contact our editors at grudeasbl@gmail.com." },]} /></Section>
    </>
  );
}
