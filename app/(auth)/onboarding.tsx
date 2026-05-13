import { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";
import { C } from "../../src/constants/colors";

const SLIDES = [
  { icon:"🔍", title:"Every car wash\nin Bahrain", sub:"Browse trusted businesses — mobile and shop — in one place." },
  { icon:"📅", title:"Search by service,\ndate and time", sub:"Type what you need. We show available providers instantly." },
  { icon:"⚡", title:"Book in seconds.\nPay on arrival.", sub:"Confirm your slot. The vendor comes to you, or you visit the shop." },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const s = SLIDES[step];
  const next = () => step < 2 ? setStep(step + 1) : router.push("/(auth)/phone");
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}><Text style={styles.icon}>{s.icon}</Text></View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>{s.title}</Text>
        <Text style={styles.sub}>{s.sub}</Text>
      </View>
      <View style={styles.dots}>
        {SLIDES.map((_, i) => <View key={i} style={[styles.dot, { width: i===step?22:7, backgroundColor: i===step?C.ink:C.line }]} />)}
      </View>
      <View style={styles.btns}>
        {step < 2 && <Pressable style={styles.skip} onPress={() => router.push("/(auth)/phone")}><Text style={styles.skipTxt}>Skip</Text></Pressable>}
        <Pressable style={[styles.next, step===2 && {flex:1}]} onPress={next}>
          <Text style={styles.nextTxt}>{step < 2 ? "Next" : "Get Started"}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:C.bgPage, alignItems:"center", justifyContent:"center", paddingHorizontal:28, gap:32 },
  iconWrap: { width:110, height:110, borderRadius:32, backgroundColor:C.surface, borderWidth:1, borderColor:C.line, alignItems:"center", justifyContent:"center" },
  icon: { fontSize:48 },
  textWrap: { alignItems:"center", gap:14 },
  title: { fontSize:28, fontWeight:"800", color:C.ink, letterSpacing:-0.8, textAlign:"center", lineHeight:36 },
  sub: { fontSize:15, color:C.ink2, textAlign:"center", lineHeight:24, maxWidth:300 },
  dots: { flexDirection:"row", gap:6, alignItems:"center" },
  dot: { height:7, borderRadius:20 },
  btns: { flexDirection:"row", gap:10, width:"100%" },
  skip: { flex:1, height:52, borderRadius:14, backgroundColor:C.surface2, alignItems:"center", justifyContent:"center" },
  skipTxt: { fontSize:15, fontWeight:"600", color:C.ink2 },
  next: { flex:2, height:52, borderRadius:14, backgroundColor:C.ink, alignItems:"center", justifyContent:"center" },
  nextTxt: { fontSize:15, fontWeight:"700", color:"#fff" },
});
