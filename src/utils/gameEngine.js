// src/utils/gameEngine.js
// Pure game logic — no UI dependencies

export function shuffleDeck(players) {
  const deck = [...players];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function dealCards(deck, numPlayers) {
  const hands = Array.from({ length: numPlayers }, () => []);
  deck.forEach((card, i) => hands[i % numPlayers].push(card));
  return hands;
}

// Returns the stat value for a given stat key from a player card
export function getStatValue(card, statKey) {
  const b = card.batting;
  const w = card.bowling;
  const f = card.fielding;
  const map = {
    runs:        b?.runs        ?? 0,
    avg:         b?.avg         ?? 0,
    sr:          b?.sr          ?? 0,
    hundreds:    b?.hundreds    ?? 0,
    fifties:     b?.fifties     ?? 0,
    fours:       b?.fours       ?? 0,
    sixes:       b?.sixes       ?? 0,
    wickets:     w?.wickets     ?? 0,
    economy:     w ? (100 - w.economy * 10) : 0, // lower economy = better → invert for "higher wins"
    bowling_avg: w ? (100 - w.bowling_avg)  : 0,
    catches:     f?.catches     ?? 0,
    stumpings:   f?.stumpings   ?? 0,
    runouts:     f?.runouts     ?? 0,
    motm:        card.motm      ?? 0,
  };
  return map[statKey] ?? 0;
}

// HIGHER is always better (economy/bowling_avg already inverted above)
// Returns: { winners: [playerIndices], tied: bool }
export function compareCards(cards, statKey) {
  const values = cards.map(c => getStatValue(c, statKey));
  const max = Math.max(...values);
  const winners = values.reduce((acc, v, i) => (v === max ? [...acc, i] : acc), []);
  return { winners, tied: winners.length > 1, values };
}

// Returns available stat keys for a card based on role
export function getAvailableStats(card) {
  const stats = [];
  if (card.batting) {
    stats.push(
      { key:'runs',     label:'Runs' },
      { key:'avg',      label:'Batting Avg' },
      { key:'sr',       label:'Strike Rate' },
      { key:'hundreds', label:'Centuries' },
      { key:'fifties',  label:'Fifties' },
      { key:'fours',    label:'Fours' },
      { key:'sixes',    label:'Sixes' },
    );
  }
  if (card.bowling) {
    stats.push(
      { key:'wickets',     label:'Wickets' },
      { key:'economy',     label:'Economy (low)' },
      { key:'bowling_avg', label:'Bowl Avg (low)' },
    );
  }
  stats.push(
    { key:'catches',   label:'Catches' },
    { key:'stumpings', label:'Stumpings' },
    { key:'runouts',   label:'Run Outs' },
    { key:'motm',      label:'Man of Match' },
  );
  return stats;
}
