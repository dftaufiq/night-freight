// rules.js — combo scoring: coupled runs, full loads, counters, demand
import { SUITS, counterSuit } from "./suits.js";

// scorePlay(card, track, intent): power breakdown for coupling `card` onto `track`
// against the rival's telegraphed intent. Every bonus is named for the preview.
export function scorePlay(card, track, intent) {
  const parts = [{ label: `${card.value}`, points: card.value }];
  const top = track.stack[track.stack.length - 1];

  if (card.suit === "engine") {
    parts.push({ label: "wild engine +2", points: 2 });
  } else if (card.suit === track.demand) {
    parts.push({ label: "demand met +2", points: 2 });
  }
  if (top && Math.abs(card.value - top.value) === 1) {
    parts.push({ label: "coupled run +4", points: 4 });
  }
  const sameSuit = track.stack.filter((c) => c.suit === card.suit).length;
  if (card.suit !== "engine" && sameSuit >= 2) {
    parts.push({ label: "full load +6", points: 6 });
  }
  if (intent && counterSuit(intent.suit) === card.suit) {
    parts.push({ label: `counters ${SUITS[intent.suit].name} +3`, points: 3 });
  }
  if (card.value === 9) parts.push({ label: "heavy nine +1", points: 1 });
  return { total: parts.reduce((n, p) => n + p.points, 0), parts };
}

// comboHint(track): what the next card on this track wants to be
export function comboHint(track) {
  const top = track.stack[track.stack.length - 1];
  if (!top) return `wants <b>${SUITS[track.demand].name}</b> (+2)`;
  const counts = {};
  for (const c of track.stack) counts[c.suit] = (counts[c.suit] || 0) + 1;
  const load = Object.entries(counts).find(([, n]) => n >= 2);
  const run = [top.value - 1, top.value + 1].filter((v) => v >= 1 && v <= 10).join(" or ");
  if (load) return `one more <b>${SUITS[load[0]].name}</b> = FULL LOAD +6`;
  return `couple a <b>${run}</b> for RUN +4`;
}

// resolveClash(power, intentPower): schedule damage from one departure
export function resolveClash(power, intentPower) {
  const diff = power - intentPower;
  if (diff > 0) return { winner: "you", damage: diff };
  if (diff < 0) return { winner: "rival", damage: -diff };
  return { winner: "tie", damage: 0 };
}
