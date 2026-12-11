# CampusStore (campusstore-mobile)

A campus-essentials **browsing** app built with Expo + React Native, TypeScript and Expo Router, for the SST React Native course. One repository, built milestone by milestone and tagged `assignment-1` … `assignment-10`. CampusStore is a **read-only live catalogue**: no checkout, payments, cart, login or writes (the ADD button is only a placeholder alert).

## Architecture
```text
Expo Router (root Stack -> (tabs) Home | Explore, category/[id])
        |
 React screens + reusable components (CategoryCard, ProductCard)
        |
 utils/supabase.ts  -- ONE client built from EXPO_PUBLIC_SUPABASE_URL + EXPO_PUBLIC_SUPABASE_KEY (publishable key)
        |  HTTPS (Supabase Data API / PostgREST)
 Supabase Postgres:  category 1 ---- N products   (+ grants: SELECT only, + RLS read policies)
```
```text
database/ schema.sql seed.sql queries.sql permissions.sql
utils/    supabase.ts
scripts/  api-check.sh  mock-supabase.mjs
src/
  app/ _layout.tsx  (tabs)/_layout.tsx  (tabs)/index.tsx  (tabs)/explore.tsx  category/[id].tsx
  components/ CategoryCard.tsx ProductCard.tsx
  types/ category.ts product.ts
.env.example  README.md  docs/
```
There is **no local catalogue data** any more (`src/data` was removed in A10); every category and product comes from Supabase.

## Schema relationship
`products.category_id` -> `category.id` (foreign key, `on delete restrict`). One category has many products. `price numeric(10,2) >= 0` becomes a JS `number`; `quantity` is text ("Pack of 5"). Database ids are numbers and are normalised to strings (`String(row.id)`) for routes and React keys; `category_id` is renamed consistently in the app types.

## Setup
```bash
npm install
cp .env.example .env      # fill in YOUR OWN Supabase project values (publishable key only)
# In your Supabase SQL Editor, run once and in order: database/schema.sql, database/seed.sql, database/permissions.sql
npx expo start            # i / a for a simulator, QR for Expo Go, w for web
npm run typecheck
```
`.env.example` holds placeholders only. **Never** put a secret / `service_role` key in an `EXPO_PUBLIC_*` variable: those values are bundled into the app. A missing `.env` shows a readable message on screen instead of crashing.

## Security model (A8)
Three layers protect the data: (1) the `public` schema is exposed by the Data API; (2) **grants** decide which operations a role may attempt — only `SELECT` is granted to `anon`/`authenticated`, and writes are revoked; (3) **RLS policies** decide which rows an allowed operation may see — read-only policies on both tables. The app uses the publishable key as a guest (`anon`). Evidence (`docs/evidence/A8-secure-data-api.md`): before grants, guest reads returned HTTP 401; after, 200; guest INSERT/UPDATE/DELETE all returned 401. A SQL Editor query does not prove API access because it runs as the database owner.

## Milestones
- **A1 — Foundation: CampusStore Home** (`assignment-1`): static Home inside the tab layout. Header row (app name, tagline "Ready for your next class", campus location pill), search `TextInput` with an informative placeholder (uncontrolled), and a `ScrollView` with the "Shop by Category" title and intro text. `SafeAreaView`, `StyleSheet.create`, no raw text outside `<Text>`.
- **A2 — Interactive Home + data-driven categories** (`assignment-2`): controlled search (`useState`, `value`/`onChangeText`), clear button only for non-empty input, `Searching for: …` preview when `trim()` is non-empty (no filtering yet), `src/data/categories.ts` (`Category` type + 5 original categories), reusable `CategoryCard` (typed `category` + `onPress` callback, accessible `Pressable`, image with text fallback), 2-column grid with `categories.map` and stable `id` keys. A tap shows an `Alert` with the category name (navigation comes in A3).
- **A3 — Category navigation** (`assignment-3`): root `Stack` (`_layout.tsx`) hosting the `(tabs)` group (Home, Explore); ONE dynamic screen `src/app/category/[id].tsx` reads `id` with typed `useLocalSearchParams`, finds the category with `find`, sets `Stack.Screen` title to `category?.name ?? "Category"`, shows a "Products coming next" placeholder; an unknown id (e.g. `/category/999`) shows "Category not found" with a Go back button (falls back to Home when there is no history). Home calls `router.push({ pathname: "/category/[id]", params: { id } })` inside the press callback. The A2 alert is replaced.
- **A4 — Product data and reusable cards** (`assignment-4`): `src/data/products.ts` (`Product` type with numeric `price`, 10 original campus products across 4 categories; every `categoryId` is a real category id), reusable `ProductCard` (`product` + typed `onAdd`; name capped at 2 lines, image with fallback, pack size, ₹ price in the UI, ADD `Pressable`). The category screen uses `products.filter(p => p.categoryId === id)` with `ScrollView` + `map` and `key={product.id}`. ADD shows a product-specific alert "Cart is coming soon." — no cart, counters or storage.
- **A5 — Complete browsing experience** (`assignment-5`): the category product list is now a two-column `FlatList` (`data`, `renderItem`, `keyExtractor={item => item.id}`, `numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent` with title + product count, `ListEmptyComponent`). A **valid category with no products** ("Room Essentials") shows a "Nothing here yet" explanation; an **unknown id** (e.g. `/category/999`) shows a *different* "Category not found" screen with Go back. ADD still only shows its product alert.

### Week 3 — Live catalogue on Supabase
- **A6 — Supabase project and relational schema** (`assignment-6`): `database/schema.sql`, notes in `docs/evidence/A6-supabase-schema.md`. Two related tables (`category` 1 — N `products`), identity primary keys, a foreign key with `on delete restrict`, numeric `price` with a non-negative check, a `category_id` index and RLS enabled.
- **A7 — Seed and query a real campus catalogue** (`assignment-7`): `database/seed.sql` (16 products, idempotent, names→ids), one manual Table Editor insert (17 products total), `database/queries.sql` (SELECT/WHERE/ILIKE/ORDER BY/JOIN/LEFT JOIN + GROUP BY/targeted UPDATE). Evidence: `docs/evidence/A7-seed-and-queries.md`.
- **A8 — Secure and test the CampusStore Data API** (`assignment-8`): `database/permissions.sql` (explicit SELECT-only grants + read-only RLS policies, re-runnable), `scripts/api-check.sh`, evidence in `docs/evidence/A8-secure-data-api.md` (before grants: 401; after: 200; guest INSERT/UPDATE/DELETE: 401). Only the publishable key is ever used.
- **A9 — Connect Expo and load live categories** (`assignment-9`): `@supabase/supabase-js`; `utils/supabase.ts` creates ONE client from `EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only; missing values give a readable on-screen message, not a crash); `.env` is git-ignored and `.env.example` has placeholders. Home no longer has hardcoded cards: `useEffect` (dependency `[reloadKey]`) runs `supabase.from("category").select("id, name, image").order("id")` with a `cancelled` cleanup flag, and renders **loading**, **error (with Try again)**, **empty** and **data** states distinctly. Database ids (numbers) are normalised to strings for routes/keys. The category detail screen still uses the temporary local product data, whose category ids were aligned with the seeded ids (1–5); A10 removes it.
  - **Live-update check:** after renaming category 5 in the database ("Room Essentials" → "Room Essentials & Decor") and only reloading the app (no source edit), Home showed the new name.
  - **State checks** (separate web builds so no source file was edited): missing `.env` → configuration message; unreachable URL → "Could not load categories…" + Try again; a controlled mock that returns `[]` (`scripts/mock-supabase.mjs`) → "No categories yet". Screenshots: `docs/screenshots/a9-*.pdf`.
- **A10 — Complete the live product catalogue** (`assignment-10`): `src/types/product.ts` (`category_id`, numeric `price`); the category screen reads the route id and runs, in parallel with `Promise.all`, two **server-filtered** queries: `category.select(...).eq("id", id).maybeSingle()` and `products.select(...).eq("category_id", id).order("id")` (verified in the browser network log: `…/category?...&id=eq.2` and `…/products?...&category_id=eq.2`). The `useEffect` depends on `[id, reloadKey]`, resets stale category/products first, and a `cancelled` flag ignores late responses. Four distinct states: **loading**, **request failed** (message + Try again + Go back), **category not found** (unknown numeric id such as 9999, or a non-numeric id such as `abc` which sends no request) and **valid empty category** ("Nothing here yet"). The two-column `FlatList` keeps stable keys, title, **real** product count and the empty component; for an odd number of products a **layout-only spacer** (not a database row, not counted) keeps the last card equal width. Local data files and every import of them were removed; ADD is still the product-specific placeholder alert.

## Test scenarios (web build in a browser; `npm run typecheck` is clean)
| Scenario | Result |
| --- | --- |
| Home loads categories | 5 categories from Supabase; renaming category 5 in the database and only reloading showed the new name |
| Missing `.env` / unreachable URL / empty catalogue (mock returning `[]`) | configuration message / "Could not load categories…" + Try again / "No categories yet" |
| Open Study Gear | 3 live products, count "3 products", equal-width cards (spacer) |
| Insert a product in Supabase, reopen the category | new product appears (4 products) without editing source |
| Update that product's name and price, reopen | "A10 Demo Product (edited)" at ₹12.50 shown |
| Temporary empty category (created, tested, then deleted) | "Nothing here yet" |
| `/category/9999` and `/category/abc` | "Category not found" (no crash) |
| Category switching / Back | Late-Night Snacks → Back → Bottles & Mugs each fetch only their own `category_id`; Back works |
| Request failure on the category screen | distinct error screen with Try again |
| ADD | `Alert.alert(<product>, "Cart is coming soon.")` only |
The temporary demo product and test category were deleted afterwards; the database is back to 5 categories and 17 products.

Screenshots (browser prints of the web build) are in `docs/screenshots/`; SQL/API evidence is in `docs/evidence/`.

## Submission pack (per milestone)
Repository: https://github.com/Json604/campusstore-mobile. Each row links the milestone tag, the exact commit, the demo video, two screenshots and the test evidence.

| # | Tag / commit | Demo video (30–60 s) | Two screenshots | Test evidence |
|---|---|---|---|---|
| A1 | [`assignment-1`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-1) · [`7478e85`](https://github.com/Json604/campusstore-mobile/commit/7478e85) | [`docs/demo/a1-home-foundation-demo.mp4`](docs/demo/a1-home-foundation-demo.mp4) | [1](docs/screenshots/a1-home-header-search-tabs.png) · [2](docs/screenshots/a1-home-search-text-entered.png) | README (A1 milestone) + demo |
| A2 | [`assignment-2`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-2) · [`fddcf2f`](https://github.com/Json604/campusstore-mobile/commit/fddcf2f) | [`docs/demo/a2-search-category-grid-demo.mp4`](docs/demo/a2-search-category-grid-demo.mp4) | [1](docs/screenshots/a2-home-category-grid.png) · [2](docs/screenshots/a2-grid-search-box-focused.png) | README (A2 milestone) |
| A3 | [`assignment-3`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-3) · [`bd22bb5`](https://github.com/Json604/campusstore-mobile/commit/bd22bb5) | [`docs/demo/a3-category-screen-demo.mp4`](docs/demo/a3-category-screen-demo.mp4) | [1](docs/screenshots/a3-category-study-gear.png) · [2](docs/screenshots/a3-category-not-found-999.png) | README test scenarios |
| A4 | [`assignment-4`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-4) · [`cc17589`](https://github.com/Json604/campusstore-mobile/commit/cc17589) | [`docs/demo/a4-product-card-demo.mp4`](docs/demo/a4-product-card-demo.mp4) | [1](docs/screenshots/a4-study-gear-product-cards.png) · [2](docs/screenshots/a4-late-night-snacks-cards.png) | README test scenarios |
| A5 | [`assignment-5`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-5) · [`f1759ec`](https://github.com/Json604/campusstore-mobile/commit/f1759ec) | [`docs/demo/a5-flatlist-states-demo.mp4`](docs/demo/a5-flatlist-states-demo.mp4) | [1](docs/screenshots/a5-study-gear-two-column-flatlist.png) · [2](docs/screenshots/a5-room-essentials-empty-state.png) | README test scenarios; `docs/screenshots/a5-*.pdf` |
| A6 | [`assignment-6`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-6) · [`e5e4309`](https://github.com/Json604/campusstore-mobile/commit/e5e4309) | [`docs/demo/a6-supabase-schema-demo.mp4`](docs/demo/a6-supabase-schema-demo.mp4) | [1](docs/screenshots/a6-schema-sql-two-tables.png) · [2](docs/screenshots/a6-joined-read-and-categories.png) | `docs/evidence/A6-supabase-schema.md`, `database/schema.sql` |
| A7 | [`assignment-7`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-7) · [`7c549b5`](https://github.com/Json604/campusstore-mobile/commit/7c549b5) | [`docs/demo/a7-seed-and-sql-demo.mp4`](docs/demo/a7-seed-and-sql-demo.mp4) | [1](docs/screenshots/a7-seed-17-products-live.png) · [2](docs/screenshots/a7-sql-filter-and-counts.png) | `docs/evidence/A7-seed-and-queries.md`, `docs/evidence/a7-query-results.txt`, `database/seed.sql`, `database/queries.sql` |
| A8 | [`assignment-8`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-8) · [`ee37555`](https://github.com/Json604/campusstore-mobile/commit/ee37555) | [`docs/demo/a8-read-only-api-demo.mp4`](docs/demo/a8-read-only-api-demo.mp4) | [1](docs/screenshots/a8-permissions-sql-and-read-allowed.png) · [2](docs/screenshots/a8-writes-refused-row-unchanged.png) | `docs/evidence/A8-secure-data-api.md`, `docs/evidence/a8-*.txt`, `scripts/api-check.sh`, `database/permissions.sql` |
| A9 | [`assignment-9`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-9) · [`73735a0`](https://github.com/Json604/campusstore-mobile/commit/73735a0) | [`docs/demo/a9-live-categories-demo.mp4`](docs/demo/a9-live-categories-demo.mp4) | [1](docs/screenshots/a9-home-live-categories.png) · [2](docs/screenshots/a9-category-from-live-card.png) | README A9 state checks; `docs/screenshots/a9-*.pdf` |
| A10 | [`assignment-10`](https://github.com/Json604/campusstore-mobile/releases/tag/assignment-10) · [`199b241`](https://github.com/Json604/campusstore-mobile/commit/199b241) | [`docs/demo/a10-live-products-demo.mp4`](docs/demo/a10-live-products-demo.mp4) | [1](docs/screenshots/a10-study-gear-live-products.png) · [2](docs/screenshots/a10-room-essentials-live-products.png) | README test scenarios; `docs/screenshots/a10-*.pdf` |

How the demo videos and PNG screenshots were made: each video (44–60 s) is a screen recording of the Expo **web** build of that milestone's tag, shown in a phone-sized frame with captions. A1–A5 and A9–A10 drive the real app UI (taps and typing); A6–A8 show the actual SQL files pushed at the tag and live requests to the hosted Supabase project using only the public publishable key (reads allowed, writes refused with `42501 permission denied`, row 1 unchanged). They were **not** recorded on a physical phone; re-record in Expo Go if a phone recording is required. The PNG screenshots are frames from those recordings; the older `docs/screenshots/*.pdf` are browser prints of the same web builds.

## Known limitations
- Demo videos/screenshots in `docs/demo` and `docs/screenshots` come from the web build, not from a phone (see *Submission pack*).
- Verified on the **web** target (react-native-web) because no phone/emulator was available; `Alert.alert` is a no-op on web, so the ADD alert was checked in code, not on screen. Run it once in Expo Go before a demo.
- Product/category images are temporary random placeholder photos from `picsum.photos`; they need network access and may look unrelated to the product (a letter tile is shown if an image fails to load).
- Postman was not used: the same Data API requests were made with `curl` (`scripts/api-check.sh`); import them into Postman if you need a collection.
- Be ready for the viva prompts (grant vs RLS, publishable key, `useEffect` dependencies, `eq`/`maybeSingle` vs local `filter`/`find`, loading/error/empty/not-found states, why the empty grid cell is UI-only).
