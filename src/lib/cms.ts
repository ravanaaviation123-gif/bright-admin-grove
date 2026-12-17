import type { Tables, TablesInsert } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";

export const CMS_TABLES = [
  ["articles", "Articles", "title"],
  ["films", "Films", "title"],
  ["programs", "Programs", "name"],
  ["opportunities", "Opportunities", "title"],
  ["media_items", "Multimedia", "title"],
  ["partners", "Partners", "name"],
  ["contact_messages", "Messages", "name"],
  ["subscribers", "Subscribers", "email"],
] as const;

export type CmsTable = (typeof CMS_TABLES)[number][0];
export type ManagedTable = Exclude<CmsTable, "contact_messages" | "subscribers">;
export type CmsRow =
  | Tables<"articles">
  | Tables<"films">
  | Tables<"programs">
  | Tables<"opportunities">
  | Tables<"media_items">
  | Tables<"partners">
  | Tables<"contact_messages">
  | Tables<"subscribers">;
export type CmsFields = Record<string, string>;

export const CMS_FIELDS: Record<
  ManagedTable,
  { name: string; label: string; type?: string; multiline?: boolean }[]
> = {
  articles: [
    { name: "title", label: "Headline" },
    { name: "slug", label: "URL slug" },
    { name: "category", label: "Category" },
    { name: "standfirst", label: "Summary", multiline: true },
    { name: "body", label: "Article body", multiline: true },
    { name: "lead_image", label: "Lead image URL", type: "url" },
    { name: "tags", label: "Tags (comma separated)" },
    { name: "status", label: "Publishing status" },
  ],
  films: [
    { name: "title", label: "Title" },
    { name: "synopsis", label: "Synopsis", multiline: true },
    { name: "genre", label: "Genre" },
    { name: "language", label: "Language" },
    { name: "director", label: "Director" },
    { name: "duration_min", label: "Duration (minutes)", type: "number" },
    { name: "release_date", label: "Release date", type: "date" },
    { name: "poster", label: "Poster image URL", type: "url" },
    { name: "trailer_url", label: "Trailer URL", type: "url" },
    { name: "published", label: "Published" },
  ],
  programs: [
    { name: "name", label: "Program name" },
    { name: "description", label: "Description", multiline: true },
    { name: "image", label: "Image URL", type: "url" },
    { name: "published", label: "Published" },
  ],
  opportunities: [
    { name: "title", label: "Title" },
    { name: "description", label: "Description", multiline: true },
    { name: "kind", label: "Type" },
    { name: "location", label: "Location" },
    { name: "deadline", label: "Deadline", type: "date" },
    { name: "published", label: "Published" },
  ],
  media_items: [
    { name: "title", label: "Title" },
    { name: "kind", label: "Media type" },
    { name: "theme", label: "Theme" },
    { name: "url", label: "Media URL", type: "url" },
    { name: "published", label: "Published" },
  ],
  partners: [
    { name: "name", label: "Organization name" },
    { name: "website", label: "Website URL", type: "url" },
    { name: "logo", label: "Approved logo URL", type: "url" },
    { name: "published", label: "Published" },
  ],
};

const text = (fields: CmsFields, name: string) => fields[name]?.trim() ?? "";
const nullable = (value: string) => value || null;
const booleanValue = (fields: CmsFields, name: string) => fields[name] === "true";

export async function loadCmsRows(table: CmsTable): Promise<CmsRow[]> {
  let result;
  switch (table) {
    case "articles":
      result = await supabase
        .from("articles")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      break;
    case "films":
      result = await supabase
        .from("films")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      break;
    case "programs":
      result = await supabase
        .from("programs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      break;
    case "opportunities":
      result = await supabase
        .from("opportunities")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      break;
    case "media_items":
      result = await supabase
        .from("media_items")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      break;
    case "partners":
      result = await supabase
        .from("partners")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      break;
    case "contact_messages":
      result = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      break;
    case "subscribers":
      result = await supabase
        .from("subscribers")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);
      break;
  }
  if (result.error) throw result.error;
  return result.data;
}

export async function getCmsCounts(): Promise<Record<CmsTable, number>> {
  const counts = {} as Record<CmsTable, number>;
  for (const [table] of CMS_TABLES) {
    let result;
    switch (table) {
      case "articles":
        result = await supabase.from(table).select("*", { count: "exact", head: true });
        break;
      case "films":
        result = await supabase.from(table).select("*", { count: "exact", head: true });
        break;
      case "programs":
        result = await supabase.from(table).select("*", { count: "exact", head: true });
        break;
      case "opportunities":
        result = await supabase.from(table).select("*", { count: "exact", head: true });
        break;
      case "media_items":
        result = await supabase.from(table).select("*", { count: "exact", head: true });
        break;
      case "partners":
        result = await supabase.from(table).select("*", { count: "exact", head: true });
        break;
      case "contact_messages":
        result = await supabase.from(table).select("*", { count: "exact", head: true });
        break;
      case "subscribers":
        result = await supabase.from(table).select("*", { count: "exact", head: true });
        break;
    }
    if (result.error) throw result.error;
    counts[table] = result.count ?? 0;
  }
  return counts;
}

export async function saveCmsRecord(
  table: ManagedTable,
  fields: CmsFields,
  id: string | undefined,
  role: Tables<"user_roles">["role"],
  userId: string,
  original?: CmsRow,
) {
  const articleStatus = role === "author" ? "draft" : text(fields, "status") || "draft";
  switch (table) {
    case "articles": {
      const previousPublishedAt =
        original && "published_at" in original ? original.published_at : null;
      const payload: TablesInsert<"articles"> = {
        title: text(fields, "title"),
        slug:
          text(fields, "slug") ||
          text(fields, "title")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
        category: text(fields, "category") || "News",
        standfirst: nullable(text(fields, "standfirst")),
        body: nullable(text(fields, "body")),
        lead_image: nullable(text(fields, "lead_image")),
        tags: text(fields, "tags")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        status: articleStatus,
        author_id: id && original && "author_id" in original ? original.author_id : userId,
        published_at:
          articleStatus === "published" ? (previousPublishedAt ?? new Date().toISOString()) : null,
      };
      const result = id
        ? await supabase.from("articles").update(payload).eq("id", id)
        : await supabase.from("articles").insert(payload);
      if (result.error) throw result.error;
      return;
    }
    case "films": {
      if (role !== "admin") throw new Error("Only administrators can manage films.");
      const payload: TablesInsert<"films"> = {
        title: text(fields, "title"),
        synopsis: nullable(text(fields, "synopsis")),
        genre: nullable(text(fields, "genre")),
        language: nullable(text(fields, "language")),
        director: nullable(text(fields, "director")),
        duration_min: text(fields, "duration_min") ? Number(text(fields, "duration_min")) : null,
        release_date: nullable(text(fields, "release_date")),
        poster: nullable(text(fields, "poster")),
        trailer_url: nullable(text(fields, "trailer_url")),
        published: booleanValue(fields, "published"),
      };
      const result = id
        ? await supabase.from("films").update(payload).eq("id", id)
        : await supabase.from("films").insert(payload);
      if (result.error) throw result.error;
      return;
    }
    case "programs": {
      if (role !== "admin") throw new Error("Only administrators can manage programs.");
      const payload: TablesInsert<"programs"> = {
        name: text(fields, "name"),
        description: nullable(text(fields, "description")),
        image: nullable(text(fields, "image")),
        published: booleanValue(fields, "published"),
      };
      const result = id
        ? await supabase.from("programs").update(payload).eq("id", id)
        : await supabase.from("programs").insert(payload);
      if (result.error) throw result.error;
      return;
    }
    case "opportunities": {
      if (role !== "admin") throw new Error("Only administrators can manage opportunities.");
      const payload: TablesInsert<"opportunities"> = {
        title: text(fields, "title"),
        description: nullable(text(fields, "description")),
        kind: text(fields, "kind") || "Opportunity",
        location: nullable(text(fields, "location")),
        deadline: nullable(text(fields, "deadline")),
        published: booleanValue(fields, "published"),
      };
      const result = id
        ? await supabase.from("opportunities").update(payload).eq("id", id)
        : await supabase.from("opportunities").insert(payload);
      if (result.error) throw result.error;
      return;
    }
    case "media_items": {
      if (role !== "admin") throw new Error("Only administrators can manage multimedia.");
      const payload: TablesInsert<"media_items"> = {
        title: text(fields, "title"),
        kind: text(fields, "kind") || "photo",
        theme: nullable(text(fields, "theme")),
        url: text(fields, "url"),
        published: booleanValue(fields, "published"),
      };
      const result = id
        ? await supabase.from("media_items").update(payload).eq("id", id)
        : await supabase.from("media_items").insert(payload);
      if (result.error) throw result.error;
      return;
    }
    case "partners": {
      if (role !== "admin") throw new Error("Only administrators can manage partners.");
      const payload: TablesInsert<"partners"> = {
        name: text(fields, "name"),
        website: nullable(text(fields, "website")),
        logo: nullable(text(fields, "logo")),
        published: booleanValue(fields, "published"),
      };
      const result = id
        ? await supabase.from("partners").update(payload).eq("id", id)
        : await supabase.from("partners").insert(payload);
      if (result.error) throw result.error;
      return;
    }
  }
}

export async function deleteCmsRecord(table: ManagedTable, id: string) {
  let result;
  switch (table) {
    case "articles":
      result = await supabase.from(table).delete().eq("id", id);
      break;
    case "films":
      result = await supabase.from(table).delete().eq("id", id);
      break;
    case "programs":
      result = await supabase.from(table).delete().eq("id", id);
      break;
    case "opportunities":
      result = await supabase.from(table).delete().eq("id", id);
      break;
    case "media_items":
      result = await supabase.from(table).delete().eq("id", id);
      break;
    case "partners":
      result = await supabase.from(table).delete().eq("id", id);
      break;
  }
  if (result.error) throw result.error;
}
