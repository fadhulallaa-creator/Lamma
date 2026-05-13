import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { C } from "../../src/constants/colors";

export default function SearchScreen() {
  const { barcode, barcodeType } = useLocalSearchParams<{
    barcode?: string;
    barcodeType?: string;
  }>();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.kicker}>SEARCH</Text>
        <Text style={styles.title}>Find a service or scan a barcode</Text>
        <Text style={styles.sub}>
          Scan a vendor, booking, or promo barcode to jump straight to the matching result.
        </Text>
      </View>

      <Pressable style={styles.scanButton} onPress={() => router.push("/scanner")}>
        <Text style={styles.scanIcon}>▦</Text>
        <Text style={styles.scanText}>Scan barcode</Text>
      </Pressable>

      {barcode ? (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>LAST SCAN</Text>
          <Text selectable style={styles.resultValue}>
            {barcode}
          </Text>
          <Text style={styles.resultType}>{barcodeType || "Unknown format"}</Text>
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No barcode scanned yet</Text>
          <Text style={styles.emptyText}>Your latest scan will appear here.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: C.bgPage,
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 72,
  },
  header: {
    gap: 10,
    marginBottom: 28,
  },
  kicker: {
    color: C.ink3,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  title: {
    color: C.ink,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.8,
    lineHeight: 35,
  },
  sub: {
    color: C.ink2,
    fontSize: 15,
    lineHeight: 23,
  },
  scanButton: {
    alignItems: "center",
    backgroundColor: C.ink,
    borderRadius: 16,
    flexDirection: "row",
    gap: 10,
    height: 56,
    justifyContent: "center",
    marginBottom: 18,
  },
  scanIcon: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  scanText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
  resultCard: {
    backgroundColor: C.surface,
    borderColor: C.line,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
    padding: 18,
  },
  resultLabel: {
    color: C.green,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  resultValue: {
    color: C.ink,
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 25,
  },
  resultType: {
    color: C.ink3,
    fontSize: 13,
    fontWeight: "600",
  },
  emptyCard: {
    alignItems: "center",
    backgroundColor: C.surface,
    borderColor: C.line,
    borderRadius: 16,
    borderWidth: 1,
    gap: 6,
    padding: 22,
  },
  emptyTitle: {
    color: C.ink,
    fontSize: 16,
    fontWeight: "800",
  },
  emptyText: {
    color: C.ink3,
    fontSize: 14,
  },
});
