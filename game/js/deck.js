// deck.js — building, shuffling and drawing the freight deck
import { SUIT_IDS } from "./suits.js";

let nextId = 1;

// makeCard(suit, value): one freight-car card; engines are wild 10s
export function makeCard(suit, value) {
  return { id: nextId++, suit, value };
}

// buildDeck(rng): 4 suits x values 1-9 plus two wild Engine 10s = 38 cards
export function buildDeck(rng = Math.random) {
  const cards = [];
  for (const suit of SUIT_IDS) for (let v = 1; v <= 9; v++) cards.push(makeCard(suit, v));
  cards.push(makeCard("engine", 10), makeCard("engine", 10));
  return shuffle(cards, rng);
}

export function shuffle(cards, rng = Math.random) {
  const a = [...cards];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// drawCards(state, n): refill from the deck, reshuffling the burn pile if needed
export function drawCards(state, n) {
  const drawn = [];
  while (drawn.length < n) {
    if (!state.deck.length) {
      if (!state.burned.length) break;
      state.deck = shuffle(state.burned, state.rng);
      state.burned = [];
    }
    drawn.push(state.deck.pop());
  }
  return drawn;
}

// seededRng(seed): deterministic rng so screenshot states render identically
export function seededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
