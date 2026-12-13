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

  if (user === undefined) return <p className="p-10">Loading…</p>;
  if (!user) return <div className="p-10"><p>Please sign in to access the dashboard.</p><Link to="/login" className="text-primary underline">Go to login</Link></div>;
  const field = TABLES.find((t) => t[0] === tab)?.[2] ?? "id";

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-[220px_1fr]">
      <aside className="space-y-1">
        <p className="mb-3 font-display text-xl font-bold text-primary">Dashboard</p>
        {TABLES.map(([t, l]) => (
          <button key={t} onClick={() => setTab(t)} className={`flex w-full justify-between rounded-md px-3 py-2 text-left text-sm ${tab === t ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>
            <span>{l}</span><span>{counts[t] ?? 0}</span>
          </button>
        ))}
        <button onClick={() => supabase.auth.signOut()} className="mt-4 w-full rounded-md border px-3 py-2 text-sm">Sign out</button>
      </aside>
      <main>
        {!isStaff && <p className="mb-4 rounded-md bg-accent/20 p-3 text-sm">Your account ({user.email}) has no staff role yet, so content is read-only. An admin must assign you a role.</p>}
        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          {TABLES.slice(0, 4).map(([t, l]) => <div key={t} className="rounded-xl border bg-card p-4"><p className="text-xs text-muted-foreground">{l}</p><p className="font-display text-3xl font-bold text-primary">{counts[t] ?? 0}</p></div>)}
        </div>
        <div className="flex items-center justify-between"><h1 className="text-2xl font-semibold capitalize">{tab.replace("_", " ")}</h1><button className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground" disabled={!isStaff}>+ New</button></div>
        <table className="mt-4 w-full text-sm">
          <thead><tr className="border-b text-left text-muted-foreground"><th className="py-2">Name</th><th>Status</th><th>Created</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={3} className="py-8 text-center text-muted-foreground">No records yet.</td></tr>}
            {rows.map((r) => <tr key={String(r["id"])} className="border-b"><td className="py-2">{String(r[field] ?? "")}</td><td>{String(r["status"] ?? (r["published"] === false ? "draft" : "published"))}</td><td>{String(r["created_at"] ?? "").slice(0, 10)}</td></tr>)}
          </tbody>
        </table>
      </main>
    </div>
  );
}
