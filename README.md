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

Evidence: `docs/screenshots/` (browser print of the web build of the app; there was no phone or emulator available while building).
