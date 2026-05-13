import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from "react-native";
import { C } from "../../src/constants/colors";

const VENDORS = [
  { id:"1", name:"Spark Mobile Wash", area:"Manama", rating:"4.8", reviews:"312", next:"Today, 5:00 PM", emoji:"🚿", bg:"#EFF6FF", open:true, instant:true, modes:["mobile"] },
  { id:"2", name:"Crystal Car Care", area:"Seef", rating:"4.9", reviews:"541", next:"Today, 7:00 PM", emoji:"💎", bg:"#F5F3FF", open:true, instant:false, modes:["shop"] },
  { id:"3", name:"AutoGlow Bahrain", area:"Riffa", rating:"4.7", reviews:"198", next:"Tomorrow, 7:00 PM", emoji:"✨", bg:"#FFFBEB", open:false, instant:true, modes:["mobile","shop"] },
  { id:"4", name:"QuickShine Wash", area:"Juffair", rating:"4.6", reviews:"423", next:"Today, 6:00 PM", emoji:"⚡", bg:"#F0FDF4", open:true, instant:true, modes:["mobile"] },
  { id:"5", name:"Premium Detail BH", area:"Saar", rating:"5.0", reviews:"87", next:"Tomorrow, 7:00 PM", emoji:"🏆", bg:"#FFF1F2", open:false, instant:false, modes:["mobile","shop"] },
];

const CATS = [
  {id:"exterior",icon:"💧",label:"Exterior"},
  {id:"full",icon:"🚗",label:"Full wash"},
  {id:"interior",icon:"🪑",label:"Interior"},
  {id:"polish",icon:"✨",label:"Polish"},
  {id:"detail",icon:"🔬",label:"Detailing"},
  {id:"ceramic",icon:"🛡",label:"Ceramic"},
];

function VCard({ v }: { v: typeof VENDORS[0] }) {
  return (
    <Pressable style={styles.card}>
      <View style={[styles.photo, { backgroundColor: v.bg }]}>
        <Text style={styles.emoji}>{v.emoji}</Text>
        <View style={styles.photoLabel}><Text style={styles.photoLabelTxt}>PHOTO</Text></View>
        {!v.open && <View style={styles.closed}><Text style={styles.closedTxt}>Closed</Text></View>}
      </View>
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.name}>{v.name}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.rating}>{v.rating}</Text>
            <Text style={styles.reviews}>({v.reviews})</Text>
          </View>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.area}>{v.area}</Text>
          {v.modes.map(m => <View key={m} style={styles.modeTag}><Text style={styles.modeTagTxt}>{m==="mobile"?"📍 Mobile":"🏪 Shop"}</Text></View>)}
        </View>
        <View style={styles.footer}>
          <Text style={styles.next}>{v.next}</Text>
          <Pressable style={styles.bookBtn}><Text style={styles.bookTxt}>Book</Text></Pressable>
        </View>
      </View>
    </Pressable>
  );
}

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.location}>📍 Manama, Bahrain</Text>
            <Text style={styles.greeting}>Hi, Ahmed</Text>
          </View>
          <View style={styles.avatar}><Text style={styles.avatarTxt}>A</Text></View>
        </View>
        <View style={styles.searchWrap}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput style={styles.searchInput} placeholder="Search service, vendor or area" placeholderTextColor={C.ink3} />
          </View>
        </View>
        <Text style={styles.sectionLabel}>SERVICES</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
          {CATS.map(c => (
            <Pressable key={c.id} style={styles.catItem}>
              <View style={styles.catIcon}><Text style={styles.catEmoji}>{c.icon}</Text></View>
              <Text style={styles.catLabel}>{c.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {["Available today","Mobile","Shop","Open now","Top rated"].map(f => (
            <Pressable key={f} style={styles.chip}><Text style={styles.chipTxt}>{f}</Text></Pressable>
          ))}
        </ScrollView>
        <Text style={styles.sectionLabel}>ALL PROVIDERS</Text>
        <View style={styles.list}>
          {VENDORS.map(v => <VCard key={v.id} v={v} />)}
        </View>
        <View style={{ height:20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:C.bgPage },
  header: { flexDirection:"row", justifyContent:"space-between", alignItems:"center", paddingHorizontal:22, paddingTop:60, paddingBottom:16 },
  location: { fontSize:12, color:C.ink3, fontWeight:"500", marginBottom:4 },
  greeting: { fontSize:24, fontWeight:"800", color:C.ink, letterSpacing:-0.8 },
  avatar: { width:42, height:42, borderRadius:21, backgroundColor:C.blue, alignItems:"center", justifyContent:"center" },
  avatarTxt: { color:"#fff", fontWeight:"700", fontSize:16 },
  searchWrap: { paddingHorizontal:22, marginBottom:20 },
  searchBar: { height:48, backgroundColor:C.surface, borderRadius:13, borderWidth:1, borderColor:C.line, flexDirection:"row", alignItems:"center", paddingHorizontal:14, gap:10 },
  searchIcon: { fontSize:16 },
  searchInput: { flex:1, fontSize:14, color:C.ink },
  sectionLabel: { fontSize:11, fontWeight:"600", color:C.ink3, letterSpacing:0.8, paddingHorizontal:22, marginBottom:10 },
  catRow: { paddingHorizontal:22, gap:12, paddingBottom:18 },
  catItem: { alignItems:"center", gap:6 },
  catIcon: { width:58, height:58, borderRadius:15, backgroundColor:C.surface, borderWidth:1, borderColor:C.line, alignItems:"center", justifyContent:"center" },
  catEmoji: { fontSize:22 },
  catLabel: { fontSize:10.5, fontWeight:"600", color:C.ink2, maxWidth:58, textAlign:"center" },
  filterRow: { paddingHorizontal:22, gap:8, paddingBottom:18 },
  chip: { height:32, paddingHorizontal:14, backgroundColor:C.surface, borderRadius:18, borderWidth:1, borderColor:C.line, alignItems:"center", justifyContent:"center" },
  chipTxt: { fontSize:12, fontWeight:"600", color:C.ink2 },
  list: { paddingHorizontal:22, gap:12 },
  card: { backgroundColor:C.surface, borderRadius:18, borderWidth:1, borderColor:C.line, overflow:"hidden" },
  photo: { height:148, alignItems:"center", justifyContent:"center" },
  emoji: { fontSize:52, opacity:0.6 },
  photoLabel: { position:"absolute", bottom:8, right:8, backgroundColor:"rgba(255,255,255,0.8)", paddingHorizontal:7, paddingVertical:2, borderRadius:4 },
  photoLabelTxt: { fontSize:9, fontWeight:"600", color:C.ink3, letterSpacing:0.5 },
  closed: { position:"absolute", top:0, left:0, right:0, bottom:0, backgroundColor:"rgba(26,26,26,0.35)", alignItems:"center", justifyContent:"center" },
  closedTxt: { color:"#fff", fontWeight:"700", fontSize:13, backgroundColor:"rgba(0,0,0,0.5)", paddingHorizontal:14, paddingVertical:5, borderRadius:20 },
  body: { padding:14 },
  row: { flexDirection:"row", alignItems:"flex-start", marginBottom:6 },
  name: { flex:1, fontSize:15.5, fontWeight:"700", color:C.ink, letterSpacing:-0.3 },
  ratingRow: { flexDirection:"row", alignItems:"center", gap:3 },
  star: { color:"#FACC15", fontSize:13 },
  rating: { fontWeight:"700", fontSize:13, color:C.ink },
  reviews: { fontSize:12, color:C.ink3 },
  metaRow: { flexDirection:"row", alignItems:"center", gap:8, marginBottom:12 },
  area: { fontSize:12, color:C.ink2 },
  modeTag: { backgroundColor:C.surface2, paddingHorizontal:8, paddingVertical:3, borderRadius:6 },
  modeTagTxt: { fontSize:10.5, fontWeight:"500", color:C.ink2 },
  footer: { flexDirection:"row", justifyContent:"space-between", alignItems:"center" },
  next: { fontSize:11.5, color:C.green, fontWeight:"600" },
  bookBtn: { backgroundColor:C.ink, paddingHorizontal:18, paddingVertical:8, borderRadius:10 },
  bookTxt: { color:"#fff", fontWeight:"700", fontSize:13 },
});
