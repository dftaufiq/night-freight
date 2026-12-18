// state.js — game state, new duels, and the staged screenshot table
import { buildDeck, drawCards, makeCard, seededRng } from "./deck.js";
import { RIVALS, rollIntent } from "./rivals.js";
import { SUIT_IDS } from "./suits.js";

export const TRACK_NAMES = ["Track 1 · Coal Siding", "Track 2 · Grain Loop", "Track 3 · Mail Spur"];

// newGame(rng): a fresh campaign against the first conductor
export function newGame(rng = Math.random) {
  const state = {
    rng, screen: "title", rivalIndex: 0, round: 1,
    you: 24, rival: RIVALS[0].schedule, steam: 2,
    deck: [], burned: [], hand: [], selectedId: null, stagedTrack: null,
    tracks: freshTracks(rng), intent: null, log: "", justDealt: false,
    lastPlayedId: null, wins: 0, help: false,
  };
  startDuel(state, 0);
  return state;
}

function freshTracks(rng) {
  const demands = [...SUIT_IDS].sort(() => rng() - 0.5).slice(0, 3);
  return demands.map((demand, i) => ({ name: TRACK_NAMES[i], demand, stack: [] }));
}

// startDuel(state, rivalIndex): reset the table for one conductor
export function startDuel(state, rivalIndex) {
  state.rivalIndex = rivalIndex;
  state.rival = RIVALS[rivalIndex].schedule;
  state.you = 24; state.steam = 2; state.round = 1;
  state.deck = buildDeck(state.rng);
  state.burned = []; state.hand = drawCards(state, 5);
  state.tracks = freshTracks(state.rng);
  state.selectedId = null; state.stagedTrack = null;
  state.intent = rollIntent(RIVALS[rivalIndex], 1, state.rng);
  state.justDealt = true;
  state.log = `${RIVALS[rivalIndex].name} takes the far cab. Counter the intent, then DEPART.`;
  return state;
}

// stagedTable(): a deterministic mid-duel table for the cover screenshot
export function stagedTable() {
  const state = newGame(seededRng(20261218));
  state.screen = "table"; state.rivalIndex = 2; state.round = 6;
  state.you = 24; state.rival = 18; state.steam = 4; state.justDealt = false;
  state.tracks = [
    { name: TRACK_NAMES[0], demand: "coal", stack: [makeCard("coal", 4), makeCard("coal", 5)] },
    { name: TRACK_NAMES[1], demand: "grain", stack: [makeCard("grain", 6), makeCard("timber", 7)] },
    { name: TRACK_NAMES[2], demand: "mail", stack: [makeCard("mail", 3)] },
  ];
  state.hand = [makeCard("mail", 8), makeCard("coal", 6), makeCard("grain", 9),
                makeCard("timber", 5), makeCard("engine", 10)];
  state.intent = { suit: "coal", value: 7, track: 1, power: 9, braked: false };
  state.selectedId = state.hand[0].id; state.stagedTrack = 0;
  state.log = "Mail counters Coal (+3). Couple the 8 onto Track 1, then DEPART.";
  return state;
}

// stagedEnd(won): victory / defeat screens with a believable final score
export function stagedEnd(won) {
  const state = stagedTable();
  state.screen = won ? "victory" : "defeat";
  state.you = won ? 11 : 0; state.rival = won ? 0 : 9; state.wins = won ? 3 : 1;
  return state;
}
