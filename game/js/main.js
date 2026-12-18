// main.js — controller: turns, departures, steam actions, keyboard + mouse
import { newGame, startDuel, stagedTable, stagedEnd } from "./state.js";
import { drawCards } from "./deck.js";
import { scorePlay, resolveClash } from "./rules.js";
import { RIVALS, rollIntent } from "./rivals.js";
import { SUITS } from "./suits.js";
import { tableHtml, selectedCard } from "./render-table.js";
import { titleHtml, victoryHtml, defeatHtml, helpHtml } from "./screens.js";
import { sfx } from "./audio.js";
import { toast, shakeStage, confetti } from "./fx.js";

const screenEl = document.getElementById("screen");
let state = initialState();

function initialState() {
  const hash = location.hash.replace("#", "");
  if (hash === "table") return stagedTable();
  if (hash === "victory") return stagedEnd(true);
  if (hash === "defeat") return stagedEnd(false);
  return newGame();
}

function render() {
  const html = state.screen === "title" ? titleHtml()
    : state.screen === "victory" ? victoryHtml(state)
    : state.screen === "defeat" ? defeatHtml(state)
    : tableHtml(state);
  screenEl.innerHTML = html + (state.help ? helpHtml() : "");
  state.justDealt = false;
}

function depart() {
  const card = selectedCard(state);
  if (!card || state.stagedTrack === null || state.screen !== "table") return;
  const track = state.tracks[state.stagedTrack];
  const { total, parts } = scorePlay(card, track, state.intent);
  const clash = resolveClash(total, state.intent.power);
  state.hand = state.hand.filter((c) => c.id !== card.id);
  track.stack.push(card);
  state.lastPlayedId = card.id;
  const combo = parts.length > 1 ? ` (${parts.slice(1).map((p) => p.label).join(", ")})` : "";
  sfx.snap(); sfx.clack();

  if (clash.winner === "you") {
    let damage = clash.damage;
    if (RIVALS[state.rivalIndex].armored) damage = Math.ceil(damage / 2);
    state.rival -= damage;
    state.log = `Your ${card.value} ${SUITS[card.suit].name}${combo} = ${total}. ` +
      `${RIVALS[state.rivalIndex].name} loses ${damage} schedule.`;
    toast(`−${damage} SCHEDULE!`); sfx.win();
  } else if (clash.winner === "rival") {
    state.you -= clash.damage;
    state.log = `${total} vs ${state.intent.power} — the intent lands. You lose ${clash.damage} schedule.`;
    toast(`−${clash.damage} YOURS`); sfx.hurt(); shakeStage();
  } else {
    state.log = `${total} vs ${state.intent.power} — dead heat at the junction. Nobody moves.`;
    toast("DEAD HEAT");
  }
  state.selectedId = null; state.stagedTrack = null;
  if (endDuelIfOver()) return;
  state.round++;
  state.hand.push(...drawCards(state, 5 - state.hand.length));
  state.justDealt = true;
  state.intent = rollIntent(RIVALS[state.rivalIndex], state.round, state.rng);
  render();
}

function endDuelIfOver() {
  if (state.rival > 0 && state.you > 0) return false;
  if (state.you <= 0) {
    state.screen = "defeat"; sfx.lose(); render(); return true;
  }
  state.wins = state.rivalIndex + 1;
  if (state.rivalIndex >= RIVALS.length - 1) {
    state.screen = "victory"; sfx.whistle(); sfx.win(); render(); confetti(); return true;
  }
  toast(`${RIVALS[state.rivalIndex].name.toUpperCase()} BEATEN!`);
  sfx.whistle();
  startDuel(state, state.rivalIndex + 1);
  state.screen = "table";
  render();
  return true;
}

function burn() {
  const card = selectedCard(state);
  if (!card) return;
  state.hand = state.hand.filter((c) => c.id !== card.id);
  state.burned.push(card);
  state.steam = Math.min(6, state.steam + 2);
  state.hand.push(...drawCards(state, 1));
  state.selectedId = null; state.stagedTrack = null;
  state.log = `Burned the ${card.value} ${SUITS[card.suit].name} for steam. The boiler sings.`;
  sfx.burn(); render();
}

function brake() {
  if (state.steam < 2 || state.intent.braked) return;
  state.steam -= 2;
  state.intent.power = Math.max(1, state.intent.power - 3);
  state.intent.braked = true;
  state.log = "Emergency brake! The rival consist screeches down 3 power.";
  sfx.clack(); render();
}

function whistle() {
  if (state.steam < 3) return;
  state.steam -= 3;
  const fresh = rollIntent(RIVALS[state.rivalIndex], state.round, state.rng);
  fresh.power = Math.max(2, Math.min(fresh.power, state.intent.power - 2));
  state.intent = fresh;
  state.hand.push(...drawCards(state, Math.max(0, 5 - state.hand.length)));
  state.log = "Your whistle scatters the yard — a weaker intent rolls in.";
  sfx.whistle(); render();
}

screenEl.addEventListener("click", (event) => {
  const cardEl = event.target.closest("[data-card]");
  const trackEl = event.target.closest("[data-track]");
  const actEl = event.target.closest("[data-act]");
  if (event.target.id === "start") {
    state = newGame(); state.screen = "table"; sfx.whistle(); render(); return;
  }
  if (event.target.id === "again") {
    state = newGame(); state.screen = "table"; sfx.whistle(); render(); return;
  }
  if (event.target.id === "depart") return depart();
  if (actEl) {
    const act = actEl.dataset.act;
    if (act === "burn") burn();
    if (act === "brake") brake();
    if (act === "whistle") whistle();
    if (act === "help") { state.help = true; render(); }
    if (act === "close-help") { state.help = false; render(); }
    return;
  }
  if (cardEl && state.screen === "table") {
    const id = Number(cardEl.dataset.card);
    if (state.hand.some((c) => c.id === id)) {
      state.selectedId = state.selectedId === id ? null : id;
      sfx.select(); render();
    }
    return;
  }
  if (trackEl && state.screen === "table") {
    state.stagedTrack = Number(trackEl.dataset.track);
    sfx.select(); render();
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === "h") { state.help = !state.help; render(); return; }
  if (state.screen === "title" && (key === "enter" || key === " ")) {
    state = newGame(); state.screen = "table"; sfx.whistle(); render(); return;
  }
  if (state.screen !== "table") return;
  if (key >= "1" && key <= "5") {
    const card = state.hand[Number(key) - 1];
    if (card) { state.selectedId = card.id; sfx.select(); render(); }
  }
  const tracks = { q: 0, w: 1, e: 2 };
  if (key in tracks) { state.stagedTrack = tracks[key]; sfx.select(); render(); }
  if (key === "enter") depart();
  if (key === "b") burn();
});

render();
