import { Stack } from "expo-router";
import { useEffect } from "react";
import { initAuthListener } from "../src/stores/auth.store";

export default function RootLayout() {
  useEffect(() => initAuthListener(), []);
  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="index" options={{ headerShown: false }} />
    </Stack>
  );
}
