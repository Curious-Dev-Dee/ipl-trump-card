// App.js
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GameProvider, useGame } from './src/context/GameContext';
import HomeScreen         from './src/screens/HomeScreen';
import MatchmakingScreen  from './src/screens/MatchmakingScreen';
import GameScreen         from './src/screens/GameScreen';
import OnlineGameScreen   from './src/screens/OnlineGameScreen';
import ResultScreen       from './src/screens/ResultScreen';

function Navigator() {
  const { state } = useGame();
  switch (state.screen) {
    case 'MATCHMAKING':  return <MatchmakingScreen />;
    case 'GAME':         return <GameScreen />;
    case 'ONLINE_GAME':  return <OnlineGameScreen />;
    case 'RESULT':       return <ResultScreen />;
    default:             return <HomeScreen />;
  }
}

export default function App() {
  return (
    <GameProvider>
      <StatusBar style="light" />
      <Navigator />
    </GameProvider>
  );
}
