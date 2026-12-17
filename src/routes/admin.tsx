import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { User } from "@supabase/supabase-js";
import {
  ArrowDownToLine,
  ArrowLeft,
  ChevronDown,
  CirclePlus,
  FileText,
  Film,
  Image,
  LayoutDashboard,
  LogOut,
  Mail,
  Newspaper,
  Pencil,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { meta } from "@/components/site";
import {
  CMS_FIELDS,
  CMS_TABLES,
  deleteCmsRecord,
  getCmsCounts,
  loadCmsRows,
  saveCmsRecord,
  type CmsFields,
  type CmsRow,
  type CmsTable,
  type ManagedTable,
} from "@/lib/cms";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    ...meta("Admin dashboard", "GRUDE content management."),
    meta: [...meta("Admin", "GRUDE admin").meta, { name: "robots", content: "noindex" }],
  }),
  component: Admin,
});

type Role = Tables<"user_roles">["role"];
type Field = (typeof CMS_FIELDS)[ManagedTable][number];
const NAV_ICONS = {
  articles: Newspaper,
  films: Film,
  programs: LayoutDashboard,
  opportunities: CirclePlus,
  media_items: Image,
  partners: Users,
  contact_messages: Mail,
  subscribers: FileText,
} satisfies Record<CmsTable, typeof Newspaper>;

function rowName(row: CmsRow) {
  if ("title" in row) return row.title;
  if ("name" in row) return row.name;
  if ("email" in row) return row.email;
  return "Submission";
}

function rowStatus(row: CmsRow) {
  if ("status" in row) return row.status;
  if ("published" in row) return row.published ? "Published" : "Draft";
  return "Received";
}

function fieldValue(row: CmsRow | undefined, field: Field) {
  if (!row) {
    if (field.name === "status") return "draft";
    if (field.name === "published") return "false";
    return "";
  }
  const values = row as unknown as Record<string, unknown>;
  const value = values[field.name];
  if (field.name === "tags" && Array.isArray(value)) return value.join(", ");
  if (field.name === "published") return value ? "true" : "false";
  return value == null ? "" : String(value);
}

function Admin() {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [role, setRole] = useState<Role | null | undefined>(undefined);
  const [activeTable, setActiveTable] = useState<CmsTable>("articles");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<CmsRow | null | undefined>(undefined);
  const [fields, setFields] = useState<CmsFields>({});
  const [saveError, setSaveError] = useState("");
  const [authError, setAuthError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data, error }) => {
      if (error && error.name !== "AuthSessionMissingError") setAuthError(error.message);
      setUser(data.user);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setRole(undefined);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setRole(user === null ? null : undefined);
      return;
    }
    let active = true;
    supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setAuthError(error.message);
          setRole(null);
          return;
        }
        setRole(data?.[0]?.role ?? null);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const countsQuery = useQuery({
    queryKey: ["admin", "counts"],
    queryFn: getCmsCounts,
    enabled: Boolean(user && role),
  });
  const rowsQuery = useQuery({
    queryKey: ["admin", activeTable],
    queryFn: () => loadCmsRows(activeTable),
    enabled: Boolean(user && role),
  });

  const table = CMS_TABLES.find(([name]) => name === activeTable)!;
  const isManaged = activeTable !== "contact_messages" && activeTable !== "subscribers";
  const canManageTable =
    role === "admin" || (activeTable === "articles" && (role === "editor" || role === "author"));
  const canPublishArticles = role === "admin" || role === "editor";
  const rows = useMemo(
    () =>
      (rowsQuery.data ?? []).filter((row) =>
        rowName(row).toLowerCase().includes(query.toLowerCase()),
      ),
    [rowsQuery.data, query],
  );
  const drafts = (rowsQuery.data ?? []).filter(
    (row) => rowStatus(row).toLowerCase() === "draft",
  ).length;

  function openEditor(record?: CmsRow) {
    if (!isManaged) return;
    setEditing(record ?? null);
    setFields(
      Object.fromEntries(
        CMS_FIELDS[activeTable as ManagedTable].map((field) => [
          field.name,
          fieldValue(record, field),
        ]),
      ),
    );
    setSaveError("");
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user || !role || !isManaged) return;
    setSaving(true);
    setSaveError("");
    try {
      await saveCmsRecord(
        activeTable as ManagedTable,
        fields,
        editing ? editing.id : undefined,
        role,
        user.id,
        editing ?? undefined,
      );
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin", activeTable] }),
        queryClient.invalidateQueries({ queryKey: ["admin", "counts"] }),
        queryClient.invalidateQueries({ queryKey: ["public", activeTable] }),
      ]);
      setEditing(undefined);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "The content could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function removeRecord(record: CmsRow) {
    if (!window.confirm(`Permanently delete “${rowName(record)}”?`)) return;
    try {
      await deleteCmsRecord(activeTable as ManagedTable, record.id);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin", activeTable] }),
        queryClient.invalidateQueries({ queryKey: ["admin", "counts"] }),
        queryClient.invalidateQueries({ queryKey: ["public", activeTable] }),
      ]);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "The content could not be deleted.");
    }
  }

  if (user === undefined)
    return (
      <div className="grid min-h-screen place-items-center text-sm text-muted-foreground">
        Loading your workspace…
      </div>
    );
  if (!user) {
    return (
      <div className="admin-login">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowLeft size={16} /> Back to GRUDE
        </Link>
        <div className="rounded-2xl border border-border bg-card p-9 text-center shadow-xl">
          <p className="eyebrow">GRUDE workspace</p>
          <h1 className="mt-4 font-display text-3xl text-primary">Your newsroom, in one place.</h1>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Sign in with an authorized team account to manage the website.
          </p>
          {authError && (
            <p role="alert" className="mt-5 text-sm text-destructive">
              {authError}
            </p>
          )}
          <Link to="/login" className="button-primary mt-7">
            Sign in to continue
          </Link>
        </div>
      </div>
    );
  }
  if (role === undefined)
    return (
      <div className="grid min-h-screen place-items-center text-sm text-muted-foreground">
        Checking workspace permissions…
      </div>
    );
  if (!role) {
    return (
      <div className="admin-login">
        <div className="rounded-2xl border border-border bg-card p-9 text-center shadow-xl">
          <p className="eyebrow">Workspace access</p>
          <h1 className="mt-4 font-display text-3xl text-primary">Access not assigned</h1>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            {authError ||
              `Your account (${user.email}) does not have a GRUDE staff role. Ask an administrator to assign your access.`}
          </p>
          <button onClick={() => void supabase.auth.signOut()} className="button-outline mt-7">
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand" aria-label="GRUDE home">
          <span>
            GRUDE<span className="text-accent">.</span>
          </span>
          <small>CONTENT STUDIO</small>
        </Link>
        <div className="admin-workspace">
          <span className="admin-avatar">{user.email?.slice(0, 1).toUpperCase()}</span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-primary">{user.email}</p>
            <p className="mt-1 text-[10px] capitalize text-muted-foreground">{role} workspace</p>
          </div>
          <ChevronDown size={15} className="ml-auto text-muted-foreground" />
        </div>
        <p className="admin-nav-label">WORKSPACE</p>
        <nav aria-label="Content sections" className="space-y-1">
          {CMS_TABLES.map(([name, label]) => {
            const Icon = NAV_ICONS[name];
            return (
              <button
                key={name}
                onClick={() => {
                  setActiveTable(name);
                  setQuery("");
                  setSaveError("");
                }}
                className={`admin-nav-item ${activeTable === name ? "admin-nav-item-active" : ""}`}
              >
                <Icon size={17} strokeWidth={1.8} />
                <span>{label}</span>
                <span className="admin-nav-count">{countsQuery.data?.[name] ?? "—"}</span>
              </button>
            );
          })}
        </nav>
        <div className="mt-auto border-t border-border pt-5">
          <Link to="/" className="admin-nav-item">
            <ArrowLeft size={17} />
            <span>View website</span>
          </Link>
          <button onClick={() => void supabase.auth.signOut()} className="admin-nav-item">
            <LogOut size={17} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="text-xs text-muted-foreground">
              Content Studio <span className="px-2">/</span>{" "}
              <span className="text-foreground">{table[1]}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Burundi · Content team
            </span>
            <span className="admin-avatar">{user.email?.slice(0, 1).toUpperCase()}</span>
          </div>
        </header>
        <div className="admin-content">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow">Your editorial workspace</p>
              <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-primary">
                {table[1]}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Create, review and publish GRUDE content.
              </p>
            </div>
            {isManaged && canManageTable && (
              <button onClick={() => openEditor()} className="button-primary">
                <CirclePlus size={16} /> Create{" "}
                {activeTable === "articles" ? "story" : table[1].slice(0, -1).toLowerCase()}
              </button>
            )}
          </div>

          <div className="mb-7 grid gap-4 sm:grid-cols-3">
            <div className="admin-stat">
              <span className="admin-stat-icon">
                <FileText size={18} />
              </span>
              <p className="mt-5 text-xs text-muted-foreground">Total {table[1].toLowerCase()}</p>
              <p className="mt-1 font-display text-3xl text-primary">
                {countsQuery.data?.[activeTable] ?? "—"}
              </p>
            </div>
            <div className="admin-stat">
              <span className="admin-stat-icon admin-stat-icon-warm">
                <Newspaper size={18} />
              </span>
              <p className="mt-5 text-xs text-muted-foreground">Drafts in this view</p>
              <p className="mt-1 font-display text-3xl text-primary">{drafts}</p>
            </div>
            <div className="admin-stat">
              <span className="admin-stat-icon admin-stat-icon-blue">
                <ArrowDownToLine size={18} />
              </span>
              <p className="mt-5 text-xs text-muted-foreground">Account access</p>
              <p className="mt-1 font-display text-xl capitalize text-primary">{role}</p>
            </div>
          </div>

          <section className="admin-panel">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-5 md:px-6">
              <div>
                <h2 className="font-display text-xl text-primary">{table[1]} library</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Recently created and updated items
                </p>
              </div>
              <label className="admin-search">
                <Search size={15} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-label={`Search ${table[1].toLowerCase()}`}
                  placeholder="Search content…"
                />
              </label>
            </div>
            {saveError && (
              <p
                role="alert"
                className="mx-5 mt-4 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive md:mx-6"
              >
                {saveError}
              </p>
            )}
            {countsQuery.error && (
              <p
                role="alert"
                className="m-5 rounded-lg bg-destructive/5 p-3 text-sm text-destructive"
              >
                Some content totals could not be loaded: {countsQuery.error.message}
              </p>
            )}
            {rowsQuery.isPending ? (
              <div className="px-6 py-12 text-center text-sm text-muted-foreground">
                Loading {table[1].toLowerCase()}…
              </div>
            ) : rowsQuery.error ? (
              <div className="px-6 py-12 text-center text-sm text-destructive">
                Content could not be loaded: {rowsQuery.error.message}{" "}
                <button className="ml-2 underline" onClick={() => void rowsQuery.refetch()}>
                  Retry
                </button>
              </div>
            ) : rows.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <FileText size={24} className="mx-auto text-muted-foreground/50" />
                <p className="mt-3 text-sm font-medium text-primary">
                  {query ? "No matching content" : `No ${table[1].toLowerCase()} yet`}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {query
                    ? "Try a different search."
                    : isManaged && canManageTable
                      ? "Create your first item to get started."
                      : "Content added by your team will appear here."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Status</th>
                      <th>Created</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const canEditRow =
                        canManageTable &&
                        (role !== "author" ||
                          ("author_id" in row && row.author_id === user.id) ||
                          !("author_id" in row));
                      const canDeleteRow = role === "admin" || role === "editor";
                      return (
                        <tr key={row.id}>
                          <td>
                            <span className="font-medium text-primary">{rowName(row)}</span>
                            {rowStatus(row).toLowerCase() === "published" && (
                              <span className="ml-2 inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            )}
                          </td>
                          <td>
                            <span
                              className={`admin-status ${rowStatus(row).toLowerCase() === "published" ? "admin-status-live" : ""}`}
                            >
                              {rowStatus(row)}
                            </span>
                          </td>
                          <td className="text-muted-foreground">
                            {row.created_at
                              ? new Date(row.created_at).toLocaleDateString(undefined, {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })
                              : "—"}
                          </td>
                          <td>
                            <div className="flex justify-end gap-2">
                              {canEditRow && (
                                <button
                                  aria-label={`Edit ${rowName(row)}`}
                                  onClick={() => openEditor(row)}
                                  className="admin-action"
                                >
                                  <Pencil size={15} />
                                </button>
                              )}
                              {canDeleteRow && canEditRow && (
                                <button
                                  aria-label={`Delete ${rowName(row)}`}
                                  onClick={() => void removeRecord(row)}
                                  className="admin-action admin-action-delete"
                                >
                                  <Trash2 size={15} />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            <div className="border-t border-border px-6 py-3 text-[10px] text-muted-foreground">
              Showing {rows.length} of {countsQuery.data?.[activeTable] ?? rows.length} items ·
              Public pages update automatically after publishing
            </div>
          </section>
          <p className="mt-5 text-[10px] text-muted-foreground">
            Signed in as {user.email} · Role: {role}
          </p>
        </div>
      </main>

      {editing !== undefined && isManaged && (
        <div
          className="admin-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) setEditing(undefined);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="editor-heading"
            className="admin-modal"
          >
            <div className="border-b border-border px-6 py-5">
              <p className="eyebrow">{editing ? "Update content" : "New content"}</p>
              <h2 id="editor-heading" className="mt-1 font-display text-2xl text-primary">
                {editing
                  ? `Edit ${rowName(editing)}`
                  : `Create ${activeTable === "articles" ? "a story" : table[1].slice(0, -1).toLowerCase()}`}
              </h2>
            </div>
            <form
              onSubmit={(event) => void submit(event)}
              className="max-h-[70vh] space-y-4 overflow-y-auto px-6 py-5"
            >
              {CMS_FIELDS[activeTable as ManagedTable].map((field) => {
                const value = fields[field.name] ?? "";
                const setValue = (next: string) =>
                  setFields((current) => ({ ...current, [field.name]: next }));
                if (field.name === "published")
                  return (
                    <label
                      key={field.name}
                      className="flex items-center justify-between rounded-lg border border-border px-4 py-3 text-sm font-medium text-primary"
                    >
                      {field.label}
                      <select
                        value={value}
                        onChange={(event) => setValue(event.target.value)}
                        className="rounded-md border border-border bg-background px-3 py-2 text-xs"
                      >
                        <option value="false">Draft</option>
                        <option value="true">Published</option>
                      </select>
                    </label>
                  );
                if (field.name === "status")
                  return (
                    <label key={field.name} className="block text-xs font-semibold text-primary">
                      {field.label}
                      <select
                        value={value}
                        onChange={(event) => setValue(event.target.value)}
                        disabled={!canPublishArticles}
                        className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm font-normal"
                      >
                        <option value="draft">Draft</option>
                        <option value="review">In review</option>
                        <option value="published">Published</option>
                      </select>
                      {!canPublishArticles && (
                        <span className="mt-1 block font-normal text-muted-foreground">
                          Only an editor or administrator can publish.
                        </span>
                      )}
                    </label>
                  );
                return (
                  <label key={field.name} className="block text-xs font-semibold text-primary">
                    {field.label}
                    {field.multiline ? (
                      <textarea
                        required={field.name === "title"}
                        rows={field.name === "body" ? 7 : 3}
                        value={value}
                        onChange={(event) => setValue(event.target.value)}
                        className="mt-2 w-full resize-y rounded-md border border-border bg-background px-3 py-2.5 text-sm font-normal"
                      />
                    ) : (
                      <input
                        required={["title", "name", "url"].includes(field.name)}
                        type={field.type ?? "text"}
                        value={value}
                        onChange={(event) => setValue(event.target.value)}
                        onBlur={
                          field.name === "title" && activeTable === "articles" && !fields["slug"]
                            ? () =>
                                setFields((current) => ({
                                  ...current,
                                  ["slug"]: value
                                    .toLowerCase()
                                    .replace(/[^a-z0-9]+/g, "-")
                                    .replace(/^-|-$/g, ""),
                                }))
                            : undefined
                        }
                        className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm font-normal"
                      />
                    )}
                  </label>
                );
              })}
              {activeTable === "articles" && (
                <p className="rounded-lg bg-secondary px-4 py-3 text-xs leading-5 text-muted-foreground">
                  Published stories appear on the GRUDE Media page and in the homepage newsroom
                  feed. Drafts remain private.
                </p>
              )}
              {saveError && (
                <p role="alert" className="text-sm text-destructive">
                  {saveError}
                </p>
              )}
              <div className="flex justify-end gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setEditing(undefined)}
                  className="button-outline"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="button-primary">
                  {saving
                    ? "Saving…"
                    : activeTable === "articles" && fields["status"] === "published"
                      ? "Publish story"
                      : "Save changes"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
