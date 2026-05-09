// src/context/GameContext.js
import React, { createContext, useContext, useReducer } from 'react';
import { shuffleDeck, dealCards } from '../utils/gameEngine';
import PLAYERS from '../data/players';

const GameContext = createContext();

const initialState = {
  screen: 'HOME',        // HOME | MATCHMAKING | GAME | ONLINE_GAME | RESULT
  mode: null,
  players: [],
  currentTurn: 0,
  tiePool: [],
  roundLog: [],
  winner: null,
  onlineGame: null,      // online game state lives here
};

function reducer(state, action) {
  switch (action.type) {

    case 'GO_MATCHMAKING':
      return { ...state, screen: 'MATCHMAKING' };

    case 'START_ONLINE': {
      return {
        ...state,
        screen: 'ONLINE_GAME',
        onlineGame: {
          myName:       action.myName,
          opponentName: action.opponentName,
          myHand:       action.myHand,
          opponentHand: action.opponentHand,
          isBot:        action.isBot,
          isHost:       action.isHost,
          roomCode:     action.roomCode,
          myId:         action.myId,
          opponentId:   action.opponentId,
        },
      };
    }

    case 'START_LOCAL': {
      const { mode, names } = action;
      const numPlayers = names.length;
      const deck = shuffleDeck(PLAYERS);
      const hands = dealCards(deck, numPlayers);
      const players = names.map((name, i) => ({
        name, hand: hands[i], score: 0, active: true,
      }));
      return { ...state, screen: 'GAME', mode, players, currentTurn: 0, tiePool: [], roundLog: [], winner: null };
    }

    case 'PLAY_STAT': {
      const { statKey } = action;
      const { players, currentTurn, tiePool } = state;
      const activePlayers = players.filter(p => p.active && p.hand.length > 0);
      if (activePlayers.length < 2) return state;
      const playedCards = activePlayers.map(p => ({ player: p, card: p.hand[0] }));
      const cards = playedCards.map(pc => pc.card);
      const { winners, tied, values } = require('../utils/gameEngine').compareCards(cards, statKey);
      const pool = [...tiePool, ...playedCards.map(pc => pc.card)];
      const newPlayers = players.map(p => {
        const idx = activePlayers.findIndex(ap => ap.name === p.name);
        if (idx === -1) return p;
        return { ...p, hand: p.hand.slice(1) };
      });
      const log = { statKey, values: playedCards.map((pc,i) => ({ name: pc.player.name, card: pc.card, value: values[i] })), tied };
      if (tied) return { ...state, players: newPlayers, tiePool: pool, roundLog: [...state.roundLog, log] };
      const winnerName = activePlayers[winners[0]].name;
      const finalPlayers = newPlayers.map(p => {
        if (p.name !== winnerName) return p;
        return { ...p, hand: [...p.hand, ...pool], score: p.score + 1 };
      }).map(p => ({ ...p, active: p.hand.length > 0 }));
      const winnerIdx = finalPlayers.findIndex(p => p.name === winnerName);
      const activeFinal = finalPlayers.filter(p => p.active);
      const gameOver = activeFinal.length <= 1;
      return { ...state, players: finalPlayers, tiePool: [], currentTurn: winnerIdx, roundLog: [...state.roundLog, log], screen: gameOver ? 'RESULT' : 'GAME', winner: gameOver ? (activeFinal[0]?.name || winnerName) : null };
    }

    case 'GO_HOME':
      return { ...initialState };

    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <GameContext.Provider value={{ state, dispatch }}>{children}</GameContext.Provider>;
}

export const useGame = () => useContext(GameContext);
