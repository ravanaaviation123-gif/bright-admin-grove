import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PageHero, Section, meta } from "@/components/site";
import { ContactForm } from "@/components/forms";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact", "Get in touch with GRUDE: email, location and contact form."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk"
        text="Questions, partnerships, press or volunteering — we'd love to hear from you."
      />
      <Section>
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="contact-details">
            <p className="eyebrow !text-accent">Get in touch</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight">
              A real conversation can start here.
            </h2>
            <p className="mt-4 text-sm leading-7 opacity-75">
              Reach the GRUDE team for media enquiries, partnerships, volunteering or general
              questions.
            </p>
            <a href="mailto:grudeasbl@gmail.com" className="contact-details-link mt-9">
              <span>
                <Mail size={18} />
              </span>
              <span>
                <small>Email our team</small>
                <strong>grudeasbl@gmail.com</strong>
              </span>
              <ArrowUpRight size={16} className="ml-auto" />
            </a>
            <div className="contact-details-location">
              <MapPin size={17} />
              <div>
                <small>Based in</small>
                <p>Bujumbura, Burundi</p>
              </div>
            </div>
            <div className="contact-details-rule" />
            <p className="text-xs leading-6 opacity-65">
              Prefer to get involved? Explore current opportunities and ways to collaborate.
            </p>
            <Link
              to="/opportunities"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-primary-foreground"
            >
              Explore opportunities <ArrowUpRight size={14} />
            </Link>
          </aside>
          <div className="contact-panel rounded-2xl border border-border bg-card p-6 sm:p-9">
            <p className="eyebrow">Contact GRUDE</p>
            <h2 className="mb-7 mt-2 font-display text-2xl font-bold text-primary">
              Send us a message
            </h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
