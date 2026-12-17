import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Feedback = { kind: "success" | "error"; message: string };

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setSending(true);
    try {
      const { error } = await supabase.from("subscribers").insert({ email });
      if (error) {
        setFeedback({
          kind: "error",
          message:
            "We couldn't save your subscription. Please try again or email grudeasbl@gmail.com.",
        });
        return;
      }
      setEmail("");
      setFeedback({
        kind: "success",
        message: "You're on the list. Thank you for staying connected.",
      });
    } catch {
      setFeedback({
        kind: "error",
        message:
          "We couldn't reach the subscription service. Please try again or email grudeasbl@gmail.com.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="newsletter-form-wrap">
      <form className="newsletter-form" onSubmit={(event) => void submit(event)}>
        <label htmlFor="newsletter-email">Your email address</label>
        <div className="newsletter-input-row">
          <input
            id="newsletter-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button type="submit" className="button-primary" disabled={sending}>
            {sending ? "Joining…" : "Subscribe"} <ArrowUpRight size={15} />
          </button>
        </div>
      </form>
      {feedback && (
        <p
          role={feedback.kind === "error" ? "alert" : "status"}
          className={`form-feedback ${feedback.kind === "error" ? "form-feedback-error" : ""}`}
        >
          {feedback.kind === "success" && <CheckCircle2 size={15} />}
          {feedback.message}
        </p>
      )}
      <p className="newsletter-note">Occasional stories and opportunities from the GRUDE team.</p>
    </div>
  );
}

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setSending(true);
    try {
      const { error } = await supabase.from("contact_messages").insert(form);
      if (error) {
        setFeedback({
          kind: "error",
          message: "Your message couldn't be sent. Please try again or email grudeasbl@gmail.com.",
        });
        return;
      }
      setForm({ name: "", email: "", subject: "", message: "" });
      setFeedback({ kind: "success", message: "Thank you. Your message has been received." });
    } catch {
      setFeedback({
        kind: "error",
        message:
          "We couldn't reach the contact service. Please try again or email grudeasbl@gmail.com.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={(event) => void submit(event)}>
      <div className="contact-form-row">
        <label>
          Full name
          <input
            autoComplete="name"
            required
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          />
        </label>
        <label>
          Email address
          <input
            autoComplete="email"
            type="email"
            required
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          />
        </label>
      </div>
      <label>
        What would you like to discuss? <span className="text-muted-foreground">(optional)</span>
        <input
          value={form.subject}
          onChange={(event) => setForm((current) => ({ ...current, subject: event.target.value }))}
        />
      </label>
      <label>
        Message
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
        />
      </label>
      <p className="form-privacy-note">
        Please don't include sensitive personal information. We'll use your details only to respond.
      </p>
      {feedback && (
        <p
          role={feedback.kind === "error" ? "alert" : "status"}
          className={`form-feedback ${feedback.kind === "error" ? "form-feedback-error" : ""}`}
        >
          {feedback.kind === "success" && <CheckCircle2 size={15} />}
          {feedback.message}
        </p>
      )}
      <button type="submit" className="button-primary" disabled={sending}>
        {sending ? "Sending…" : "Send message"} <ArrowUpRight size={15} />
      </button>
    </form>
  );
}
