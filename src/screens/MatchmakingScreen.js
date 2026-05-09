// src/screens/MatchmakingScreen.js
import React, { useEffect, useState, useRef } from 'react';
import { View, Text, ActivityIndicator, Pressable, StyleSheet, TextInput, Alert } from 'react-native';
import { useGame } from '../context/GameContext';
import { findOnlineMatch } from '../utils/matchmaking';
import { shuffleDeck, dealCards } from '../utils/gameEngine';
import PLAYERS from '../data/players';

export default function MatchmakingScreen() {
  const { state, dispatch } = useGame();
  const [phase, setPhase] = useState('NAME');   // NAME | SEARCHING | FOUND | BOT
  const [myName, setMyName] = useState('');
  const [status, setStatus]  = useState('');
  const [countdown, setCountdown] = useState(15);
  const cancelled = useRef(false);

  async function startSearch() {
    if (!myName.trim()) { Alert.alert('Enter your name first!'); return; }
    cancelled.current = false;
    setPhase('SEARCHING');
    setCountdown(15);

    // Countdown timer
    const timer = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { clearInterval(timer); return 0; }
        return c - 1;
      });
    }, 1000);

    setStatus('🔍 Searching for an opponent...');

    try {
      const result = await findOnlineMatch(myName.trim());
      clearInterval(timer);
      if (cancelled.current) return;

      if (result.bot) {
        setPhase('BOT');
        setStatus('🤖 No players online. A bot will challenge you!');
        setTimeout(() => {
          if (!cancelled.current) {
            const deck = shuffleDeck(PLAYERS);
            const [myHand, botHand] = dealCards(deck, 2);
            dispatch({
              type: 'START_ONLINE',
              myName: myName.trim(),
              opponentName: 'Bot 🤖',
              myHand,
              opponentHand: botHand,
              isBot: true,
              isHost: true,
              roomCode: null,
              myId: 'local',
              opponentId: 'bot',
            });
          }
        }, 2000);
      } else {
        setPhase('FOUND');
        setStatus('✅ Opponent found: ' + result.opponentName + '!');
        setTimeout(() => {
          if (!cancelled.current) {
            dispatch({
              type: 'START_ONLINE',
              myName: myName.trim(),
              opponentName: result.opponentName,
              myHand: result.myHand,
              opponentHand: result.opponentHand,
              isBot: false,
              isHost: result.isHost,
              roomCode: result.roomCode,
              myId: result.myId,
              opponentId: result.opponentId,
            });
          }
        }, 1500);
      }
    } catch (e) {
      clearInterval(timer);
      setPhase('BOT');
      setStatus('⚠️ Connection issue. Playing vs Bot.');
      setTimeout(() => {
        const deck = shuffleDeck(PLAYERS);
        const [myHand, botHand] = dealCards(deck, 2);
        dispatch({
          type: 'START_ONLINE',
          myName: myName.trim(),
          opponentName: 'Bot 🤖',
          myHand,
          opponentHand: botHand,
          isBot: true,
          isHost: true,
          roomCode: null,
          myId: 'local',
          opponentId: 'bot',
        });
      }, 2000);
    }
  }

  function cancel() {
    cancelled.current = true;
    dispatch({ type: 'GO_HOME' });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏏 IPL Trump</Text>

      {phase === 'NAME' && (
        <View style={styles.card}>
          <Text style={styles.label}>Your Name</Text>
          <TextInput
            style={styles.input}
            value={myName}
            onChangeText={setMyName}
            placeholder="Enter your name..."
            placeholderTextColor="#666"
            maxLength={20}
            autoFocus
          />
          <Pressable style={styles.playBtn} onPress={startSearch}>
            <Text style={styles.playBtnText}>⚡ Find Match</Text>
          </Pressable>
          <Pressable style={styles.cancelBtn} onPress={cancel}>
            <Text style={styles.cancelText}>← Back</Text>
          </Pressable>
        </View>
      )}

      {(phase === 'SEARCHING' || phase === 'FOUND' || phase === 'BOT') && (
        <View style={styles.card}>
          {phase === 'SEARCHING' && (
            <>
              <ActivityIndicator size="large" color="#FFD700" style={{ marginBottom: 20 }} />
              <Text style={styles.countdownText}>{countdown}s</Text>
              <Text style={styles.statusText}>{status}</Text>
              <Text style={styles.hintText}>If no player found in {countdown}s, a bot will play!</Text>
            </>
          )}
          {(phase === 'FOUND' || phase === 'BOT') && (
            <>
              <Text style={styles.bigEmoji}>{phase === 'FOUND' ? '🎮' : '🤖'}</Text>
              <Text style={styles.statusText}>{status}</Text>
              <Text style={styles.hintText}>Starting game...</Text>
            </>
          )}
          {phase === 'SEARCHING' && (
            <Pressable style={styles.cancelBtn} onPress={cancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container:     { flex:1, backgroundColor:'#0d0d1a', alignItems:'center', justifyContent:'center', padding:24 },
  title:         { fontSize:36, fontWeight:'900', color:'#FFD700', marginBottom:32 },
  card:          { backgroundColor:'#1a1a2e', borderRadius:20, padding:32, width:'100%', maxWidth:400, alignItems:'center', borderWidth:1, borderColor:'#333' },
  label:         { color:'#aaa', fontSize:14, marginBottom:8, alignSelf:'flex-start' },
  input:         { backgroundColor:'#0d0d1a', color:'#fff', borderWidth:1, borderColor:'#444', borderRadius:12, padding:14, fontSize:16, width:'100%', marginBottom:20 },
  playBtn:       { backgroundColor:'#FFD700', paddingVertical:16, paddingHorizontal:48, borderRadius:16, width:'100%', alignItems:'center', marginBottom:12 },
  playBtnText:   { color:'#000', fontWeight:'900', fontSize:18 },
  cancelBtn:     { marginTop:12, padding:12 },
  cancelText:    { color:'#aaa', fontSize:14 },
  countdownText: { fontSize:48, fontWeight:'900', color:'#FFD700', marginBottom:8 },
  statusText:    { color:'#fff', fontSize:16, fontWeight:'700', textAlign:'center', marginBottom:8 },
  hintText:      { color:'#666', fontSize:13, textAlign:'center' },
  bigEmoji:      { fontSize:64, marginBottom:16 },
});
