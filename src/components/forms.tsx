import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export function NewsletterForm() {
  const [email, setEmail] = useState(""); const [ok, setOk] = useState("");
  return ok ? <p className="mt-4 font-semibold">{ok}</p> : (
    <form className="mt-4 flex gap-2 md:mt-0" onSubmit={async (e) => { e.preventDefault(); const { error } = await supabase.from("subscribers").insert({ email }); setOk(error ? "Already subscribed or invalid email." : "Thanks for subscribing!"); }}>
      <input type="email" required aria-label="Email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-md bg-background px-3 py-2 text-foreground" />
      <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground">Subscribe</button>
    </form>
  );
}

export function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" }); const [ok, setOk] = useState("");
  const inp = "w-full rounded-md border bg-background px-3 py-2";
  if (ok) return <p className="font-semibold text-primary">{ok}</p>;
  return (
    <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); const { error } = await supabase.from("contact_messages").insert(f); setOk(error ? "Something went wrong, please email us." : "Thank you! We'll reply soon."); }}>
      {(["name", "email", "subject"] as const).map((k) => <input key={k} className={inp} aria-label={k} placeholder={k[0]!.toUpperCase() + k.slice(1)} type={k === "email" ? "email" : "text"} required={k !== "subject"} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />)}
      <textarea className={inp} rows={5} aria-label="Message" placeholder="Message" required value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
      <button className="rounded-md bg-primary px-5 py-2 font-semibold text-primary-foreground">Send message</button>
    </form>
  );
}
