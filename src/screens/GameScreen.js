// src/screens/GameScreen.js
import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Alert } from 'react-native';
import { useGame } from '../context/GameContext';
import PlayerCard from '../components/PlayerCard';

export default function GameScreen() {
  const { state, dispatch } = useGame();
  const { players, currentTurn, tiePool, roundLog } = state;
  const [selectedStat, setSelectedStat] = useState(null);
  const [roundPlayed, setRoundPlayed]   = useState(false);

  const activePlayers = players.filter(p => p.active && p.hand.length > 0);
  const currentPlayer = players[currentTurn];
  const lastLog = roundLog[roundLog.length - 1];

  function playRound() {
    if (!selectedStat) { Alert.alert('Pick a stat first!'); return; }
    dispatch({ type:'PLAY_STAT', statKey: selectedStat });
    setSelectedStat(null);
    setRoundPlayed(true);
    setTimeout(() => setRoundPlayed(false), 100);
  }

  return (
    <View style={styles.container}>
      {/* Scoreboard */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scoreboard}>
        {players.map((p, i) => (
          <View key={p.name} style={[styles.scoreCard, i===currentTurn && styles.activeScoreCard, !p.active && styles.eliminated]}>
            <Text style={styles.scoreName} numberOfLines={1}>{p.name}</Text>
            <Text style={styles.scoreCards}>🃏 {p.hand.length}</Text>
          </View>
        ))}
        {tiePool.length > 0 && (
          <View style={[styles.scoreCard, { borderColor:'#ff6b6b' }]}>
            <Text style={styles.scoreName}>TIE POOL</Text>
            <Text style={styles.scoreCards}>🃏 {tiePool.length}</Text>
          </View>
        )}
      </ScrollView>

      {/* Active player's card */}
      <ScrollView contentContainerStyle={styles.cardsArea} horizontal showsHorizontalScrollIndicator={false}>
        {activePlayers.map((p, i) => {
          const isActive = p.name === currentPlayer?.name;
          return (
            <PlayerCard
              key={p.name}
              card={p.hand[0]}
              isActive={isActive}
              revealed={true}
              selectedStat={isActive ? selectedStat : null}
              onSelectStat={isActive ? setSelectedStat : null}
              disabled={roundPlayed}
            />
          );
        })}
      </ScrollView>

      {/* Last round result */}
      {lastLog && (
        <View style={styles.resultBanner}>
          <Text style={styles.resultText}>
            {lastLog.tied
              ? `🤝 TIE on ${lastLog.statKey.toUpperCase()}! Pool grows to ${tiePool.length} cards`
              : `🏆 ${lastLog.values.sort((a,b)=>b.value-a.value)[0]?.name} wins on ${lastLog.statKey.toUpperCase()}!`}
          </Text>
        </View>
      )}

      {/* Action */}
      <View style={styles.actionBar}>
        <Text style={styles.turnText}>
          {currentPlayer?.name}'s turn • {currentPlayer?.hand.length} cards left
        </Text>
        <Pressable
          style={[styles.playBtn, !selectedStat && styles.disabledBtn]}
          onPress={playRound}
          disabled={!selectedStat}
        >
          <Text style={styles.playBtnText}>⚡ Battle!</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:       { flex:1, backgroundColor:'#0d0d1a' },
  scoreboard:      { maxHeight:70, paddingHorizontal:12, paddingTop:10 },
  scoreCard:       { backgroundColor:'#1a1a2e', borderRadius:10, borderWidth:2, borderColor:'#444', padding:8, marginRight:8, minWidth:80, alignItems:'center' },
  activeScoreCard: { borderColor:'#FFD700' },
  eliminated:      { opacity:0.4 },
  scoreName:       { color:'#ccc', fontSize:11, fontWeight:'700' },
  scoreCards:      { color:'#FFD700', fontSize:13, fontWeight:'900' },
  cardsArea:       { padding:10, flexGrow:1, alignItems:'center' },
  resultBanner:    { backgroundColor:'#1a1a2e', marginHorizontal:12, marginBottom:8, padding:10, borderRadius:10, borderWidth:1, borderColor:'#FFD70055' },
  resultText:      { color:'#FFD700', textAlign:'center', fontSize:13, fontWeight:'700' },
  actionBar:       { padding:16, borderTopWidth:1, borderTopColor:'#333', alignItems:'center', gap:8 },
  turnText:        { color:'#aaa', fontSize:13 },
  playBtn:         { backgroundColor:'#FFD700', paddingVertical:14, paddingHorizontal:48, borderRadius:16 },
  disabledBtn:     { backgroundColor:'#555' },
  playBtnText:     { color:'#000', fontWeight:'900', fontSize:17 },
});
