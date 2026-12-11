import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { Product } from "../types/product";

type Props = {
  product: Product;
  onAdd: (product: Product) => void; // the parent decides what ADD does
};

export default function ProductCard({ product, onAdd }: Props) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText}>{product.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image source={{ uri: product.image }} style={styles.image} onError={() => setImageFailed(true)} accessibilityLabel={product.name} />
      )}
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₹{Number.isInteger(product.price) ? product.price : product.price.toFixed(2)}</Text>
          <Pressable style={({ pressed }) => [styles.add, pressed && styles.pressed]} onPress={() => onAdd(product)} accessibilityRole="button" accessibilityLabel={`Add ${product.name}`}>
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, height: "100%", backgroundColor: "#FFFFFF", borderRadius: 12, overflow: "hidden", borderWidth: 1, borderColor: "#DCE6DF" },
  image: { width: "100%", height: 100, backgroundColor: "#DCE6DF" },
  fallback: { alignItems: "center", justifyContent: "center" },
  fallbackText: { fontSize: 30, fontWeight: "800", color: "#0B5D3B" },
  body: { padding: 10, gap: 4, flex: 1, justifyContent: "space-between" },
  name: { fontSize: 14, fontWeight: "600", color: "#123524", minHeight: 38 },
  quantity: { fontSize: 12, color: "#6b7d73" },
  footer: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 },
  price: { fontSize: 16, fontWeight: "800", color: "#123524" },
  add: { borderWidth: 1.5, borderColor: "#0B5D3B", borderRadius: 6, paddingHorizontal: 14, paddingVertical: 5 },
  pressed: { opacity: 0.6 },
  addText: { color: "#0B5D3B", fontWeight: "800", fontSize: 13 },
});
