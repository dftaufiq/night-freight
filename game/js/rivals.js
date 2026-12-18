// rivals.js — three rival conductors, telegraphed intents you can counter
import { SUIT_IDS } from "./suits.js";

export const RIVALS = [
  {
    name: "Marta Vane", title: "The Punctual", schedule: 20, hat: "#14665f", skin: "#e8b08a",
    trait: "Never late. Her intent is plain — counter its suit.",
    power: [6, 9], armored: 0,
  },
  {
    name: "Brother Anselm", title: "Keeper of the Switchyard", schedule: 24, hat: "#8a5a2b", skin: "#c98a5e",
    trait: "Armored timetable: your first damage each round is halved.",
    power: [8, 11], armored: 1,
  },
  {
    name: "The Last Conductor", title: "He drives the midnight line", schedule: 28, hat: "#b3402a", skin: "#d9c2a3",
    trait: "Heavy consists. Burn cards for steam or be run off the line.",
    power: [10, 14], armored: 0,
  },
];

// rollIntent(rival, round, rng): the rival's next move, shown before you play
export function rollIntent(rival, round, rng) {
  const [lo, hi] = rival.power;
  const suit = SUIT_IDS[Math.floor(rng() * SUIT_IDS.length)];
  const value = Math.min(9, Math.max(3, lo + Math.floor(rng() * (hi - lo + 1)) - 2));
  const bonus = Math.floor(rng() * 3);
  return {
    suit, value, track: Math.floor(rng() * 3),
    power: value + bonus + Math.floor(round / 4),
    braked: false,
  };
}

// portraitSvg(rival): a poster-style conductor portrait drawn in code
export function portraitSvg(rival) {
  return `<svg class="portrait" viewBox="0 0 74 92" aria-hidden="true">
    <rect x="4" y="4" width="66" height="84" rx="10" fill="#14665f"/>
    <circle cx="37" cy="46" r="19" fill="${rival.skin}"/>
    <rect x="12" y="24" width="50" height="10" rx="5" fill="${rival.hat}"/>
    <path d="M20 26 a17 15 0 0 1 34 0 z" fill="${rival.hat}"/>
    <circle cx="37" cy="14" r="5" fill="#e0a51f"/>
    <circle cx="30" cy="45" r="2.6" fill="#211d16"/><circle cx="44" cy="45" r="2.6" fill="#211d16"/>
    <path d="M29 57 q8 6 16 0" stroke="#211d16" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M14 88 q23-20 46 0 z" fill="#211d16"/>
    <polygon points="37,70 31,88 43,88" fill="#f4e3ba"/>
    <circle cx="37" cy="76" r="3" fill="#b3402a"/></svg>`;
}
