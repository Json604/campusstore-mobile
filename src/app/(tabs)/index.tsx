import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Assignment 1 — static CampusStore Home: header (row), search input, scrollable "Shop by Category" section.
export default function Home() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.locationPill}>
            <Text style={styles.locationText}>📍 Main Campus · Block C</Text>
          </View>
        </View>
        <TextInput
          style={styles.search}
          placeholder="Search notebooks, snacks, bottles, desk lamps…"
          placeholderTextColor="#6b7d73"
          accessibilityLabel="Search campus items"
        />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs between lectures and lights-out: stationery, snacks, study gear, bottles and room essentials.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F7F2" },
  header: { backgroundColor: "#0B5D3B", paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16, gap: 12 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  brandBlock: { flexShrink: 1 },
  appName: { color: "#FFFFFF", fontSize: 26, fontWeight: "800" },
  tagline: { color: "#CFE9DB", fontSize: 14, marginTop: 2 },
  locationPill: { backgroundColor: "#094A30", borderRadius: 16, paddingHorizontal: 10, paddingVertical: 6 },
  locationText: { color: "#E8F6EE", fontSize: 12 },
  search: { backgroundColor: "#FFFFFF", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, fontSize: 15, color: "#123524" },
  content: { padding: 16, gap: 8 },
  sectionTitle: { fontSize: 20, fontWeight: "700", color: "#123524" },
  sectionIntro: { fontSize: 15, lineHeight: 21, color: "#44574d" },
});
