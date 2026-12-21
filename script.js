const prizes = [
  { name: "原神月卡", grade: "特等奖", rarity: 5, probability: 0.01, photo: "assets/cat-golden.svg" },
  { name: "零食任选四包", grade: "一等奖", rarity: 4, probability: 0.05, photo: "assets/dog-corgi.svg" },
  { name: "零食任选三包", grade: "二等奖", rarity: 3, probability: 0.15, photo: "assets/cat-gray.svg" },
  { name: "零食任选两包", grade: "三等奖", rarity: 2, probability: 0.29, photo: "assets/dog-beagle.svg" },
  { name: "零食任选一包", grade: "优秀奖", rarity: 1, probability: 0.50, photo: "assets/cat-ginger.svg" }
];

const state = {
  currency: 2040,
  pity: 12,
  guaranteed: false,
  history: []
};

const currencyEl = document.getElementById("currency");
const pityCountEl = document.getElementById("pityCount");
const pityFillEl = document.getElementById("pityFill");
const guaranteeEl = document.getElementById("guarantee");
const modal = document.getElementById("resultsModal");
const resultGrid = document.getElementById("resultGrid");
const historyDots = document.getElementById("historyDots");
const historyCount = document.getElementById("historyCount");

function formatNumber(number) {
  return number.toLocaleString("en-US");
}

function rollOne() {
  state.pity += 1;
  const roll = Math.random();
  let cumulative = 0;

  for (const prize of prizes) {
    cumulative += prize.probability;
    if (roll < cumulative) return prize;
  }

  return prizes[prizes.length - 1];
}

function performPull(count) {
  const results = [];
  for (let i = 0; i < count; i++) {
    const item = rollOne();
    results.push(item);
    state.history.unshift(item);
  }
  state.history = state.history.slice(0, 30);
  updateUI();
  playWishEffect(results);
}

function updateUI() {
  state.currency += 0;
  currencyEl.textContent = "无限";
  pityCountEl.textContent = state.history.length;
  pityFillEl.style.width = "100%";
  guaranteeEl.textContent = "无限次";
  historyCount.textContent = state.history.length;
  historyDots.innerHTML = state.history.slice(0, 12).map((item) =>
    `<span class="history-dot ${item.rarity === 5 ? "five" : item.rarity === 4 ? "four" : ""}"></span>`
  ).join("");
}

function showResults(results) {
  resultGrid.classList.toggle("one-result", results.length === 1);
  resultGrid.innerHTML = results.map((item) => `
    <article class="result-card ${item.rarity === 5 ? "five" : item.rarity === 4 ? "four" : ""}">
      <img class="portrait" src="${item.photo}" alt="${item.name}" />
      <small>${item.grade}</small>
      <strong>${item.name}</strong>
    </article>
  `).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function playWishEffect(results) {
  const effect = document.getElementById("wishEffect");
  effect.classList.add("open");
  effect.setAttribute("aria-hidden", "false");
  window.setTimeout(() => {
    effect.classList.remove("open");
    effect.setAttribute("aria-hidden", "true");
    showResults(results);
  }, 6000);
}

document.getElementById("onePull").addEventListener("click", () => performPull(1));
document.getElementById("tenPull").addEventListener("click", () => performPull(10));
document.getElementById("closeResults").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});
document.querySelector(".results-backdrop").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});
document.getElementById("againButton").addEventListener("click", () => {
  modal.classList.remove("open");
  performPull(1);
});

document.querySelectorAll(".tabs button").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
  });
});

updateUI();
