# CampusStore (campusstore-mobile)

A campus-essentials **browsing** app built with Expo + React Native, TypeScript and Expo Router, for the SST React Native course. One repository, built milestone by milestone and tagged `assignment-1` … `assignment-10`. (CampusStore is a catalogue — no checkout, payments or cart.)

## Run
```bash
npm install
npx expo start            # press i / a for a simulator, or scan the QR with Expo Go; press w for web
npm run typecheck         # tsc --noEmit
```

## Milestones
- **A1 — Foundation: CampusStore Home** (`assignment-1`): static Home inside the tab layout. Header row (app name, tagline "Ready for your next class", campus location pill), search `TextInput` with an informative placeholder (uncontrolled), and a `ScrollView` with the "Shop by Category" title and intro text. `SafeAreaView`, `StyleSheet.create`, no raw text outside `<Text>`.
- **A2 — Interactive Home + data-driven categories** (`assignment-2`): controlled search (`useState`, `value`/`onChangeText`), clear button only for non-empty input, `Searching for: …` preview when `trim()` is non-empty (no filtering yet), `src/data/categories.ts` (`Category` type + 5 original categories), reusable `CategoryCard` (typed `category` + `onPress` callback, accessible `Pressable`, image with text fallback), 2-column grid with `categories.map` and stable `id` keys. A tap shows an `Alert` with the category name (navigation comes in A3).
- **A3 — Category navigation** (`assignment-3`): root `Stack` (`_layout.tsx`) hosting the `(tabs)` group (Home, Explore); ONE dynamic screen `src/app/category/[id].tsx` reads `id` with typed `useLocalSearchParams`, finds the category with `find`, sets `Stack.Screen` title to `category?.name ?? "Category"`, shows a "Products coming next" placeholder; an unknown id (e.g. `/category/999`) shows "Category not found" with a Go back button (falls back to Home when there is no history). Home calls `router.push({ pathname: "/category/[id]", params: { id } })` inside the press callback. The A2 alert is replaced.
- **A4 — Product data and reusable cards** (`assignment-4`): `src/data/products.ts` (`Product` type with numeric `price`, 10 original campus products across 4 categories; every `categoryId` is a real category id), reusable `ProductCard` (`product` + typed `onAdd`; name capped at 2 lines, image with fallback, pack size, ₹ price in the UI, ADD `Pressable`). The category screen uses `products.filter(p => p.categoryId === id)` with `ScrollView` + `map` and `key={product.id}`. ADD shows a product-specific alert "Cart is coming soon." — no cart, counters or storage.
- **A5 — Complete browsing experience** (`assignment-5`): the category product list is now a two-column `FlatList` (`data`, `renderItem`, `keyExtractor={item => item.id}`, `numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent` with title + product count, `ListEmptyComponent`). A **valid category with no products** ("Room Essentials") shows a "Nothing here yet" explanation; an **unknown id** (e.g. `/category/999`) shows a *different* "Category not found" screen with Go back. ADD still only shows its product alert.

## Navigation flow
`Root Stack` → `(tabs)` [Home | Explore] → tap a category card → `category/[id]` (pushed on the root Stack, tabs hidden) → Back returns to Home. Direct link `/category/<id>` works; an unknown id shows the not-found view.

## Folder tree
```text
src/
  app/
    _layout.tsx            # root Stack
    (tabs)/_layout.tsx     # Home + Explore tabs
    (tabs)/index.tsx       # Home: header, controlled search, category grid
    (tabs)/explore.tsx
    category/[id].tsx      # ONE dynamic screen: FlatList of products
  components/CategoryCard.tsx, ProductCard.tsx
  data/categories.ts, products.ts
```

## TypeScript models
```ts
type Category = { id: string; name: string; image: string };
type Product  = { id: string; categoryId: string; name: string; price: number; quantity: string; image: string };
```
`product.categoryId` refers to `category.id` (a relationship by id). `price` is numeric; the ₹ symbol is added only in the UI.

## Test scenarios (checked on the web build in a browser; `npm run typecheck` is clean)
| Scenario | Result |
| --- | --- |
| Type "  gel pens  " in search | shows "Searching for: gel pens" (trimmed); ✕ clears it |
| Tap each category (4 with products) | correct title and only its own products (no item in a wrong category) |
| Study Gear | 3 products in two columns; odd last card keeps half width |
| `/category/room` (valid, 0 products) | "Nothing here yet" empty state |
| `/category/999` | "Category not found" (different view), Go back works |
| ADD | `Alert.alert(<product name>, "Cart is coming soon.")` — no cart state |

Screenshots (browser prints of the web build): `docs/screenshots/`. Images are random placeholder photos from picsum.photos and fall back to a letter tile if they cannot load.
**Honest limits:** built and verified on the web target (react-native-web) because no phone/emulator was available here; `Alert.alert` is a no-op in react-native-web so the ADD alert text was checked in code, not on screen. Please run it once on your phone with Expo Go before a demo, and be ready for the viva prompts (controlled input, typed callback, `[id]` route, FlatList props, why `find` vs `filter`).

## Week 3 — Live catalogue on Supabase
- **A6 — Supabase project and relational schema** (`assignment-6`): `database/schema.sql`, notes in `docs/evidence/A6-supabase-schema.md`. Two related tables (`category` 1 — N `products`), identity primary keys, a foreign key with `on delete restrict`, numeric `price` with a non-negative check, a `category_id` index and RLS enabled.
- **A7 — Seed and query a real campus catalogue** (`assignment-7`): `database/seed.sql` (16 products, idempotent, names→ids), one manual Table Editor insert (17 products total), `database/queries.sql` (SELECT/WHERE/ILIKE/ORDER BY/JOIN/LEFT JOIN + GROUP BY/targeted UPDATE). Evidence: `docs/evidence/A7-seed-and-queries.md`.
- **A8 — Secure and test the CampusStore Data API** (`assignment-8`): `database/permissions.sql` (explicit SELECT-only grants + read-only RLS policies, re-runnable), `scripts/api-check.sh`, evidence in `docs/evidence/A8-secure-data-api.md` (before grants: 401; after: 200; guest INSERT/UPDATE/DELETE: 401). Only the publishable key is ever used.
- **A9 — Connect Expo and load live categories** (`assignment-9`): `@supabase/supabase-js`; `utils/supabase.ts` creates ONE client from `EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only; missing values give a readable on-screen message, not a crash); `.env` is git-ignored and `.env.example` has placeholders. Home no longer has hardcoded cards: `useEffect` (dependency `[reloadKey]`) runs `supabase.from("category").select("id, name, image").order("id")` with a `cancelled` cleanup flag, and renders **loading**, **error (with Try again)**, **empty** and **data** states distinctly. Database ids (numbers) are normalised to strings for routes/keys. The category detail screen still uses the temporary local product data, whose category ids were aligned with the seeded ids (1–5); A10 removes it.
  - **Live-update check:** after renaming category 5 in the database ("Room Essentials" → "Room Essentials & Decor") and only reloading the app (no source edit), Home showed the new name.
  - **State checks** (separate web builds so no source file was edited): missing `.env` → configuration message; unreachable URL → "Could not load categories…" + Try again; a controlled mock that returns `[]` (`scripts/mock-supabase.mjs`) → "No categories yet". Screenshots: `docs/screenshots/a9-*.pdf`.
