// fx.js — toast banners, screen shake, dawn confetti
export function toast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.remove("show");
  void el.offsetWidth; // restart the animation
  el.classList.add("show");
}

export function shakeStage() {
  const stage = document.getElementById("stage");
  stage.classList.remove("shake");
  void stage.offsetWidth;
  stage.classList.add("shake");
}

export function confetti() {
  const stage = document.getElementById("stage");
  const colours = ["#b3402a", "#14665f", "#e0a51f", "#fff6dc"];
  for (let i = 0; i < 46; i++) {
    const bit = document.createElement("div");
    bit.className = "confetti";
    bit.style.left = `${Math.random() * 98}%`;
    bit.style.background = colours[i % colours.length];
    bit.style.animationDuration = `${1.8 + Math.random() * 1.6}s`;
    bit.style.animationDelay = `${Math.random() * 0.7}s`;
    stage.appendChild(bit);
    setTimeout(() => bit.remove(), 4200);
  }
}
