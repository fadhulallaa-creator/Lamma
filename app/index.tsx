import { Redirect } from "expo-router";
import { useAuthStore } from "../src/stores/auth.store";
import { View, ActivityIndicator } from "react-native";

export default function Index() {
  const { isAuthenticated, isLoading } = useAuthStore();
  if (isLoading) return <View style={{ flex:1, backgroundColor:"#1A1A1A", alignItems:"center", justifyContent:"center" }}><ActivityIndicator color="#2563EB" /></View>;
  return <Redirect href={isAuthenticated ? "/(tabs)/home" : "/(auth)/onboarding"} />;
}
