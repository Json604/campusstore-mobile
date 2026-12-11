import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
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

  // A4: ADD is only a placeholder. There is deliberately no cart state, counter or storage.
  const handleAdd = (product: Product) => {
    Alert.alert(product.name, "Cart is coming soon.");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["bottom", "left", "right"]}>
      <Stack.Screen options={{ title: category?.name ?? "Category" }} />
      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.meta}>{categoryProducts.length} products</Text>
          <View style={styles.list}>
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.content}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.body}>We could not find a category with the ID “{id ?? "unknown"}”.</Text>
          <Pressable style={styles.button} onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} accessibilityRole="button">
            <Text style={styles.buttonText}>Go back</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F7F2" },
  content: { padding: 16, gap: 8 },
  title: { fontSize: 24, fontWeight: "800", color: "#123524" },
  meta: { fontSize: 13, color: "#6b7d73" },
  body: { fontSize: 16, color: "#44574d" },
  list: { gap: 12, marginTop: 8 },
  button: { alignSelf: "flex-start", marginTop: 12, backgroundColor: "#0B5D3B", borderRadius: 8, paddingHorizontal: 16, paddingVertical: 10 },
  buttonText: { color: "#FFFFFF", fontWeight: "600" },
});
