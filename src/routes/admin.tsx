import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { meta } from "@/components/site";

export const Route = createFileRoute("/admin")({
  head: () => ({ ...meta("Admin dashboard", "GRUDE content management."), meta: [...meta("Admin", "GRUDE admin").meta, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

const TABLES = [
  ["articles", "Articles", "title"], ["films", "Films", "title"], ["programs", "Programs", "name"],
  ["opportunities", "Opportunities", "title"], ["media_items", "Multimedia", "title"], ["partners", "Partners", "name"],
  ["contact_messages", "Messages", "name"], ["subscribers", "Subscribers", "email"],
] as const;
type T = (typeof TABLES)[number][0];

function Admin() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [tab, setTab] = useState<T>("articles");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [isStaff, setIsStaff] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!user) return;
    supabase.from("user_roles").select("role").eq("user_id", user.id).then(({ data }) => setIsStaff(!!data?.length));
    TABLES.forEach(([t]) => supabase.from(t).select("*", { count: "exact", head: true }).then(({ count }) => setCounts((c) => ({ ...c, [t]: count ?? 0 }))));
  }, [user]);
  useEffect(() => {
    if (!user) return;
    supabase.from(tab).select("*").order("created_at", { ascending: false }).limit(50).then(({ data }) => setRows((data ?? []) as Record<string, unknown>[]));
  }, [tab, user]);

  if (user === undefined) return <p className="site-container py-20 text-muted-foreground">Loading…</p>;
  if (!user) return <div className="site-container py-20"><div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-10 text-center"><p className="eyebrow">GRUDE workspace</p><h1 className="mt-4 font-display text-3xl text-primary">Your team space awaits.</h1><p className="mt-4 text-sm leading-7 text-muted-foreground">Please sign in to access the dashboard.</p><Link to="/login" className="button-primary mt-6">Go to login</Link></div></div>;
  const field = TABLES.find((t) => t[0] === tab)?.[2] ?? "id";

  return (
    <div className="site-container grid gap-8 py-12 md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="h-fit space-y-1 rounded-xl border border-border bg-card p-4">
        <p className="mb-5 border-b border-border pb-4 font-display text-2xl font-medium text-primary">Dashboard</p>
        {TABLES.map(([t, l]) => (
          <button key={t} onClick={() => setTab(t)} className={`flex w-full justify-between rounded-md px-3 py-3 text-left text-xs font-medium ${tab === t ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>
            <span>{l}</span><span>{counts[t] ?? 0}</span>
          </button>
        ))}
        <button onClick={() => supabase.auth.signOut()} className="mt-6 w-full rounded-md border border-border px-3 py-3 text-xs font-medium text-muted-foreground">Sign out</button>
      </aside>
      <div className="min-w-0">
        <p className="eyebrow">Content overview</p><h2 className="mt-3 font-display text-4xl font-medium text-primary">Your impact, in one place.</h2><p className="mb-8 mt-3 text-sm text-muted-foreground">Manage the stories and opportunities that move GRUDE forward.</p>
        {!isStaff && <p className="mb-6 rounded-lg border border-accent/30 bg-accent/10 p-4 text-xs leading-6 text-foreground">Your account ({user.email}) has no staff role yet, so content is read-only. An admin must assign you a role.</p>}
        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          {TABLES.slice(0, 4).map(([t, l]) => <div key={t} className="rounded-xl border border-border bg-card p-5"><p className="text-xs text-muted-foreground">{l}</p><p className="mt-3 font-display text-4xl font-medium text-primary">{counts[t] ?? 0}</p></div>)}
        </div>
        <div className="flex items-center justify-between gap-4 rounded-t-xl border border-border bg-card p-5"><h1 className="font-display text-2xl font-medium capitalize text-primary">{tab.replace("_", " ")}</h1><button className="button-primary" disabled={!isStaff}>+ New</button></div>
        <div className="overflow-x-auto rounded-b-xl border-x border-b border-border bg-card"><table className="w-full text-xs">
          <thead><tr className="border-b border-border bg-secondary text-left text-[10px] uppercase tracking-wider text-muted-foreground"><th className="px-5 py-4">Name</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Created</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={3} className="py-8 text-center text-muted-foreground">No records yet.</td></tr>}
            {rows.map((r) => <tr key={String(r["id"])} className="border-b border-border"><td className="px-5 py-4">{String(r[field] ?? "")}</td><td className="px-5 py-4">{String(r["status"] ?? (r["published"] === false ? "draft" : "published"))}</td><td className="px-5 py-4 text-muted-foreground">{String(r["created_at"] ?? "").slice(0, 10)}</td></tr>)}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}
