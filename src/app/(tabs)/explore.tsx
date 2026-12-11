import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Explore() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.box}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.body}>More campus picks are coming soon. Use Home to shop by category.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F7F2" },
  box: { padding: 24, gap: 8 },
  title: { fontSize: 26, fontWeight: "700", color: "#123524" },
  body: { fontSize: 16, color: "#44574d" },
});
