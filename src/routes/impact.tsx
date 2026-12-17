import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, Cards, meta } from "@/components/site";

export const Route = createFileRoute("/impact")({
  head: () =>
    meta(
      "Impact & Resources",
      "Impact figures, success stories, research, publications and annual reports.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Impact & Resources"
        title="Evidence of change"
        text="Impact figures, success stories, research, publications and annual reports."
      />
      <Section>
        <div className="impact-methodology">
          <div>
            <p className="eyebrow">Responsible reporting</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">
              Evidence before estimates.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              GRUDE will publish impact results with a clear reporting period, methodology and
              evidence source. Targets and estimates will be labelled separately from verified
              results.
            </p>
          </div>
          <div className="impact-methodology-list">
            {["Reporting period", "How results were measured", "Evidence and source notes"].map(
              (item, index) => (
                <div key={item}>
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                </div>
              ),
            )}
          </div>
        </div>
      </Section>
      <Section title="Publications & learning resources">
        <Cards
          items={[
            {
              title: "Reports",
              text: "Annual reports, activity summaries and approved financial summaries.",
              meta: "Institutional",
            },
            {
              title: "Research & policy",
              text: "Needs assessments, case studies, research papers and policy briefs.",
              meta: "Evidence",
            },
            {
              title: "Learning materials",
              text: "Training manuals, facilitator guides, toolkits and accessible learning resources.",
              meta: "Open learning",
            },
          ]}
        />
      </Section>
    </>
  );
}
