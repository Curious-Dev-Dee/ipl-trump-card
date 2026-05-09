// src/screens/OnlineGameScreen.js
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Alert } from 'react-native';
import { useGame } from '../context/GameContext';
import PlayerCard from '../components/PlayerCard';
import { compareCards } from '../utils/gameEngine';
import { getBotMove } from '../utils/botEngine';
import { supabase } from '../utils/supabase';

export default function OnlineGameScreen() {
  const { state, dispatch } = useGame();
  const { myName, opponentName, myHand, opponentHand, isBot, isHost,
          roomCode, myId, opponentId } = state.onlineGame;

  const [myCards, setMyCards]       = useState(myHand);
  const [oppCards, setOppCards]     = useState(opponentHand);
  const [selectedStat, setStat]     = useState(null);
  const [phase, setPhase]           = useState('MY_TURN'); // MY_TURN | WAITING | RESULT | DONE
  const [lastResult, setLastResult] = useState(null);
  const [tiePool, setTiePool]       = useState([]);
  const [isMyTurn, setIsMyTurn]     = useState(true); // host goes first
  const channelRef = useRef(null);

  // ── Subscribe to opponent moves (online only) ──────────────────────────────
  useEffect(() => {
    if (isBot) return;
    const channel = supabase
      .channel('game-' + roomCode)
      .on('broadcast', { event: 'move' }, ({ payload }) => {
        if (payload.playerId !== myId) {
          resolveRound(payload.statKey, false); // false = opponent played
        }
      })
      .subscribe();
    channelRef.current = channel;
    return () => channel.unsubscribe();
  }, [roomCode, myCards, oppCards, tiePool]);

  // ── Play my move ───────────────────────────────────────────────────────────
  async function playMyMove() {
    if (!selectedStat) { Alert.alert('Pick a stat first!'); return; }
    if (!isMyTurn)     { Alert.alert("It's not your turn!"); return; }

    if (!isBot) {
      // Broadcast move to opponent
      await supabase.channel('game-' + roomCode).send({
        type: 'broadcast', event: 'move',
        payload: { playerId: myId, statKey: selectedStat },
      });
    }

    resolveRound(selectedStat, true); // true = I played
    setStat(null);

    if (isBot) {
      // Bot responds after short delay
      setPhase('WAITING');
      const botStat = await getBotMove(oppCards[0]);
      resolveRound(botStat, false);
    }
  }

  // ── Resolve one round ──────────────────────────────────────────────────────
  function resolveRound(statKey, iMoved) {
    const myCard  = myCards[0];
    const oppCard = oppCards[0];
    if (!myCard || !oppCard) return;

    const { winners, tied, values } = compareCards([myCard, oppCard], statKey);
    const pool = [...tiePool, myCard, oppCard];
    const newMyCards  = myCards.slice(1);
    const newOppCards = oppCards.slice(1);

    const result = {
      statKey,
      myVal:  values[0],
      oppVal: values[1],
      tied,
      iWon:   !tied && winners.includes(0),
      oppWon: !tied && winners.includes(1),
    };
    setLastResult(result);

    if (tied) {
      setTiePool(pool);
      setMyCards(newMyCards);
      setOppCards(newOppCards);
      setPhase('MY_TURN'); // whoever's turn: play again for the pool
    } else if (winners.includes(0)) {
      // I win this round
      setMyCards([...newMyCards, ...pool]);
      setOppCards(newOppCards);
      setTiePool([]);
      setIsMyTurn(true);
      setPhase(newOppCards.length === 0 ? 'DONE' : 'MY_TURN');
    } else {
      // Opponent wins this round
      setMyCards(newMyCards);
      setOppCards([...newOppCards, ...pool]);
      setTiePool([]);
      setIsMyTurn(false);
      setPhase(newMyCards.length === 0 ? 'DONE' : 'WAITING');
    }
  }

  // ── Game over ──────────────────────────────────────────────────────────────
  if (phase === 'DONE' || myCards.length === 0 || oppCards.length === 0) {
    const iWon = myCards.length > oppCards.length;
    return (
      <View style={styles.doneContainer}>
        <Text style={styles.doneEmoji}>{iWon ? '🏆' : '💀'}</Text>
        <Text style={styles.doneTitle}>{iWon ? 'You Win!' : 'You Lost!'}</Text>
        <Text style={styles.doneSub}>
          {iWon
            ? `You collected all cards! ${opponentName} has been eliminated.`
            : `${opponentName} dominated the deck.`}
        </Text>
        <Text style={styles.doneScore}>Your cards: {myCards.length} | {opponentName}: {oppCards.length}</Text>
        <Pressable style={styles.homeBtn} onPress={() => dispatch({ type:'GO_HOME' })}>
          <Text style={styles.homeBtnText}>🏠 Back to Home</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreName}>{myName}</Text>
          <Text style={styles.scoreCount}>🃏 {myCards.length}</Text>
        </View>
        <Text style={styles.vs}>VS</Text>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreName}>{opponentName}</Text>
          <Text style={styles.scoreCount}>🃏 {oppCards.length}</Text>
        </View>
      </View>

      {tiePool.length > 0 && (
        <View style={styles.tieBanner}>
          <Text style={styles.tieText}>🤝 TIE! Pool: {tiePool.length} cards at stake</Text>
        </View>
      )}

      {/* Last result */}
      {lastResult && (
        <View style={[styles.resultBanner,
          lastResult.tied ? styles.tiedBanner :
          lastResult.iWon ? styles.wonBanner : styles.lostBanner]}>
          <Text style={styles.resultText}>
            {lastResult.tied
              ? `🤝 TIE on ${lastResult.statKey.toUpperCase()} (${lastResult.myVal} vs ${lastResult.myVal})`
              : lastResult.iWon
                ? `✅ You won! ${lastResult.statKey.toUpperCase()}: ${lastResult.myVal} > ${lastResult.oppVal}`
                : `❌ ${opponentName} won. ${lastResult.statKey.toUpperCase()}: ${lastResult.oppVal} > ${lastResult.myVal}`}
          </Text>
        </View>
      )}

      {/* Cards */}
      <ScrollView contentContainerStyle={styles.cardsArea} horizontal>
        <View style={styles.cardWrapper}>
          <Text style={styles.cardOwner}>⭐ Your Card</Text>
          <PlayerCard
            card={myCards[0]}
            isActive={isMyTurn && phase === 'MY_TURN'}
            revealed={true}
            selectedStat={selectedStat}
            onSelectStat={isMyTurn && phase === 'MY_TURN' ? setStat : null}
          />
        </View>
        <View style={styles.cardWrapper}>
          <Text style={styles.cardOwner}>{opponentName}</Text>
          <PlayerCard
            card={oppCards[0]}
            isActive={false}
            revealed={phase === 'RESULT' || phase === 'DONE'}
          />
        </View>
      </ScrollView>

      {/* Action bar */}
      <View style={styles.actionBar}>
        {isMyTurn && phase === 'MY_TURN' ? (
          <>
            <Text style={styles.turnText}>Your turn — pick a stat and battle!</Text>
            <Pressable
              style={[styles.battleBtn, !selectedStat && styles.disabledBtn]}
              onPress={playMyMove}
              disabled={!selectedStat}
            >
              <Text style={styles.battleBtnText}>⚡ Battle!</Text>
            </Pressable>
          </>
        ) : phase === 'WAITING' ? (
          <Text style={styles.waitText}>⏳ Waiting for {opponentName}...</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:      { flex:1, backgroundColor:'#0d0d1a' },
  header:         { flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:16, borderBottomWidth:1, borderBottomColor:'#333' },
  scoreBox:       { alignItems:'center' },
  scoreName:      { color:'#FFD700', fontWeight:'800', fontSize:14 },
  scoreCount:     { color:'#fff', fontSize:18, fontWeight:'900' },
  vs:             { color:'#555', fontWeight:'900', fontSize:20 },
  tieBanner:      { backgroundColor:'#ff6b6b22', padding:8, margin:8, borderRadius:8, borderWidth:1, borderColor:'#ff6b6b44' },
  tieText:        { color:'#ff6b6b', textAlign:'center', fontWeight:'700' },
  resultBanner:   { margin:8, padding:10, borderRadius:10, borderWidth:1 },
  wonBanner:      { backgroundColor:'#22c55e22', borderColor:'#22c55e44' },
  lostBanner:     { backgroundColor:'#ef444422', borderColor:'#ef444444' },
  tiedBanner:     { backgroundColor:'#f59e0b22', borderColor:'#f59e0b44' },
  resultText:     { color:'#fff', textAlign:'center', fontSize:13, fontWeight:'700' },
  cardsArea:      { padding:10, alignItems:'center' },
  cardWrapper:    { alignItems:'center', marginHorizontal:8 },
  cardOwner:      { color:'#FFD700', fontWeight:'800', marginBottom:6, fontSize:13 },
  actionBar:      { padding:16, borderTopWidth:1, borderTopColor:'#333', alignItems:'center', gap:8 },
  turnText:       { color:'#aaa', fontSize:13 },
  waitText:       { color:'#FFD700', fontSize:15, fontWeight:'700' },
  battleBtn:      { backgroundColor:'#FFD700', paddingVertical:14, paddingHorizontal:48, borderRadius:16 },
  disabledBtn:    { backgroundColor:'#555' },
  battleBtnText:  { color:'#000', fontWeight:'900', fontSize:17 },
  doneContainer:  { flex:1, backgroundColor:'#0d0d1a', alignItems:'center', justifyContent:'center', padding:32 },
  doneEmoji:      { fontSize:80 },
  doneTitle:      { fontSize:36, fontWeight:'900', color:'#FFD700', marginTop:16 },
  doneSub:        { color:'#aaa', fontSize:15, textAlign:'center', marginTop:8, marginBottom:8 },
  doneScore:      { color:'#555', fontSize:13, marginBottom:32 },
  homeBtn:        { backgroundColor:'#FFD700', paddingVertical:16, paddingHorizontal:48, borderRadius:16 },
  homeBtnText:    { color:'#000', fontWeight:'900', fontSize:17 },
});
