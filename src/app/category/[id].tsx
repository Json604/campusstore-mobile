import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { categories } from "../../data/categories";

// ONE screen for every category: the id from the URL decides what is shown (src/app/category/[id].tsx).
export default function CategoryDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  // find: we want ONE matching category (or undefined if the id is unknown).
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safe} edges={["bottom", "left", "right"]}>
      <Stack.Screen options={{ title: category?.name ?? "Category" }} />
      {category ? (
        <View style={styles.box}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.meta}>Category ID: {category.id}</Text>
          <Text style={styles.body}>Products coming next.</Text>
        </View>
      ) : (
        <View style={styles.box}>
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
  box: { padding: 24, gap: 8 },
  title: { fontSize: 24, fontWeight: "800", color: "#123524" },
  meta: { fontSize: 13, color: "#6b7d73" },
  body: { fontSize: 16, color: "#44574d" },
  button: { alignSelf: "flex-start", marginTop: 12, backgroundColor: "#0B5D3B", borderRadius: 8, paddingHorizontal: 16, paddingVertical: 10 },
  buttonText: { color: "#FFFFFF", fontWeight: "600" },
});
