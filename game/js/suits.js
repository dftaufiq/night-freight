// suits.js — the four freight suits, told apart by colour AND shape
export const SUITS = {
  coal:   { id: "coal",   name: "Coal",   colour: "#2b2b30", shape: "diamond", beats: "timber" },
  grain:  { id: "grain",  name: "Grain",  colour: "#d9930d", shape: "circle",  beats: "mail" },
  timber: { id: "timber", name: "Timber", colour: "#8a5a2b", shape: "triangle", beats: "grain" },
  mail:   { id: "mail",   name: "Mail",   colour: "#17808a", shape: "envelope", beats: "coal" },
  engine: { id: "engine", name: "Engine", colour: "#b3402a", shape: "star",    beats: null },
};
export const SUIT_IDS = ["coal", "grain", "timber", "mail"];

// counterSuit(suit): the suit that counters it (+3 power), or null for engines
export function counterSuit(suit) {
  for (const id of SUIT_IDS) if (SUITS[id].beats === suit) return id;
  return null;
}

// suitShapeSvg(suit, size): the suit's shape as inline SVG, never text alone
export function suitShapeSvg(suit, size = 54) {
  const c = SUITS[suit].colour, s = size;
  const shapes = {
    diamond: `<polygon points="${s/2},2 ${s-2},${s/2} ${s/2},${s-2} 2,${s/2}" fill="${c}"/>`,
    circle: `<circle cx="${s/2}" cy="${s/2}" r="${s/2-3}" fill="${c}"/><circle cx="${s/2}" cy="${s/2}" r="${s/5}" fill="#fff6dc"/>`,
    triangle: `<polygon points="${s/2},3 ${s-2},${s-3} 2,${s-3}" fill="${c}"/>`,
    envelope: `<rect x="2" y="${s*0.18}" width="${s-4}" height="${s*0.64}" rx="5" fill="${c}"/>
               <polyline points="4,${s*0.22} ${s/2},${s*0.58} ${s-4},${s*0.22}" fill="none" stroke="#fff6dc" stroke-width="4"/>`,
    star: `<polygon points="${starPoints(s/2, s/2, s/2-2, s/4.4)}" fill="${c}"/>`,
  };
  return `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" aria-hidden="true">${shapes[SUITS[suit].shape]}</svg>`;
}

function starPoints(cx, cy, outer, inner) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer, a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

// wagonSvg(suit): a little freight wagon carrying the suit's cargo
export function wagonSvg(suit) {
  const c = SUITS[suit].colour;
  const cargo = {
    coal: `<polygon points="18,34 38,14 58,30 78,12 98,34" fill="#2b2b30"/>`,
    grain: `<circle cx="34" cy="26" r="13" fill="#e0a51f"/><circle cx="60" cy="20" r="15" fill="#d9930d"/><circle cx="84" cy="27" r="12" fill="#e0a51f"/>`,
    timber: `<rect x="16" y="24" width="84" height="9" rx="4" fill="#8a5a2b"/><rect x="22" y="13" width="72" height="9" rx="4" fill="#a06a34"/>`,
    mail: `<rect x="24" y="10" width="68" height="26" rx="4" fill="#fff6dc" stroke="#17808a" stroke-width="4"/>
           <polyline points="26,13 58,30 90,13" fill="none" stroke="#17808a" stroke-width="4"/>`,
    engine: `<rect x="14" y="8" width="70" height="28" rx="6" fill="#b3402a"/><rect x="78" y="0" width="16" height="36" rx="4" fill="#8f2f1e"/>`,
  }[suit];
  return `<svg viewBox="0 0 116 58" width="100%" height="100%" aria-hidden="true">${cargo}
    <rect x="8" y="34" width="100" height="10" rx="3" fill="${c}"/>
    <circle cx="28" cy="50" r="7" fill="#211d16"/><circle cx="88" cy="50" r="7" fill="#211d16"/>
    <circle cx="28" cy="50" r="3" fill="#f4e3ba"/><circle cx="88" cy="50" r="3" fill="#f4e3ba"/></svg>`;
}
