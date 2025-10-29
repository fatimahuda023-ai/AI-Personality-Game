// 🌟 AI Personality Analyzer — Advanced Edition by Huda 🌸

const startBtn = document.getElementById("startBtn");
const quizContainer = document.getElementById("quiz");
const resultContainer = document.getElementById("result");
const questionEl = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const restartBtn = document.getElementById("restart");
const personalityEl = document.getElementById("personality");
const descriptionEl = document.getElementById("description");
const progressEl = document.getElementById("progress");
const themeToggle = document.getElementById("theme-toggle");

// 🎧 Sounds
const clickSound = document.getElementById("click-sound");
const resultSound = document.getElementById("result-sound");
const bgMusic = document.getElementById("bg-music");

// 🧩 Question Bank (15 total)
const questions = [
  "Do you enjoy meeting new people?",
  "Do you plan things ahead of time?",
  "Do you rely more on logic than emotions?",
  "Do you express your feelings easily?",
  "Do you prefer calm over chaos?",
  "Do you enjoy taking charge in group activities?",
  "Do you get bored easily and seek excitement?",
  "Do you enjoy helping others solve their problems?",
  "Do you like trying artistic or creative projects?",
  "Do you often think before you speak?",
  "Do you enjoy risky or spontaneous adventures?",
  "Do you prefer small groups over large parties?",
  "Do you find it easy to forgive others?",
  "Do you often motivate and guide people?",
  "Do you care deeply about harmony in relationships?"
];

// Personality Traits
let traits = {
  extrovert: 0,
  introvert: 0,
  thinker: 0,
  feeler: 0,
  creative: 0,
  leader: 0,
  peacemaker: 0,
  adventurer: 0,
  nurturer: 0
};

let questionIndex = 0;

// 🧠 Show Question
function showQuestion() {
  if (questionIndex < questions.length) {
    questionEl.textContent = questions[questionIndex];
    progressEl.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  } else {
    showResult();
  }
}

// 🗣️ Handle Answer
function handleAnswer(answer) {
  if (clickSound) clickSound.play();

  switch (questionIndex) {
    case 0: answer === "yes" ? traits.extrovert++ : traits.introvert++; break;
    case 1: answer === "yes" ? traits.thinker++ : traits.creative++; break;
    case 2: answer === "yes" ? traits.thinker++ : traits.feeler++; break;
    case 3: answer === "yes" ? traits.feeler++ : traits.thinker++; break;
    case 4: answer === "yes" ? traits.introvert++ : traits.extrovert++; break;
    case 5: answer === "yes" ? traits.leader++ : traits.peacemaker++; break;
    case 6: answer === "yes" ? traits.adventurer++ : traits.introvert++; break;
    case 7: answer === "yes" ? traits.nurturer++ : traits.leader++; break;
    case 8: answer === "yes" ? traits.creative++ : traits.thinker++; break;
    case 9: answer === "yes" ? traits.feeler++ : traits.adventurer++; break;
    case 10: answer === "yes" ? traits.adventurer++ : traits.thinker++; break;
    case 11: answer === "yes" ? traits.introvert++ : traits.extrovert++; break;
    case 12: answer === "yes" ? traits.peacemaker++ : traits.leader++; break;
    case 13: answer === "yes" ? traits.leader++ : traits.feeler++; break;
    case 14: answer === "yes" ? traits.nurturer++ : traits.thinker++; break;
  }

  questionIndex++;
  showQuestion();
}

// 🎯 Show Final Result
function showResult() {
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  if (resultSound) resultSound.play();

  let bestTrait = Object.keys(traits).reduce((a, b) => (traits[a] > traits[b] ? a : b));

  let personalityMap = {
    extrovert: ["🌞 The Energetic Extrovert", "You love excitement, connection, and lively environments!"],
    introvert: ["🌙 The Calm Introvert", "You enjoy peace, deep thinking, and meaningful conversations."],
    thinker: ["🧠 The Logical Thinker", "You analyze situations with precision and reason."],
    feeler: ["💖 The Empathetic Feeler", "You understand emotions deeply and value kindness."],
    creative: ["🎨 The Creative Dreamer", "You see beauty, ideas, and art in everything."],
    leader: ["🦁 The Confident Leader", "You inspire others and love taking initiative."],
    peacemaker: ["🕊️ The Gentle Peacemaker", "You promote harmony and balance in relationships."],
    adventurer: ["⚡ The Free-Spirited Adventurer", "You crave new experiences and live life to the fullest."],
    nurturer: ["🪴 The Caring Nurturer", "You love supporting, guiding, and taking care of others."]
  };

  let [title, desc] = personalityMap[bestTrait];
  personalityEl.textContent = title;
  descriptionEl.textContent = desc;
}

// 🔁 Restart
restartBtn.addEventListener("click", () => {
  traits = Object.fromEntries(Object.keys(traits).map((k) => [k, 0]));
  questionIndex = 0;
  resultContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  showQuestion();
});

// ▶️ Start
startBtn.addEventListener("click", () => {
  document.getElementById("intro").classList.add("hidden");
  quizContainer.classList.remove("hidden");
  if (bgMusic) bgMusic.play();
  showQuestion();
});

// 🌓 Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "🌙 Dark Mode" : "☀️ Light Mode";
});

// ⌨️ Keyboard Shortcuts
document.addEventListener("keydown", (e) => {
  if (quizContainer.classList.contains("hidden")) return;
  if (e.key.toLowerCase() === "y") handleAnswer("yes");
  if (e.key.toLowerCase() === "n") handleAnswer("no");
});

yesBtn.addEventListener("click", () => handleAnswer("yes"));
noBtn.addEventListener("click", () => handleAnswer("no"));
