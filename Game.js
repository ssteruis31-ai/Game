// === GAME LOGIC ===

const startBtn = document.getElementById("start-btn");
const game = document.getElementById("game");
const trash = document.getElementById("trash");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score");
const starsDisplay = document.getElementById("stars");
const winMsg = document.getElementById("win");

let score = 0;
let stars = 0;

// ✅ SOUND EFFECTS
const successSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3");
const errorSound   = new Audio("https://assets.mixkit.co/active_storage/sfx/808/808-preview.mp3");

// ✅ LIST OF ITEMS (21 total)
let items = [
  "plastique1","plastique2","plastique3","plastique4","plastique5","plastique6",
  "papier1","papier2","papier3","papier4","papier5",
  "verre1","verre2","verre3","verre4","verre5",
  "organique1","organique2","organique3","organique4","organique5"
];

// ✅ Shuffle items (no repeat)
items = items.sort(() => Math.random() - 0.5);
let index = 0;

function newTrash() {
  if (index >= items.length) {
    feedback.textContent = "✅ Plus rien à trier !";
    return;
  }

  const key = items[index];
  trash.innerHTML = `<img src="${images[key]}" alt="">`;

  if (key.includes("plastique")) trash.dataset.type = "plastique";
  if (key.includes("papier")) trash.dataset.type = "papier";
  if (key.includes("verre")) trash.dataset.type = "verre";
  if (key.includes("organique")) trash.dataset.type = "organique";

  feedback.textContent = "";
  index++;
}

function updateStars() {
  if (score % 5 === 0 && stars < 10) {
    stars++;
    starsDisplay.textContent = "⭐".repeat(stars);

    if (stars === 10) {
      winMsg.classList.remove("hidden");
    }
  }
}

startBtn.addEventListener("click", () => {
  game.classList.remove("hidden");
  startBtn.classList.add("hidden");
  newTrash();
});

document.querySelectorAll(".bin").forEach(bin => {
  bin.addEventListener("click", () => {
    if (bin.dataset.type === trash.dataset.type) {
      successSound.play();
      feedback.textContent = "✅ Bien joué !";
      score++;
      scoreDisplay.textContent = score;
      updateStars();
      setTimeout(newTrash, 700);
    } else {
      errorSound.play();
      feedback.textContent = "❌ Mauvaise poubelle !";
    }
  });
});