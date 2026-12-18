// locomotive.js — the big red hero engine, drawn as inline SVG poster art
export function locomotiveSvg() {
  return `<svg viewBox="0 0 520 210" role="img" aria-label="A big red freight locomotive">
  <g class="steamcloud" fill="#fff6dc" opacity=".92">
    <circle cx="96" cy="34" r="24"/><circle cx="132" cy="22" r="30"/><circle cx="172" cy="36" r="21"/>
  </g>
  <rect x="70" y="52" width="34" height="52" rx="6" fill="#211d16"/>
  <rect x="60" y="44" width="54" height="14" rx="6" fill="#b3402a"/>
  <rect x="104" y="86" width="252" height="62" rx="30" fill="#b3402a"/>
  <rect x="104" y="86" width="252" height="20" rx="10" fill="#d85436"/>
  <circle cx="112" cy="117" r="27" fill="#8f2f1e"/><circle cx="112" cy="117" r="15" fill="#e0a51f"/>
  <rect x="196" y="66" width="30" height="26" rx="8" fill="#e0a51f"/>
  <circle cx="262" cy="80" r="17" fill="#14665f"/>
  <rect x="348" y="40" width="118" height="108" rx="10" fill="#8f2f1e"/>
  <rect x="362" y="54" width="58" height="52" rx="8" fill="#bfe3dd" stroke="#211d16" stroke-width="5"/>
  <circle cx="391" cy="82" r="13" fill="#e8b08a"/>
  <rect x="372" y="62" width="38" height="9" rx="4" fill="#14665f"/>
  <path d="M378 64 a13 11 0 0 1 26 0 z" fill="#14665f"/>
  <rect x="340" y="30" width="136" height="16" rx="8" fill="#211d16"/>
  <polygon points="70,148 24,196 96,196" fill="#211d16"/>
  <rect x="60" y="144" width="420" height="14" rx="6" fill="#211d16"/>
  ${wheel(150, 172, 30)}${wheel(238, 172, 30)}${wheel(330, 172, 30)}${wheel(428, 180, 21)}
  <rect x="150" y="166" width="180" height="9" rx="4" fill="#e0a51f"/>
  <rect x="78" y="104" width="300" height="42" rx="8" fill="#8f2f1e" stroke="#f4e3ba" stroke-width="3"/>
  <text x="228" y="133" text-anchor="middle" font-family="Georgia,serif" font-weight="900"
    font-size="30" fill="#fff6dc" letter-spacing="3">NIGHT FREIGHT</text>
  </svg>`;
}

function wheel(cx, cy, r) {
  const spokes = [0, 60, 120].map((a) =>
    `<line x1="${cx - r + 5}" y1="${cy}" x2="${cx + r - 5}" y2="${cy}" stroke="#f4e3ba" stroke-width="5"
      transform="rotate(${a} ${cx} ${cy})"/>`).join("");
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#211d16"/>${spokes}
    <circle cx="${cx}" cy="${cy}" r="7" fill="#b3402a"/>`;
}
