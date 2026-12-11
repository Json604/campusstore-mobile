-- CampusStore Data API security (Assignment 8). Read-only public catalogue.
-- Layer 1 (exposure): the tables live in the public schema, which the Data API exposes.
-- Layer 2 (operation privileges): GRANT/REVOKE decide WHICH operations a role may attempt.
-- Layer 3 (row policies): RLS policies decide WHICH ROWS an allowed operation can touch.

grant usage on schema public to anon, authenticated;

-- Explicit SELECT only (project created with "automatic grants" turned OFF, so nothing else is granted).
grant select on public.category, public.products to anon, authenticated;
revoke insert, update, delete, truncate, references, trigger
  on public.category, public.products from anon, authenticated;       -- harmless if nothing was granted: makes the intent explicit

alter table public.category enable row level security;
alter table public.products enable row level security;

-- Re-runnable policy definitions (drop-if-exists then create, so no duplicate policies accumulate).
drop policy if exists "Public can read categories" on public.category;
create policy "Public can read categories" on public.category for select to anon, authenticated using (true);

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products" on public.products for select to anon, authenticated using (true);

-- Verification queries (run separately; screenshots/results are saved in docs/evidence):
--   select grantee, table_name, privilege_type from information_schema.role_table_grants
--     where table_schema = 'public' and table_name in ('category','products') and grantee in ('anon','authenticated') order by 1,2,3;
--   select schemaname, tablename, policyname, roles, cmd from pg_policies where schemaname = 'public' order by tablename;
--   select relname, relrowsecurity from pg_class where relname in ('category','products');
