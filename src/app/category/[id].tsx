import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProductCard from "../../components/ProductCard";
import { categories } from "../../data/categories";
import { products, type Product } from "../../data/products";

// ONE screen for every category: the id from the URL decides what is shown.
export default function CategoryDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  // find -> ONE category (or undefined); filter -> ALL products whose categoryId matches.
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // ADD is only a placeholder. There is deliberately no cart state, counter or storage.
  const handleAdd = (product: Product) => {
    Alert.alert(product.name, "Cart is coming soon.");
  };

  // Invalid category: a DIFFERENT outcome from a valid category with no products.
  if (!category) {
    return (
      <SafeAreaView style={styles.safe} edges={["bottom", "left", "right"]}>
        <Stack.Screen options={{ title: "Category" }} />
        <View style={styles.notFound}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.body}>We could not find a category with the ID “{id ?? "unknown"}”. Please go back and choose a category from the Home screen.</Text>
          <Pressable style={styles.button} onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} accessibilityRole="button">
            <Text style={styles.buttonText}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["bottom", "left", "right"]}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.meta}>
              {categoryProducts.length} {categoryProducts.length === 1 ? "product" : "products"}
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
  listContent: { padding: 16, flexGrow: 1 },
  header: { marginBottom: 12, gap: 4 },
  row: { justifyContent: "space-between", marginBottom: 12 },
  cell: { width: "48.5%" },
  title: { fontSize: 24, fontWeight: "800", color: "#123524" },
  meta: { fontSize: 13, color: "#6b7d73" },
  body: { fontSize: 16, lineHeight: 22, color: "#44574d" },
  empty: { alignItems: "center", padding: 24, gap: 8, backgroundColor: "#FFFFFF", borderRadius: 12, borderWidth: 1, borderColor: "#DCE6DF" },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: "#123524" },
  notFound: { padding: 24, gap: 10 },
  button: { alignSelf: "flex-start", marginTop: 12, backgroundColor: "#0B5D3B", borderRadius: 8, paddingHorizontal: 16, paddingVertical: 10 },
  buttonText: { color: "#FFFFFF", fontWeight: "600" },
});
