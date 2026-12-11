import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { Category } from "../data/categories";

type Props = {
  category: Category;
  onPress: (category: Category) => void; // typed callback: the parent decides what a tap does
};

export default function CategoryCard({ category, onPress }: Props) {
  // If the remote image cannot load (offline, blocked), show an accessible text fallback instead of a blank box.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}
    >
      {imageFailed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText}>{category.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image source={{ uri: category.image }} style={styles.image} onError={() => setImageFailed(true)} accessibilityLabel={category.name} />
      )}
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: "48%", backgroundColor: "#FFFFFF", borderRadius: 12, overflow: "hidden", marginBottom: 12, borderWidth: 1, borderColor: "#DCE6DF" },
  pressed: { opacity: 0.7 },
  image: { width: "100%", height: 90, backgroundColor: "#DCE6DF" },
  fallback: { alignItems: "center", justifyContent: "center" },
  fallbackText: { fontSize: 32, fontWeight: "800", color: "#0B5D3B" },
  name: { padding: 10, fontSize: 14, fontWeight: "600", color: "#123524", minHeight: 44 },
});
