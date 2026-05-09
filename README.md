# 🏏 IPL Trump Card Game

A premium cricket card battle game featuring IPL 2026 stats.
Play across **Web (PWA)**, **Android**, and **iOS** — all from one codebase.

## Stack
- **Expo** (React Native) — single codebase for all platforms
- **Supabase** (add later for online multiplayer)
- **Vercel** (for PWA hosting)

## Quick Start

```bash
# 1. Install Node.js (https://nodejs.org) if not done
# 2. Install Expo CLI
npm install -g expo-cli

# 3. Enter project folder
cd ipl-trump-card-game

# 4. Install dependencies
npm install

# 5. Start the app
npx expo start
```

Press **W** in the terminal to open in browser.
Scan QR code in **Expo Go** app (Android/iOS) to play on mobile.

## Adding Player Photos
- Find a photo URL for each player (Cricinfo, official IPL site, etc.)
- Open `src/data/players.js`
- Replace `photo: null` with `photo: 'https://...'` for each player

## How to Deploy to Web (Free)
```bash
npx expo export --platform web
# Then upload the `dist/` folder to Vercel.com (drag & drop)
```

## Game Modes
- **1v1** — 26 cards each
- **3 Player** — 17 cards each + 1 in reserve
- **4 Player** — 13 cards each

## Stat Battle Rules
- Active player picks a stat from their top card
- Highest value wins all played cards
- Tie = cards go to a pool; next round winner takes pool too
- Player with all 52 cards wins!
