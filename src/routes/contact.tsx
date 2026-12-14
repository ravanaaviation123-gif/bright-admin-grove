import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, meta } from "@/components/site";
import { ContactForm } from "@/components/forms";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact", "Get in touch with GRUDE: email, location and contact form."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk" text="Questions, partnerships, press or volunteering — we'd love to hear from you." />
      <Section>
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-2 rounded-xl bg-secondary p-8"><p className="font-semibold">Email</p><p className="text-muted-foreground">grudeasbl@gmail.com</p><p className="pt-4 font-semibold">Location</p><p className="text-muted-foreground">Bujumbura, Burundi</p></div>
          <div className="contact-panel rounded-xl border border-border bg-card p-8"><h2 className="mb-6 font-display text-2xl text-primary">Start a conversation</h2><ContactForm /></div>
        </div>
      </Section>
    </>
  );
}
