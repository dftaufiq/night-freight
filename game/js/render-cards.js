// render-cards.js — turning card data into freight-car card elements
import { SUITS, suitShapeSvg, wagonSvg, counterSuit } from "./suits.js";

// cardHtml(card, opts): one card face; value + suit shape readable at thumbnail size
export function cardHtml(card, { mini = false, selected = false, dealt = 0, counters = false, fresh = false } = {}) {
  const suit = SUITS[card.suit];
  const cls = ["card", card.suit, mini ? "mini" : "", selected ? "selected" : "",
    dealt ? "dealt" : "", counters ? "counter" : "", fresh ? "new" : ""].join(" ");
  const style = dealt ? `style="animation-delay:${(dealt - 1) * 0.09}s"` : "";
  return `<button class="${cls}" ${style} data-card="${card.id}"
      aria-label="${card.value} of ${suit.name}">
    <span class="band"></span>
    <span class="value">${card.value}</span>
    <span class="cost" title="steam if burned">♨2</span>
    <span class="suitshape">${suitShapeSvg(card.suit, mini ? 20 : 40)}</span>
    <span class="wagon">${wagonSvg(card.suit)}</span>
    <span class="value br">${card.value}</span>
    <span class="name">${suit.name}</span>
  </button>`;
}

// rivalCardHtml(intent): the rival's telegraphed card, face up on the intent panel
export function rivalCardHtml(intent) {
  const suit = SUITS[intent.suit];
  return `<div class="card rivalcard ${intent.suit}" aria-label="Rival intends ${intent.value} of ${suit.name}">
    <span class="band"></span><span class="value">${intent.value}</span>
    <span class="suitshape">${suitShapeSvg(intent.suit, 30)}</span>
    <span class="wagon">${wagonSvg(intent.suit)}</span>
    <span class="name">${suit.name}</span></div>`;
}

// handHtml(state): the player's five giant cards, counters flagged
export function handHtml(state) {
  return state.hand.map((card, i) => cardHtml(card, {
    selected: state.selectedId === card.id,
    dealt: state.justDealt ? i + 1 : 0,
    counters: counterSuit(state.intent.suit) === card.suit,
  })).join("");
}
