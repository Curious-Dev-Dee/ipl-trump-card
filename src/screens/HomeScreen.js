// src/screens/HomeScreen.js
import React, { useState } from 'react';
import { View, Text, Pressable, TextInput, StyleSheet, ScrollView, Alert } from 'react-native';
import { useGame } from '../context/GameContext';

export default function HomeScreen() {
  const { dispatch } = useGame();
  const [localMode, setLocalMode] = useState(null);
  const [names, setNames]         = useState([]);

  function handleLocal(mode) {
    const n = mode === '3p' ? 3 : 4;
    setLocalMode(mode);
    setNames(Array.from({ length: n }, (_, i) => i===0 ? 'You' : `Player ${i+1}`));
  }

  function startLocal() {
    const filled = names.every(n => n.trim().length > 0);
    if (!filled) { Alert.alert('Enter all player names'); return; }
    dispatch({ type:'START_LOCAL', mode: localMode, names: names.map(n => n.trim()) });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🏏 IPL Trump</Text>
      <Text style={styles.subtitle}>IPL 2026 Card Battle</Text>

      {/* Online 1v1 — primary action */}
      {!localMode && (
        <>
          <Pressable style={styles.onlineBtn} onPress={() => dispatch({ type:'GO_MATCHMAKING' })}>
            <Text style={styles.onlineBtnTitle}>⚡ Play 1v1 Online</Text>
            <Text style={styles.onlineBtnSub}>Match with a real player — or fight a bot!</Text>
          </Pressable>

          <Text style={styles.orText}>— or play locally —</Text>

          <View style={styles.localRow}>
            {['3p','4p'].map(m => (
              <Pressable key={m} style={styles.localBtn} onPress={() => handleLocal(m)}>
                <Text style={styles.localBtnText}>{m==='3p'?'3 Players':'4 Players'}</Text>
              </Pressable>
            ))}
          </View>
        </>
      )}

      {localMode && (
        <View style={styles.namesContainer}>
          <Text style={styles.sectionTitle}>Player Names</Text>
          {names.map((n, i) => (
            <TextInput
              key={i}
              style={styles.input}
              value={n}
              onChangeText={v => { const arr=[...names]; arr[i]=v; setNames(arr); }}
              placeholder={`Player ${i+1}`}
              placeholderTextColor="#666"
            />
          ))}
          <Pressable style={styles.startBtn} onPress={startLocal}>
            <Text style={styles.startBtnText}>⚡ Start Game</Text>
          </Pressable>
          <Pressable style={styles.backBtn} onPress={() => setLocalMode(null)}>
            <Text style={styles.backBtnText}>← Back</Text>
          </Pressable>
        </View>
      )}

      <View style={styles.rulesBox}>
        <Text style={styles.rulesTitle}>How to Play</Text>
        <Text style={styles.rulesText}>{'• Each player gets equal cards from a 52-card IPL deck\n• Active player reveals their top card & picks a stat\n• Highest stat wins all played cards\n• Tie? Cards pool & next round decides all\n• Collect all 52 cards to win!'}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:      { backgroundColor:'#0d0d1a', flexGrow:1, alignItems:'center', padding:24, paddingTop:60 },
  title:          { fontSize:42, fontWeight:'900', color:'#FFD700', letterSpacing:2 },
  subtitle:       { fontSize:16, color:'#aaa', marginBottom:32 },
  onlineBtn:      { backgroundColor:'#FFD700', borderRadius:20, padding:24, width:'100%', alignItems:'center', marginBottom:20 },
  onlineBtnTitle: { color:'#000', fontWeight:'900', fontSize:22 },
  onlineBtnSub:   { color:'#333', fontSize:13, marginTop:4 },
  orText:         { color:'#555', marginVertical:16, fontSize:13 },
  localRow:       { flexDirection:'row', gap:12, marginBottom:24 },
  localBtn:       { flex:1, backgroundColor:'#1a1a2e', borderRadius:14, borderWidth:2, borderColor:'#444', padding:16, alignItems:'center' },
  localBtnText:   { color:'#aaa', fontWeight:'700', fontSize:15 },
  sectionTitle:   { color:'#FFD700', fontWeight:'800', fontSize:16, marginBottom:12, alignSelf:'flex-start' },
  namesContainer: { width:'100%' },
  input:          { backgroundColor:'#1a1a2e', color:'#fff', borderWidth:1, borderColor:'#444', borderRadius:10, padding:12, marginBottom:10, fontSize:15 },
  startBtn:       { backgroundColor:'#FFD700', paddingVertical:16, borderRadius:16, marginTop:8, alignItems:'center' },
  startBtnText:   { color:'#000', fontWeight:'900', fontSize:18 },
  backBtn:        { padding:12, alignItems:'center', marginTop:4 },
  backBtnText:    { color:'#aaa', fontSize:14 },
  rulesBox:       { marginTop:40, backgroundColor:'#1a1a2e', borderRadius:16, padding:20, width:'100%' },
  rulesTitle:     { color:'#FFD700', fontWeight:'800', fontSize:15, marginBottom:8 },
  rulesText:      { color:'#ccc', lineHeight:22, fontSize:13 },
});
