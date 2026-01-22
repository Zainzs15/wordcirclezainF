const words4 = [ "moon","ball","tree","fish","milk","book","star",
    "rain","fire","wind","leaf","bird","snow","gold","king","ring","door",
    "road","cake","shoe","blue","pink","ship","frog","coin","bell","hand",
    "nose","lion","duck","wolf","hill","seed","rope","lamp","cloud"];

const words5 = [  "apple","grape","stone","plane","chair","table","river","smile","clock","train",
    "bread","light","plant","green","heart","water","music","dream","sweet","storm",
    "glass","beach","brush","sugar","horse","money","sound","field","party","laugh",
    "earth","dance","watch","spoon","flame","candy","brain","smoke","sword"];

const words6 = [    "planet","silver","dragon","school","castle","forest","danger","hunter","window","bottle",
    "bridge","shadow","secret","oxygen","energy","memory","future","battle","thunder","signal",
    "galaxy","rocket","mirror","weapon","charge","puzzle","prison","legend","spirit","beauty",
    "random","impact","frozen","victory","camera","coffee","finger","system","golden"];

let length = Number(localStorage.getItem("wordLength")) || 4;
let list = length === 4 ? words4 : length === 5 ? words5 : words6;

let currentWord = "";
let selected = "";
let score = 0;
let time = 100;

const wordBox = document.getElementById("wordBox");
const circle = document.getElementById("circle");
const shuffleBtn = document.getElementById("shuffleBtn");
const themeToggle = document.getElementById("themeToggle");
const timeDisplay = document.getElementById("time");

let timer; // global timer variable

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeToggle.textContent = "🌞";
  } else {
    themeToggle.textContent = "🌙";
  }
});
// gf?
window.onload = () => {
  loadWord();
  startTimer();
};

function startTimer() {
  // Display initial time
  if (timeDisplay) timeDisplay.textContent = time;

  // Clear any existing interval
  if (timer) clearInterval(timer);

  timer = setInterval(() => {
    if (time <= 0) {
      clearInterval(timer);
      endGame();
      return;
    }
    time--;
    if (timeDisplay) timeDisplay.textContent = time;
  }, 1000);
}

function shuffleLetters() {
  const arr = currentWord.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  createCircle(arr);
}

shuffleBtn.onclick = () => {
  shuffleLetters();
};

function loadWord() {
  selected = "";
  wordBox.innerHTML = "";

  currentWord = list[Math.floor(Math.random() * list.length)];

  for (let i = 0; i < currentWord.length; i++) {
    const slot = document.createElement("div");
    slot.className = "slot";
    wordBox.appendChild(slot);
  }

  createCircle(shuffle(currentWord.split("")));
}

function updateSlots() {
  const slots = document.querySelectorAll(".slot");
  slots.forEach((s, i) => s.textContent = selected[i] || "");
}

function checkWord() {
  if (selected === currentWord) {
    score++;
    document.getElementById("score").textContent = score;
    confetti();
    setTimeout(loadWord, 500);
  } else {
    clearWord();
  }
}

function clearWord() {
  selected = "";
  updateSlots();
  loadWord();
}

function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function createCircle(letters) {
  circle.innerHTML = "";

  const size = circle.clientWidth;
  const r = size / 2 - 35;
  const cx = size / 2;
  const cy = size / 2;

  letters.forEach((l, i) => {
    const angle = (i / letters.length) * Math.PI * 2;
    const x = cx + r * Math.cos(angle) - 20;
    const y = cy + r * Math.sin(angle) - 20;

    const div = document.createElement("div");
    div.className = "letter";
    div.style.left = x + "px";
    div.style.top = y + "px";
    div.textContent = l;

    div.onclick = () => {
      if (selected.length < currentWord.length) {
        selected += l;
        updateSlots();
        div.style.visibility = "hidden";

        if (selected.length === currentWord.length) {
          checkWord();
        }
      }
    };

    circle.appendChild(div);
  });
}

function launchConfetti() {
  const duration = 3000;
  const end = Date.now() + duration;

  const colors = ["#22d3ee", "#a855f7", "#facc15", "#f472b6", "#34d399"];

  (function frame() {
    confetti({
      particleCount: 8,
      angle: 90,
      spread: 360,
      startVelocity: 40,
      gravity: 0.8,
      ticks: 200,
      origin: { x: 0.5, y: 0.4 },
      colors: colors
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

function endGame() {
  // Safely show result screen
  const result = document.getElementById("resultScreen");
  if (result) result.style.display = "flex";

  const finalScore = document.getElementById("finalScore");
  if (finalScore) finalScore.textContent = score;

  launchConfetti();
}

document.getElementById("themeToggle").onclick = () => {
  const body = document.getElementById("themeBody");
  body.classList.toggle("light");
  body.classList.toggle("dark");
};
