// render-table.js — the duel table: hero engine, intent, tracks, hand, actions
import { SUITS, suitShapeSvg } from "./suits.js";
import { RIVALS, portraitSvg } from "./rivals.js";
import { locomotiveSvg } from "./locomotive.js";
import { handHtml, cardHtml, rivalCardHtml } from "./render-cards.js";
import { scorePlay, comboHint } from "./rules.js";

// selectedCard(state): the hand card currently picked, or null
export function selectedCard(state) {
  return state.hand.find((c) => c.id === state.selectedId) || null;
}

// previewHtml(state): live power maths for the staged play vs the intent
export function previewHtml(state) {
  const card = selectedCard(state);
  if (!card || state.stagedTrack === null) return "Pick a card, then a track";
  const { total, parts } = scorePlay(card, state.tracks[state.stagedTrack], state.intent);
  const diff = total - state.intent.power;
  const verdict = diff > 0 ? `<span class="win">you deal ${diff}</span>`
    : diff < 0 ? `<span class="lose">you take ${-diff}</span>` : "dead heat";
  return `POWER ${total} (${parts.map((p) => p.label).join(" · ")}) vs ${state.intent.power} — ${verdict}`;
}

function trackHtml(state, track, i) {
  const shown = track.stack.slice(-5);
  const stack = shown.map((c) =>
    cardHtml(c, { mini: true, fresh: c.id === state.lastPlayedId })).join("");
  const ghosts = `<span class="ghost"></span>`.repeat(Math.max(0, 5 - shown.length));
  const consistPower = track.stack.reduce((sum, c) => sum + c.value, 0);
  return `<div class="track ${state.stagedTrack === i ? "armed" : ""}" data-track="${i}"
      role="button" tabindex="0" aria-label="${track.name}, wants ${SUITS[track.demand].name}">
    <div class="demand">${suitShapeSvg(track.demand, 34)}<b>${track.name.split("·")[0]}</b>
      <span>WANTS ${SUITS[track.demand].name.toUpperCase()} +2</span></div>
    <div class="stack">${stack}${ghosts}</div>
    <div class="consist"><b>${consistPower}</b><span>CONSIST</span></div>
    <div class="combo">${comboHint(track)}</div>
  </div>`;
}

// tableHtml(state): the whole duel table as one poster frame
export function tableHtml(state) {
  const rival = RIVALS[state.rivalIndex], intent = state.intent;
  const card = selectedCard(state);
  const steamPips = "●".repeat(state.steam) + "○".repeat(Math.max(0, 6 - state.steam));
  return `<div class="table">
    <div class="roundtag">CONDUCTOR ${state.rivalIndex + 1}/3 · ROUND ${state.round}</div>
    <div class="topbar">
      <div class="loco">${locomotiveSvg()}</div>
      <div class="panel rivalbox">${portraitSvg(rival)}
        <div><h2>${rival.name}</h2><div class="trait">${rival.title}<br>${rival.trait}</div></div>
        <div class="schedule"><b>${state.rival}</b><span>SCHEDULE</span></div>
      </div>
      <div class="panel intent">${rivalCardHtml(intent)}
        <div><div class="kicker">⚠ ${rival.name.split(" ")[0].toUpperCase()} INTENDS</div>
          <h3>Couple ${intent.value} ${SUITS[intent.suit].name} → Track ${intent.track + 1}</h3>
          <p>${intent.braked ? "Braked! Power cut. " : ""}Counter with
             ${counterName(intent.suit)} for +3, or out-build it with a combo.</p></div>
        <div class="power"><b>${intent.power}</b><span>POWER</span></div>
      </div>
    </div>
    <div class="tracks">${state.tracks.map((t, i) => trackHtml(state, t, i)).join("")}</div>
    <div class="bottom">
      <div class="panel youbox"><h2>YOU</h2>
        <div class="schedule you"><b>${state.you}</b><span>SCHEDULE</span></div>
        <div class="steam" title="steam">${steamPips}</div><div class="kicker" style="font-size:11px">STEAM ${state.steam}/6</div>
      </div>
      <div class="hand">${handHtml(state)}</div>
      <div class="actions">
        <div class="preview">${previewHtml(state)}</div>
        <button id="depart" class="bigbtn ${card && state.stagedTrack !== null ? "glow" : ""}"
          ${card && state.stagedTrack !== null ? "" : "disabled"}>DEPART ▸</button>
        <div class="row">
          <button class="smallbtn" data-act="burn" ${card ? "" : "disabled"}>♨ BURN +2</button>
          <button class="smallbtn" data-act="brake" ${state.steam >= 2 && !intent.braked ? "" : "disabled"}>BRAKE −3 (2♨)</button>
        </div>
        <div class="row">
          <button class="smallbtn" data-act="whistle" ${state.steam >= 3 ? "" : "disabled"}>WHISTLE (3♨)</button>
          <button class="smallbtn" data-act="help">? RULES</button>
        </div>
      </div>
    </div>
    <div class="logline">${state.log}</div>
  </div>`;
}

function counterName(suit) {
  const found = Object.values(SUITS).find((s) => s.beats === suit);
  return found ? found.name : "an Engine";
}
