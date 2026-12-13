create type public.app_role as enum ('admin','editor','author');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, role app_role not null, unique(user_id, role));
alter table public.user_roles enable row level security;
create or replace function public.has_role(_user_id uuid, _role app_role) returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
create or replace function public.is_staff(_user_id uuid) returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.user_roles where user_id=_user_id) $$;
revoke execute on function public.has_role(uuid,app_role) from public, anon; grant execute on function public.has_role(uuid,app_role) to authenticated, service_role;
revoke execute on function public.is_staff(uuid) from public, anon; grant execute on function public.is_staff(uuid) to authenticated, service_role;
create policy "own roles" on public.user_roles for select to authenticated using (user_id=(select auth.uid()) or (select public.has_role((select auth.uid()),'admin')));

create table public.articles (id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null, standfirst text, body text, category text not null default 'society', tags text[] default '{}', lead_image text, status text not null default 'draft', author_id uuid references auth.users(id) on delete set null, published_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.films (id uuid primary key default gen_random_uuid(), title text not null, synopsis text, genre text, language text, duration_min int, release_date date, director text, poster text, trailer_url text, published boolean not null default false, created_at timestamptz not null default now());
create table public.programs (id uuid primary key default gen_random_uuid(), name text not null, description text, image text, published boolean not null default true, created_at timestamptz not null default now());
create table public.opportunities (id uuid primary key default gen_random_uuid(), title text not null, kind text not null default 'volunteer', description text, location text, deadline date, published boolean not null default true, created_at timestamptz not null default now());
create table public.media_items (id uuid primary key default gen_random_uuid(), title text not null, kind text not null default 'photo', url text not null, theme text, published boolean not null default true, created_at timestamptz not null default now());
create table public.partners (id uuid primary key default gen_random_uuid(), name text not null, logo text, website text, published boolean not null default true, created_at timestamptz not null default now());
create table public.contact_messages (id uuid primary key default gen_random_uuid(), name text not null, email text not null, subject text, message text not null, created_at timestamptz not null default now());
create table public.subscribers (id uuid primary key default gen_random_uuid(), email text unique not null, created_at timestamptz not null default now());
create index on public.articles(author_id);

do $$ declare t text; begin
foreach t in array array['articles','films','programs','opportunities','media_items','partners','contact_messages','subscribers'] loop
 execute format('alter table public.%I enable row level security', t);
end loop;
foreach t in array array['films','programs','opportunities','media_items','partners'] loop
 execute format('create policy "public read" on public.%I for select to anon using (published)', t);
 execute format('create policy "auth read" on public.%I for select to authenticated using (published or (select public.is_staff((select auth.uid()))))', t);
 execute format('create policy "staff insert" on public.%I for insert to authenticated with check ((select public.is_staff((select auth.uid()))))', t);
 execute format('create policy "staff update" on public.%I for update to authenticated using ((select public.is_staff((select auth.uid()))))', t);
 execute format('create policy "admin delete" on public.%I for delete to authenticated using ((select public.has_role((select auth.uid()),''admin'')))', t);
end loop;
foreach t in array array['contact_messages','subscribers'] loop
 execute format('create policy "anyone submit" on public.%I for insert to anon, authenticated with check (true)', t);
 execute format('create policy "staff read" on public.%I for select to authenticated using ((select public.is_staff((select auth.uid()))))', t);
end loop;
end $$;
create policy "public read" on public.articles for select to anon using (status='published');
create policy "auth read" on public.articles for select to authenticated using (status='published' or (select public.is_staff((select auth.uid()))));
create policy "staff insert" on public.articles for insert to authenticated with check ((select public.is_staff((select auth.uid()))));
create policy "staff update" on public.articles for update to authenticated using ((select public.is_staff((select auth.uid()))));
create policy "admin delete" on public.articles for delete to authenticated using ((select public.has_role((select auth.uid()),'admin')));