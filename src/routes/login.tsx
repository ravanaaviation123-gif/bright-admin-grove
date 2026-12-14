import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { meta } from "@/components/site";

export const Route = createFileRoute("/login")({
  head: () => meta("Staff login", "Sign in to the GRUDE admin dashboard."),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg("");
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return setMsg(error.message);
      nav({ to: "/admin" });
    } else {
      const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
      setMsg(error ? error.message : "Check your email to confirm your account.");
    }
  }
  return (
    <section className="site-container py-12 md:py-20">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
        <div className="relative flex flex-col justify-between overflow-hidden bg-primary p-8 text-primary-foreground md:p-12">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">The GRUDE workspace</p><h2 className="mt-8 font-display text-4xl font-medium leading-tight tracking-tight">Behind every story,<br />a generation<br /><span className="italic">making a difference.</span></h2><p className="mt-6 text-sm leading-7 opacity-70">Your space to manage GRUDE's stories, programs, and opportunities.</p></div>
          <p className="mt-14 border-t border-primary-foreground/20 pt-6 text-[10px] uppercase tracking-[0.15em] opacity-60">Awake. United. Inclusive.</p>
        </div>
        <div className="p-8 md:p-12">
          <p className="eyebrow">{mode === "in" ? "Welcome back" : "Join the team"}</p>
          <h1 className="mt-3 font-display text-3xl font-medium tracking-tight text-primary">{mode === "in" ? "Staff sign in" : "Create account"}</h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{mode === "in" ? "Sign in to your GRUDE workspace." : "Create your account to get started."}</p>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <div><label htmlFor="login-email" className="mb-2 block text-xs font-semibold text-primary">Email address</label><input id="login-email" className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm" type="email" placeholder="you@example.com" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            <div><label htmlFor="login-password" className="mb-2 block text-xs font-semibold text-primary">Password</label><input id="login-password" className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm" type="password" placeholder="Enter your password" aria-label="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} /></div>
            <button className="button-primary w-full">{mode === "in" ? "Sign in" : "Sign up"}</button>
          </form>
          {msg && <p className="mt-4 rounded-md bg-secondary p-3 text-sm leading-6 text-muted-foreground">{msg}</p>}
          <button className="mt-6 text-xs font-medium text-primary underline underline-offset-4" onClick={() => setMode(mode === "in" ? "up" : "in")}>{mode === "in" ? "Need an account? Sign up" : "Have an account? Sign in"}</button>
          <p className="mt-8 border-t border-border pt-5 text-[10px] leading-5 text-muted-foreground">Workspace access is managed by the GRUDE team.</p>
        </div>
      </div>
    </section>
  );
}
