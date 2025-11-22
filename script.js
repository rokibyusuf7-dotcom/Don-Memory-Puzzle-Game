const allEmojis = ["😀","😎","😍","🤖","🐱","🐶","🍕","⚽","🚗","👾","🌟","🎵","🔥","🍔","🎮","🐸"];
const game = document.getElementById("game");
const levelSelect = document.getElementById("level");
const startBtn = document.getElementById("startBtn");
const settingsBtn = document.getElementById("settingsBtn");
const settingsModal = document.getElementById("settingsModal");
const closeBtn = document.getElementById("closeBtn");

let firstCard, secondCard, lock = false;

/* ✅ Open Modal */
settingsBtn.addEventListener("click", () => {
  settingsModal.style.display = "block";
});

/* ✅ Close Modal */
closeBtn.addEventListener("click", () => {
  settingsModal.style.display = "none";
});

/* ✅ Close modal by clicking outside */
window.addEventListener("click", (e) => {
  if (e.target === settingsModal) {
    settingsModal.style.display = "none";
  }
});

/* ✅ Start Game */
startBtn.addEventListener("click", () => {
  settingsModal.style.display = "none";
  startGame();
});

function startGame() {
  game.innerHTML = "";
  firstCard = secondCard = null;

  let level = levelSelect.value;
  let cardCount = level === "easy" ? 8 : level === "medium" ? 12 : 16;

  let selected = allEmojis.slice(0, cardCount / 2);
  let cards = [...selected, ...selected].sort(() => 0.5 - Math.random());

  cards.forEach(emoji => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.emoji = emoji;
    card.textContent = "";
    card.addEventListener("click", flipCard);
    game.appendChild(card);
  });
}

function flipCard() {
  if (lock || this === firstCard) return;
  this.textContent = this.dataset.emoji;

  if (!firstCard) {
    firstCard = this;
  } else {
    secondCard = this;
    checkMatch();
  }
}

function checkMatch() {
  lock = true;
  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    resetCards();
  } else {
    setTimeout(() => {
      firstCard.textContent = "";
      secondCard.textContent = "";
      resetCards();
    }, 1000);
  }
}

function resetCards() {
  firstCard = null;
  secondCard = null;
  lock = false;
}
