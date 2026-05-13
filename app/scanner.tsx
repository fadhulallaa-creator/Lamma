import {
  CameraView,
  useCameraPermissions,
  type BarcodeScanningResult,
} from "expo-camera";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { C } from "../src/constants/colors";

const BARCODE_TYPES = [
  "aztec",
  "codabar",
  "code128",
  "code39",
  "code93",
  "datamatrix",
  "ean13",
  "ean8",
  "itf14",
  "pdf417",
  "qr",
  "upc_a",
  "upc_e",
] as const;

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [locked, setLocked] = useState(false);

  const handleScan = useCallback(
    ({ data, type }: BarcodeScanningResult) => {
      if (locked || !data) return;

      setLocked(true);
      router.replace({
        pathname: "/(tabs)/search",
        params: { barcode: data, barcodeType: type },
      });
    },
    [locked]
  );

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text style={styles.bodyText}>Preparing camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.permission}>
        <Text style={styles.title}>Camera access</Text>
        <Text style={styles.bodyText}>
          Lamma needs camera access to scan vendor, booking, and promo barcodes.
        </Text>
        <Pressable style={styles.primaryButton} onPress={requestPermission}>
          <Text style={styles.primaryText}>Allow camera</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => router.back()}>
          <Text style={styles.secondaryText}>Cancel</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        barcodeScannerSettings={{ barcodeTypes: [...BARCODE_TYPES] }}
        onBarcodeScanned={locked ? undefined : handleScan}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.overlay}>
        <View style={styles.topBar}>
          <Pressable style={styles.closeButton} onPress={() => router.back()}>
            <Text style={styles.closeText}>X</Text>
          </Pressable>
          <Text style={styles.topTitle}>Scan</Text>
          <View style={styles.closeButton} />
        </View>

        <View style={styles.frameWrap}>
          <View style={styles.frame} />
          <Text style={styles.hint}>Place the barcode inside the frame</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#000",
    flex: 1,
  },
  center: {
    alignItems: "center",
    backgroundColor: C.bgPage,
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  permission: {
    backgroundColor: C.bgPage,
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  title: {
    color: C.ink,
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -0.8,
    marginBottom: 12,
  },
  bodyText: {
    color: C.ink2,
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 22,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: C.ink,
    borderRadius: 14,
    height: 52,
    justifyContent: "center",
  },
  primaryText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "800",
  },
  secondaryButton: {
    alignItems: "center",
    height: 52,
    justifyContent: "center",
    marginTop: 8,
  },
  secondaryText: {
    color: C.ink2,
    fontSize: 15,
    fontWeight: "700",
  },
  overlay: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 58,
  },
  topBar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.36)",
    borderRadius: 21,
    height: 42,
    justifyContent: "center",
    width: 42,
  },
  closeText: {
    color: "#fff",
    fontSize: 30,
    lineHeight: 34,
  },
  topTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "800",
  },
  frameWrap: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingBottom: 64,
  },
  frame: {
    borderColor: "#fff",
    borderRadius: 24,
    borderWidth: 3,
    height: 220,
    width: "82%",
  },
  hint: {
    backgroundColor: "rgba(0,0,0,0.48)",
    borderRadius: 18,
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 18,
    overflow: "hidden",
    paddingHorizontal: 16,
    paddingVertical: 9,
    textAlign: "center",
  },
});
