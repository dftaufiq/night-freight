// screens.js — title poster, dawn victory, derailed defeat, rules overlay
import { locomotiveSvg } from "./locomotive.js";
import { RIVALS } from "./rivals.js";

// titleHtml(): the railway-poster title screen
export function titleHtml() {
  return `<div class="poster">
    <div class="kicker">★ The midnight line runs one last time ★</div>
    <h1>NIGHT <em>FREIGHT</em></h1>
    <div class="sub">Duel of the Last Conductor</div>
    <div class="locowide">${locomotiveSvg()}</div>
    <div class="rules">
      <div><b>COUPLE</b> wagons to 3 tracks</div>
      <div><b>RUN +4</b> · <b>FULL LOAD +6</b></div>
      <div><b>COUNTER</b> the intent suit +3</div>
      <div><b>BURN</b> cards for steam ♨</div>
    </div>
    <div class="cta"><button id="start" class="bigbtn glow">ALL ABOARD ▸</button>
      <button class="smallbtn" data-act="help">? HOW TO PLAY</button></div>
    <div class="hint">Beat 3 conductors before your schedule hits zero · mouse or keys 1–5, Q/W/E, Enter</div>
  </div>`;
}

// victoryHtml(state): dawn arrival after the third conductor falls
export function victoryHtml(state) {
  return `<div class="poster endposter dawn"><div class="sun"></div>
    <div class="kicker">★ The midnight line is yours ★</div>
    <h1>DAWN <em>ARRIVAL</em></h1>
    <div class="story">Three conductors beaten, one consist intact. The Last Conductor
      tips his cap as your freight rolls into the sunrise.</div>
    <div class="scoreboard">
      <div><b>${state.you}</b><span>YOUR SCHEDULE LEFT</span></div>
      <div><b>3 / 3</b><span>CONDUCTORS BEATEN</span></div>
      <div><b>${state.round}</b><span>ROUNDS ON THE LINE</span></div>
    </div>
    <div class="cta"><button id="again" class="bigbtn glow">RUN IT AGAIN ▸</button></div>
  </div>`;
}

// defeatHtml(state): derailed, with the conductor who stopped you named
export function defeatHtml(state) {
  const rival = RIVALS[state.rivalIndex];
  return `<div class="poster endposter derailed">
    <div class="kicker">★ End of the line ★</div>
    <h1>DERAILED</h1>
    <div class="tilt">${locomotiveSvg()}</div>
    <div class="story">${rival.name} (${rival.title}) shunts your consist into the dark.
      Counter the telegraphed suit, build runs before you need them, burn early for steam.</div>
    <div class="scoreboard">
      <div><b>0</b><span>YOUR SCHEDULE</span></div>
      <div><b>${state.rival}</b><span>${rival.name.toUpperCase()} LEFT</span></div>
      <div><b>${state.wins} / 3</b><span>CONDUCTORS BEATEN</span></div>
    </div>
    <div class="cta"><button id="again" class="bigbtn">RE-RAIL &amp; RETRY ▸</button></div>
  </div>`;
}

// helpHtml(): the full rules, one overlay
export function helpHtml() {
  return `<div class="helpbox"><h2>How to drive the Night Freight</h2>
    <p>Each round the rival conductor <b>telegraphs an intent</b>: a card, a track, and its power.
       You answer with one wagon card, then press <b>DEPART</b>. Higher power deals the
       difference to the loser's <b>schedule</b>. First schedule to zero loses the duel.</p>
    <ul>
      <li><b>Counter wheel (+3):</b> Coal ◆ beats Timber ▲ · Timber beats Grain ● ·
          Grain beats Mail ✉ · Mail beats Coal. Suits differ by colour <i>and</i> shape.</li>
      <li><b>Coupled run (+4):</b> play a value one above or below the track's top card.</li>
      <li><b>Full load (+6):</b> third card of one suit on the same track.</li>
      <li><b>Demand (+2):</b> match the suit a track wants. <b>Engine 10</b> is wild (+2).</li>
      <li><b>Burn ♨:</b> discard the picked card for +2 steam and draw. Spend steam on
          <b>BRAKE</b> (intent −3, 2♨) or <b>WHISTLE</b> (new weaker intent + draw, 3♨).</li>
      <li>Beat Marta Vane, Brother Anselm, then the Last Conductor. Anselm's armor
          halves the first damage he takes each round.</li>
    </ul>
    <p>Keys: <b>1–5</b> pick a card · <b>Q/W/E</b> pick a track · <b>Enter</b> depart ·
       <b>B</b> burn · <b>H</b> help.</p>
    <button class="bigbtn" data-act="close-help" style="font-size:24px;padding:10px 34px">BACK TO THE CAB</button>
  </div>`;
}
