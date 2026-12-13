import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";

export const Route = createFileRoute("/our-work")({
  head: () => meta("Our Work", "Areas of intervention, programs, projects and results."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Our Work" title="Ten areas, one inclusive future" text="Areas of intervention, programs, projects and results." />
      <Section title="Areas of intervention"><Cards items={[{ title: "Gender equality", text: "Women empowerment and equal rights." },{ title: "Human rights & civic engagement", text: "Youth leadership and active citizenship." },{ title: "Social justice", text: "Fighting discrimination." },{ title: "Digital inclusion", text: "Media literacy and responsible technology." },{ title: "Youth empowerment", text: "Innovation and employability." },{ title: "Intergenerational dialogue", text: "Cultural preservation." },{ title: "Humanitarian aid", text: "Support in times of need." },{ title: "Journalism & cinema", text: "Communication for change." },{ title: "Peace-building", text: "Social cohesion." },{ title: "Inclusive education", text: "Quality youth learning." },]} /></Section>
      <Section title="Programs"><Cards items={[{ title: "Training Clubs", text: "Skills and leadership clubs for youth.", meta: "Program" },{ title: "GRUDE Media", text: "Multimedia journalism for social change.", meta: "Program" },{ title: "GRUDE Vision Cinema", text: "Films that inspire action.", meta: "Program" },{ title: "Conferences", text: "Dialogue on key social issues.", meta: "Program" },{ title: "Internship", text: "Hands-on professional experience.", meta: "Program" },]} /></Section>
    </>
  );
}
