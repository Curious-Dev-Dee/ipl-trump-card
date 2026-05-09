// src/utils/botEngine.js
// Bot always picks the stat where it has the highest value
import { getAvailableStats, getStatValue } from './gameEngine';

export function getBotMove(card) {
  const stats = getAvailableStats(card);
  let bestStat = stats[0].key;
  let bestValue = -1;
  for (const s of stats) {
    const val = getStatValue(card, s.key);
    if (val > bestValue) {
      bestValue = val;
      bestStat = s.key;
    }
  }
  // Add 800ms delay so it feels like the bot is "thinking"
  return new Promise(resolve => setTimeout(() => resolve(bestStat), 800));
}
