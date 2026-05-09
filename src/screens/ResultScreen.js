// src/screens/ResultScreen.js
import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useGame } from '../context/GameContext';

export default function ResultScreen() {
  const { state, dispatch } = useGame();
  const { players, winner } = state;
  const sorted = [...players].sort((a, b) => b.hand.length - a.hand.length);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.trophy}>🏆</Text>
      <Text style={styles.winnerText}>{winner}</Text>
      <Text style={styles.winnerSub}>Wins the Match!</Text>

      <View style={styles.leaderboard}>
        <Text style={styles.lbTitle}>Final Standings</Text>
        {sorted.map((p, i) => (
          <View key={p.name} style={[styles.lbRow, i===0 && styles.lbFirst]}>
            <Text style={styles.lbRank}>{i===0?'🥇':i===1?'🥈':i===2?'🥉':`#${i+1}`}</Text>
            <Text style={styles.lbName}>{p.name}</Text>
            <Text style={styles.lbCards}>{p.hand.length} cards</Text>
          </View>
        ))}
      </View>

      <Pressable style={styles.homeBtn} onPress={() => dispatch({ type:'GO_HOME' })}>
        <Text style={styles.homeBtnText}>🏠 Back to Home</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:   { backgroundColor:'#0d0d1a', flexGrow:1, alignItems:'center', padding:32, paddingTop:80 },
  trophy:      { fontSize:80 },
  winnerText:  { fontSize:36, fontWeight:'900', color:'#FFD700', marginTop:16 },
  winnerSub:   { fontSize:18, color:'#aaa', marginBottom:40 },
  leaderboard: { width:'100%', backgroundColor:'#1a1a2e', borderRadius:16, padding:20, marginBottom:32 },
  lbTitle:     { color:'#FFD700', fontWeight:'800', fontSize:16, marginBottom:12, textAlign:'center' },
  lbRow:       { flexDirection:'row', alignItems:'center', paddingVertical:10, borderBottomWidth:1, borderBottomColor:'#333' },
  lbFirst:     { backgroundColor:'#FFD70011', borderRadius:8 },
  lbRank:      { width:36, fontSize:20, textAlign:'center' },
  lbName:      { flex:1, color:'#fff', fontWeight:'700', fontSize:15 },
  lbCards:     { color:'#aaa', fontSize:13 },
  homeBtn:     { backgroundColor:'#FFD700', paddingVertical:16, paddingHorizontal:48, borderRadius:16 },
  homeBtnText: { color:'#000', fontWeight:'900', fontSize:17 },
});
