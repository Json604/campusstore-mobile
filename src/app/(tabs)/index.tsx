import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CategoryCard from "../../components/CategoryCard";
import type { Category } from "../../types/category";
import { supabase, supabaseConfigError } from "../../../utils/supabase";

// A1 shell + A2 search + A3 navigation + A9: categories are now loaded from Supabase (no hardcoded cards, no local fallback).
export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const trimmedQuery = searchQuery.trim();

  // A9: fetched state. `categories` is only ever filled from the database.
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(supabaseConfigError);
  const [reloadKey, setReloadKey] = useState(0); // bumping it re-runs the effect (Retry)

  useEffect(() => {
    if (!supabase) {
      setLoading(false); // configuration error is already in `error`
      return;
    }
    let cancelled = false; // cleanup guard: ignore a response that arrives after the screen unmounted / a newer request started
    setLoading(true);
    setError(null);
    supabase
      .from("category")
      .select("id, name, image") // explicit columns, not select("*")
      .order("id", { ascending: true })
      .then(({ data, error: requestError }) => {
        if (cancelled) return;
        if (requestError) {
          setError(`Could not load categories: ${requestError.message}`);
        } else {
          // Normalise: database ids are numbers, routes and keys use strings.
          setCategories((data ?? []).map((row) => ({ id: String(row.id), name: row.name, image: row.image })));
        }
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]); // runs once per mount (and again only when Retry changes reloadKey)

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
        {loading && (
          <View style={styles.stateBox} accessibilityRole="progressbar">
            <ActivityIndicator color="#0B5D3B" />
            <Text style={styles.stateText}>Loading categories…</Text>
          </View>
        )}
        {!loading && error && (
          <View style={[styles.stateBox, styles.errorBox]} accessibilityRole="alert">
            <Text style={styles.errorTitle}>Something went wrong</Text>
            <Text style={styles.stateText}>{error}</Text>
            {supabase && (
              <Pressable style={styles.retry} onPress={() => setReloadKey((k) => k + 1)} accessibilityRole="button">
                <Text style={styles.retryText}>Try again</Text>
              </Pressable>
            )}
          </View>
        )}
        {!loading && !error && categories.length === 0 && (
          <View style={styles.stateBox}>
            <Text style={styles.errorTitle}>No categories yet</Text>
            <Text style={styles.stateText}>The catalogue is empty right now. Please check back later.</Text>
          </View>
        )}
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
  stateBox: { alignItems: "center", gap: 8, padding: 20, backgroundColor: "#FFFFFF", borderRadius: 12, borderWidth: 1, borderColor: "#DCE6DF", marginTop: 8 },
  errorBox: { borderColor: "#E3A5A5", backgroundColor: "#FDF1F1" },
  errorTitle: { fontSize: 16, fontWeight: "700", color: "#123524" },
  stateText: { fontSize: 14, color: "#44574d", textAlign: "center" },
  retry: { marginTop: 4, backgroundColor: "#0B5D3B", borderRadius: 8, paddingHorizontal: 16, paddingVertical: 8 },
  retryText: { color: "#FFFFFF", fontWeight: "600" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginTop: 8 },
});
