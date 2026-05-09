// src/utils/matchmaking.js
// Handles finding an online opponent via Supabase, with bot fallback
import { supabase } from './supabase';
import { shuffleDeck, dealCards } from './gameEngine';
import PLAYERS from '../data/players';

const MATCH_TIMEOUT_MS = 15000; // 15 seconds then bot

function generateRoomCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function generatePlayerId() {
  return Math.random().toString(36).substring(2, 12);
}

// Try to find an online match. Returns { roomCode, isHost, opponentName, deck, myHand, opponentHand }
// or { bot: true, deck, myHand, opponentHand } if no match found
export async function findOnlineMatch(myName) {
  const myId = generatePlayerId();

  // 1. Look for an open room (waiting for opponent)
  const { data: openRooms } = await supabase
    .from('matchmaking')
    .select('*')
    .eq('status', 'waiting')
    .limit(1);

  const deck = shuffleDeck(PLAYERS);
  const [hand1, hand2] = dealCards(deck, 2);

  if (openRooms && openRooms.length > 0) {
    // ── JOIN existing room ──
    const room = openRooms[0];
    await supabase
      .from('matchmaking')
      .update({
        status: 'matched',
        player2_id: myId,
        player2_name: myName,
      })
      .eq('id', room.id);

    return {
      roomCode: room.room_code,
      isHost: false,
      myId,
      opponentId: room.player1_id,
      opponentName: room.player1_name,
      myHand: hand2,
      opponentHand: hand1,
      deck,
      bot: false,
    };
  } else {
    // ── CREATE room and wait ──
    const roomCode = generateRoomCode();
    const { data: newRoom } = await supabase
      .from('matchmaking')
      .insert({
        room_code: roomCode,
        player1_id: myId,
        player1_name: myName,
        status: 'waiting',
      })
      .select()
      .single();

    // Wait for opponent with timeout
    const result = await new Promise((resolve) => {
      const timeout = setTimeout(async () => {
        // Cleanup the room and fall back to bot
        await supabase.from('matchmaking').delete().eq('id', newRoom.id);
        resolve({ bot: true });
      }, MATCH_TIMEOUT_MS);

      const channel = supabase
        .channel('room-' + roomCode)
        .on('postgres_changes', {
          event: 'UPDATE',
          schema: 'public',
          table: 'matchmaking',
          filter: 'room_code=eq.' + roomCode,
        }, (payload) => {
          if (payload.new.status === 'matched') {
            clearTimeout(timeout);
            channel.unsubscribe();
            resolve({
              roomCode,
              isHost: true,
              myId,
              opponentId: payload.new.player2_id,
              opponentName: payload.new.player2_name,
              myHand: hand1,
              opponentHand: hand2,
              deck,
              bot: false,
            });
          }
        })
        .subscribe();
    });

    return result;
  }
}
