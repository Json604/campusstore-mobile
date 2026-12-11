import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProductCard from "../../components/ProductCard";
import type { Category } from "../../types/category";
import type { Product } from "../../types/product";
import { supabase, supabaseConfigError } from "../../../utils/supabase";

// Four DISTINCT outcomes (plus the happy path):  loading | error (request failed) | notFound (no such category) | ready (data, possibly 0 products).
type Status = "loading" | "error" | "notFound" | "ready";

// Layout-only filler so an odd last row keeps equal-width cards. It is NEVER stored or sent anywhere and is not a product.
type ListItem = Product | { id: string; spacer: true };
const isSpacer = (item: ListItem): item is { id: string; spacer: true } => "spacer" in item;

export default function CategoryDetail() {
  const { id } = useLocalSearchParams<{ id: string }>(); // route params are always strings
  const router = useRouter();
  const [status, setStatus] = useState<Status>("loading");
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    // Reset stale data immediately: a previous category must never flash while the next one loads.
    setCategory(null);
    setProducts([]);
    setErrorMessage("");

    // An id that is not a plain number (e.g. "abc") can never exist: no request is sent, the user sees "not found".
    if (!id || !/^\d{1,15}$/.test(id)) {
      setStatus("notFound");
      return;
    }
    if (!supabase) {
      setErrorMessage(supabaseConfigError ?? "Supabase is not configured.");
      setStatus("error");
      return;
    }

    const numericId = Number(id);
    let cancelled = false; // ignore a response that arrives after the route changed / the screen closed
    setStatus("loading");

    // Two independent queries run in parallel; both are filtered on the SERVER (eq), not by downloading everything.
    Promise.all([
      supabase.from("category").select("id, name, image").eq("id", numericId).maybeSingle(), // 0 rows => data null (not an error)
      supabase.from("products").select("id, name, image, category_id, quantity, price").eq("category_id", numericId).order("id", { ascending: true }),
    ])
      .then(([categoryResult, productsResult]) => {
        if (cancelled) return;
        const failure = categoryResult.error ?? productsResult.error;
        if (failure) {
          setErrorMessage(failure.message);
          setStatus("error");
          return;
        }
        if (!categoryResult.data) {
          setStatus("notFound"); // a validly formatted id that does not exist
          return;
        }
        setCategory({ id: String(categoryResult.data.id), name: categoryResult.data.name, image: categoryResult.data.image });
        setProducts(
          (productsResult.data ?? []).map((row) => ({
            id: String(row.id),
            name: row.name,
            image: row.image,
            category_id: String(row.category_id),
            quantity: row.quantity,
            price: Number(row.price), // numeric column -> real number
          }))
        );
        setStatus("ready");
      })
      .catch((e: unknown) => {
        if (cancelled) return;
        setErrorMessage(e instanceof Error ? e.message : "Network request failed");
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [id, reloadKey]); // refetch whenever the route id changes (or Retry is pressed)

  // ADD stays a placeholder: no cart, counter, auth, storage, and nothing is written to the database.
  const handleAdd = (product: Product) => {
    Alert.alert(product.name, "Cart is coming soon.");
  };
  const goBack = () => (router.canGoBack() ? router.back() : router.replace("/"));

  if (status === "loading") {
    return (
      <SafeAreaView style={styles.safe} edges={["bottom", "left", "right"]}>
        <Stack.Screen options={{ title: "Loading…" }} />
        <View style={styles.center} accessibilityRole="progressbar">
          <ActivityIndicator color="#0B5D3B" size="large" />
          <Text style={styles.body}>Loading products…</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (status === "error") {
    return (
      <SafeAreaView style={styles.safe} edges={["bottom", "left", "right"]}>
        <Stack.Screen options={{ title: "Category" }} />
        <View style={styles.center} accessibilityRole="alert">
          <Text style={styles.title}>Could not load this category</Text>
          <Text style={styles.body}>{errorMessage}</Text>
          <View style={styles.row2}>
            {supabase && (
              <Pressable style={styles.button} onPress={() => setReloadKey((k) => k + 1)} accessibilityRole="button">
                <Text style={styles.buttonText}>Try again</Text>
              </Pressable>
            )}
            <Pressable style={[styles.button, styles.buttonLight]} onPress={goBack} accessibilityRole="button">
              <Text style={[styles.buttonText, styles.buttonLightText]}>Go back</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (status === "notFound" || !category) {
    return (
      <SafeAreaView style={styles.safe} edges={["bottom", "left", "right"]}>
        <Stack.Screen options={{ title: "Category" }} />
        <View style={styles.center}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.body}>We could not find a category with the ID “{id ?? "unknown"}”.</Text>
          <Pressable style={styles.button} onPress={goBack} accessibilityRole="button">
            <Text style={styles.buttonText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // Odd number of products: append one layout-only spacer so the last card does not stretch across the row.
  const items: ListItem[] = products.length % 2 === 1 ? [...products, { id: "layout-spacer", spacer: true }] : products;

  return (
    <SafeAreaView style={styles.safe} edges={["bottom", "left", "right"]}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={items}
        renderItem={({ item }) => <View style={styles.cell}>{isSpacer(item) ? null : <ProductCard product={item} onAdd={handleAdd} />}</View>}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            {/* The count is the number of REAL products, never counting the spacer. */}
            <Text style={styles.meta}>
              {products.length} {products.length === 1 ? "product" : "products"}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Nothing here yet</Text>
            <Text style={styles.body}>{category.name} is a real category, but the shop has no products in it right now. Check back soon!</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F7F2" },
  center: { padding: 24, gap: 10, alignItems: "flex-start" },
  listContent: { padding: 16, flexGrow: 1 },
  header: { marginBottom: 12, gap: 4 },
  row: { justifyContent: "space-between", marginBottom: 12 },
  row2: { flexDirection: "row", gap: 10, marginTop: 8 },
  cell: { width: "48.5%" },
  title: { fontSize: 24, fontWeight: "800", color: "#123524" },
  meta: { fontSize: 13, color: "#6b7d73" },
  body: { fontSize: 16, lineHeight: 22, color: "#44574d" },
  empty: { alignItems: "center", padding: 24, gap: 8, backgroundColor: "#FFFFFF", borderRadius: 12, borderWidth: 1, borderColor: "#DCE6DF" },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: "#123524" },
  button: { alignSelf: "flex-start", backgroundColor: "#0B5D3B", borderRadius: 8, paddingHorizontal: 16, paddingVertical: 10 },
  buttonText: { color: "#FFFFFF", fontWeight: "600" },
  buttonLight: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#0B5D3B" },
  buttonLightText: { color: "#0B5D3B" },
});
