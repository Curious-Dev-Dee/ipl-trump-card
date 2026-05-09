// src/components/PlayerCard.js
import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';

const TEAM_COLORS = {
  SRH:'#F26522', DC:'#004C93', GT:'#1C1C6B', PBKS:'#ED1B24',
  RR:'#254AA5',  MI:'#005DA0', CSK:'#F9CD05', RCB:'#EC1C24',
  KKR:'#3A225D', LSG:'#A4C8E1',
};
const ROLE_LABEL = { BAT:'🏏 Batter', BOWL:'🎯 Bowler', AR:'⭐ All-Rounder' };

function StatRow({ label, value, highlight }) {
  return (
    <View style={[styles.statRow, highlight && styles.highlightRow]}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, highlight && styles.highlightValue]}>{value ?? '—'}</Text>
    </View>
  );
}

export default function PlayerCard({ card, onSelectStat, selectedStat, isActive, revealed, disabled }) {
  if (!card) return null;
  const teamColor = TEAM_COLORS[card.team] || '#333';
  const b = card.batting;
  const w = card.bowling;
  const f = card.fielding;

  return (
    <View style={[styles.card, { borderColor: teamColor }, isActive && styles.activeCard]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: teamColor }]}>
        <Text style={styles.teamTag}>{card.team}</Text>
        <Text style={styles.roleTag}>{ROLE_LABEL[card.role]}</Text>
      </View>

      {/* Photo */}
      <View style={styles.photoContainer}>
        {card.photo
          ? <Image source={{ uri: card.photo }} style={styles.photo} />
          : <View style={[styles.photoPlaceholder, { backgroundColor: teamColor + '33' }]}>
              <Text style={styles.photoInitial}>{card.name[0]}</Text>
            </View>}
      </View>

      {/* Name */}
      <Text style={styles.playerName} numberOfLines={2}>{card.name}</Text>

      {/* Stats — only shown when revealed */}
      {revealed && (
        <View style={styles.statsContainer}>
          {b && <>
            <StatRow label="Runs"       value={b.runs}                     highlight={selectedStat==='runs'} />
            <StatRow label="Avg"        value={b.avg?.toFixed(2)}          highlight={selectedStat==='avg'} />
            <StatRow label="SR"         value={b.sr?.toFixed(2)}           highlight={selectedStat==='sr'} />
            <StatRow label="100s"       value={b.hundreds}                 highlight={selectedStat==='hundreds'} />
            <StatRow label="50s"        value={b.fifties}                  highlight={selectedStat==='fifties'} />
            <StatRow label="4s"         value={b.fours}                    highlight={selectedStat==='fours'} />
            <StatRow label="6s"         value={b.sixes}                    highlight={selectedStat==='sixes'} />
          </>}
          {w && <>
            <StatRow label="Wickets"    value={w.wickets}                  highlight={selectedStat==='wickets'} />
            <StatRow label="Economy"    value={w.economy?.toFixed(2)}      highlight={selectedStat==='economy'} />
            <StatRow label="Bowl Avg"   value={w.bowling_avg?.toFixed(2)}  highlight={selectedStat==='bowling_avg'} />
          </>}
          {f && <>
            <StatRow label="Catches"    value={f.catches}                  highlight={selectedStat==='catches'} />
            <StatRow label="Stumpings"  value={f.stumpings}                highlight={selectedStat==='stumpings'} />
            <StatRow label="Run Outs"   value={f.runouts}                  highlight={selectedStat==='runouts'} />
          </>}
          <StatRow   label="MoM"        value={card.motm}                  highlight={selectedStat==='motm'} />
        </View>
      )}

      {/* Stat selector (only for active player) */}
      {isActive && revealed && !disabled && (
        <StatSelector card={card} selected={selectedStat} onSelect={onSelectStat} />
      )}
    </View>
  );
}

function StatSelector({ card, selected, onSelect }) {
  const { getAvailableStats } = require('../utils/gameEngine');
  const stats = getAvailableStats(card);
  return (
    <View style={styles.selectorContainer}>
      <Text style={styles.selectorTitle}>Pick your stat →</Text>
      <View style={styles.selectorGrid}>
        {stats.map(s => (
          <Pressable
            key={s.key}
            style={[styles.statChip, selected===s.key && styles.selectedChip]}
            onPress={() => onSelect(s.key)}
          >
            <Text style={[styles.chipText, selected===s.key && styles.selectedChipText]}>{s.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card:              { width:220, borderRadius:16, borderWidth:3, backgroundColor:'#1a1a2e', margin:8, overflow:'hidden', shadowColor:'#000', shadowOpacity:0.5, shadowRadius:10, elevation:8 },
  activeCard:        { shadowColor:'#FFD700', shadowOpacity:1, shadowRadius:20, elevation:16 },
  header:            { flexDirection:'row', justifyContent:'space-between', paddingHorizontal:12, paddingVertical:6 },
  teamTag:           { color:'#fff', fontWeight:'900', fontSize:14 },
  roleTag:           { color:'#fff', fontSize:11 },
  photoContainer:    { alignItems:'center', marginVertical:10 },
  photo:             { width:100, height:100, borderRadius:50, borderWidth:2, borderColor:'#FFD700' },
  photoPlaceholder:  { width:100, height:100, borderRadius:50, alignItems:'center', justifyContent:'center' },
  photoInitial:      { fontSize:40, fontWeight:'900', color:'#FFD700' },
  playerName:        { color:'#FFD700', fontSize:14, fontWeight:'800', textAlign:'center', paddingHorizontal:8, marginBottom:6 },
  statsContainer:    { paddingHorizontal:10, marginBottom:4 },
  statRow:           { flexDirection:'row', justifyContent:'space-between', paddingVertical:3, borderBottomWidth:1, borderBottomColor:'#ffffff11' },
  highlightRow:      { backgroundColor:'#FFD70033', borderRadius:4 },
  statLabel:         { color:'#aaa', fontSize:11 },
  statValue:         { color:'#fff', fontSize:12, fontWeight:'700' },
  highlightValue:    { color:'#FFD700' },
  selectorContainer: { padding:8, borderTopWidth:1, borderTopColor:'#333' },
  selectorTitle:     { color:'#FFD700', fontSize:11, marginBottom:4, textAlign:'center' },
  selectorGrid:      { flexDirection:'row', flexWrap:'wrap', justifyContent:'center' },
  statChip:          { paddingHorizontal:8, paddingVertical:4, borderRadius:12, borderWidth:1, borderColor:'#555', margin:3, backgroundColor:'#333' },
  selectedChip:      { backgroundColor:'#FFD700', borderColor:'#FFD700' },
  chipText:          { color:'#ccc', fontSize:10 },
  selectedChipText:  { color:'#000', fontWeight:'900' },
});
