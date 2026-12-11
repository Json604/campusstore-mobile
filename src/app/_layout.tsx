import { Stack } from "expo-router";

// Root navigator: a Stack. The tab screens live in the (tabs) group; detail screens (A3+) are pushed on this Stack.
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
