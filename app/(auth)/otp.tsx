import { useState, useRef } from "react";
import { View, Text, StyleSheet, Pressable, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { C } from "../../src/constants/colors";

export default function OtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const [otp, setOtp] = useState(["","","","","",""]);
  const refs = useRef<(TextInput|null)[]>([]);
  const update = (val: string, i: number) => {
    const n = [...otp]; n[i] = val; setOtp(n);
    if (val && i < 5) refs.current[i+1]?.focus();
    if (!val && i > 0) refs.current[i-1]?.focus();
  };
  const done = otp.every(d => d !== "");
  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS==="ios"?"padding":"height"}>
      <View style={styles.inner}>
        <Text style={styles.title}>Enter the code</Text>
        <Text style={styles.sub}>Sent to +973 {phone}</Text>
        <View style={styles.row}>
          {otp.map((d, i) => (
            <TextInput key={i} ref={el => { refs.current[i] = el; }} style={[styles.box, d && styles.boxFilled]} value={d} onChangeText={v => update(v.slice(-1), i)} keyboardType="number-pad" maxLength={1} textAlign="center" />
          ))}
        </View>
        <Pressable style={[styles.btn, !done && styles.btnOff]} onPress={() => done && router.replace("/(tabs)/home")} disabled={!done}>
          <Text style={styles.btnTxt}>Continue</Text>
        </Pressable>
        <Text style={styles.resend}>Resend in <Text style={{ color:C.blue, fontWeight:"600" }}>24s</Text></Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:C.bgPage },
  inner: { flex:1, padding:24, paddingTop:80 },
  title: { fontSize:30, fontWeight:"800", color:C.ink, letterSpacing:-1, marginBottom:10 },
  sub: { fontSize:15, color:C.ink2, marginBottom:36 },
  row: { flexDirection:"row", gap:10, marginBottom:28 },
  box: { flex:1, height:58, backgroundColor:C.surface, borderWidth:1.5, borderColor:C.line, borderRadius:13, fontSize:22, fontWeight:"700", color:C.ink },
  boxFilled: { borderColor:C.ink },
  btn: { height:52, borderRadius:14, backgroundColor:C.ink, alignItems:"center", justifyContent:"center" },
  btnOff: { backgroundColor:C.surface3 },
  btnTxt: { fontSize:15, fontWeight:"700", color:"#fff" },
  resend: { textAlign:"center", marginTop:18, fontSize:14, color:C.ink3 },
});
