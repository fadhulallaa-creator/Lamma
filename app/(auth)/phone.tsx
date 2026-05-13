import { useState } from "react";
import { View, Text, StyleSheet, Pressable, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { router } from "expo-router";
import { C } from "../../src/constants/colors";

export default function PhoneScreen() {
  const [phone, setPhone] = useState("");
  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS==="ios"?"padding":"height"}>
      <View style={styles.inner}>
        <Text style={styles.title}>{"Your phone\nnumber"}</Text>
        <Text style={styles.sub}>We'll send a verification code via SMS.</Text>
        <View style={styles.row}>
          <View style={styles.code}><Text style={styles.flag}>🇧🇭</Text><Text style={styles.codeTxt}>+973</Text></View>
          <TextInput style={styles.input} placeholder="33 12 34 56" placeholderTextColor={C.ink3} keyboardType="phone-pad" value={phone} onChangeText={setPhone} maxLength={8} />
        </View>
        <Pressable style={[styles.btn, phone.length<8 && styles.btnOff]} onPress={() => phone.length>=8 && router.push({ pathname:"/(auth)/otp", params:{ phone } })} disabled={phone.length<8}>
          <Text style={styles.btnTxt}>Continue</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:C.bgPage },
  inner: { flex:1, padding:24, paddingTop:80 },
  title: { fontSize:30, fontWeight:"800", color:C.ink, letterSpacing:-1, lineHeight:38, marginBottom:10 },
  sub: { fontSize:15, color:C.ink2, marginBottom:36 },
  row: { flexDirection:"row", gap:10, marginBottom:24 },
  code: { height:52, backgroundColor:C.surface, borderWidth:1, borderColor:C.line, borderRadius:13, paddingHorizontal:14, flexDirection:"row", alignItems:"center", gap:6 },
  flag: { fontSize:18 },
  codeTxt: { fontSize:15, fontWeight:"600", color:C.ink },
  input: { flex:1, height:52, backgroundColor:C.surface, borderWidth:1, borderColor:C.line, borderRadius:13, paddingHorizontal:16, fontSize:16, color:C.ink },
  btn: { height:52, borderRadius:14, backgroundColor:C.ink, alignItems:"center", justifyContent:"center" },
  btnOff: { backgroundColor:C.surface3 },
  btnTxt: { fontSize:15, fontWeight:"700", color:"#fff" },
});
