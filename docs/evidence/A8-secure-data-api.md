# A8 — Secure and test the CampusStore Data API

Key used for every call: the project's **publishable** key (safe to ship in a mobile app). It is sent as the `apikey` and `Authorization: Bearer` headers. **No secret / service-role key was used or stored.** (A "guest" `anon` request is what the app will make.)

| Layer | What it controls | Done in |
| --- | --- | --- |
| Exposure | the `public` schema is exposed by the Data API | project setting (Enable Data API) |
| Grants | which *operations* a role may attempt | `database/permissions.sql` (`GRANT SELECT` only to `anon`, `authenticated`; INSERT/UPDATE/DELETE/TRUNCATE revoked) |
| RLS policies | which *rows* an allowed operation may touch | `drop policy if exists` + `create policy ... for select ... using (true)` on both tables |

Project was created with automatic grants turned off, so before `permissions.sql` ran, the same guest requests were denied:
- **Before grants** (`a8-before-grants-read.txt`): `GET /rest/v1/category`, `GET /rest/v1/products...` → **HTTP 401 "permission denied for table …"** — even though the SQL Editor (which runs as the database owner) could read the tables. *A SQL Editor query does not prove public API access.*
- **After grants + policies** (`a8-after-grants-read.txt`): all category reads, products filtered by `category_id=eq.3`, and `price=lt.100` → **HTTP 200** with the expected rows.
- **Write attempts with the guest key** (`a8-write-attempts-denied.txt`): POST (insert), PATCH (update), DELETE all → **HTTP 401 permission denied** — no INSERT/UPDATE/DELETE privilege exists for `anon`.
- Re-running `permissions.sql` is safe (policies are dropped and recreated by name, so there are no duplicates).

`scripts/api-check.sh read|write` reproduces these calls (`EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` come from your own environment). Postman was not used; the same requests are plain `curl` calls and can be imported into Postman as `GET {{url}}/rest/v1/products?select=*&category_id=eq.3` with the two headers above.
