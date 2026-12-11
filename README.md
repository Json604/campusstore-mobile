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

Evidence: `docs/screenshots/` (browser print of the web build of the app; there was no phone or emulator available while building).
