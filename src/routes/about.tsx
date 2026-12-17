import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () =>
    meta(
      "About GRUDE",
      "A youth-led nonprofit promoting inclusive sustainable development in Burundi and beyond.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="About GRUDE"
        title="Generation Awake and United for Inclusive Development"
        text="A youth-led nonprofit promoting inclusive sustainable development in Burundi and beyond."
      />
      <Section title="Our story">
        <Cards
          items={[
            {
              title: "5 December 2024",
              text: "Founded as a group of volunteers using media to address gender inequality, discrimination, youth unemployment and digital exclusion.",
              meta: "History",
            },
            {
              title: "Our approach",
              text: "We use media, cinema, trainings and conferences to address social challenges and promote inclusive development.",
              meta: "How we work",
            },
            {
              title: "Our vision",
              text: "A more inclusive world where everyone lives with dignity and contributes regardless of circumstances.",
              meta: "Vision",
            },
          ]}
        />
      </Section>
      <Section title="Values">
        <Cards
          items={[
            { title: "Inclusion", text: "No one left behind." },
            { title: "Equality", text: "Equal rights and opportunity." },
            { title: "Dignity", text: "Respect for every person." },
            { title: "Empowerment", text: "Unlocking potential." },
          ]}
        />
      </Section>
      <Section title="Governance">
        <Cards
          items={[
            { title: "General Assembly", text: "Supreme decision-making body." },
            { title: "Executive Committee", text: "Leads daily operations." },
            { title: "Supervisory Committee", text: "Ensures accountability." },
          ]}
        />
      </Section>
      <Section title="FAQ">
        <Cards
          items={[
            {
              title: "What does GRUDE mean?",
              text: "Génération Réveillée et Unie pour le Développement Inclusif — Generation Awake and United for Inclusive Development.",
            },
            {
              title: "What inspired GRUDE?",
              text: "The investigations of young journalist Egide Ininahazwe on social inequalities in Burundi.",
            },
            {
              title: "Is GRUDE officially recognized?",
              text: "Yes, registered with the Interior Ministry of Burundi.",
            },
            {
              title: "How can I volunteer?",
              text: "Send a motivation letter and CV to grudeasbl@gmail.com.",
            },
            {
              title: "National only?",
              text: "No. GRUDE works internationally through partnerships.",
            },
          ]}
        />
      </Section>
    </>
  );
}
