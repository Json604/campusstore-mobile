import { useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryCard from "../../components/CategoryCard";
import { categories, type Category } from "../../data/categories";

// A1 (static shell) + A2 (controlled search, reusable data-driven category grid) + A3 (tap opens /category/[id]).
export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const trimmedQuery = searchQuery.trim();

  // A3: the A2 alert is replaced by navigation. router.push runs inside the press callback (only when the user taps).
  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: "/category/[id]", params: { id: category.id } });
  };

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
        <View style={styles.searchRow}>
          <TextInput
            style={styles.search}
            placeholder="Search notebooks, snacks, bottles, desk lamps…"
            placeholderTextColor="#6b7d73"
            accessibilityLabel="Search campus items"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable style={styles.clear} onPress={() => setSearchQuery("")} accessibilityRole="button" accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>
        {trimmedQuery !== "" && <Text style={styles.preview}>Searching for: {trimmedQuery}</Text>}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs between lectures and lights-out: stationery, snacks, study gear, bottles and room essentials.
        </Text>
        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
          ))}
        </View>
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
  searchRow: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 10 },
  search: { flex: 1, paddingHorizontal: 14, paddingVertical: 10, fontSize: 15, color: "#123524" },
  clear: { paddingHorizontal: 14, paddingVertical: 10 },
  clearText: { fontSize: 16, color: "#44574d" },
  preview: { color: "#E8F6EE", fontSize: 14 },
  content: { padding: 16, gap: 8 },
  sectionTitle: { fontSize: 20, fontWeight: "700", color: "#123524" },
  sectionIntro: { fontSize: 15, lineHeight: 21, color: "#44574d" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginTop: 8 },
});
