const data = [
  { te: "అమ్మ", en: "mother" },
  { te: "నాన్న", en: "father" },
  { te: "పుస్తకం", en: "book" },
  { te: "పాఠశాల", en: "school" },
  { te: "నీరు", en: "water" },
  { te: "ఆహారం", en: "food" },
  { te: "మిత్రుడు", en: "friend" },
  { te: "ఉపాధ్యాయుడు", en: "teacher" },
  { te: "సమయం", en: "time" },
  { te: "ఇల్లు", en: "home" },
  { te: "చదువు", en: "study" },
  { te: "గణితం", en: "mathematics" },
  { te: "సూర్యుడు", en: "sun" },
  { te: "చంద్రుడు", en: "moon" },
  { te: "పండు", en: "fruit" }
];

const vowels = "అ ఆ ఇ ఈ ఉ ఊ ఋ ఎ ఏ ఐ ఒ ఓ ఔ అం అః";
const consonants = "క ఖ గ ఘ ఙ చ ఛ జ ఝ ఞ ట ఠ డ ఢ ణ త థ ద ధ న ప ఫ బ భ మ య ర ల వ శ ష స హ ళ క్ష ఱ";
const gunintalu = "క కా కి కీ కు కూ కె కే కై కొ కో కౌ కం కః";

const searchInput = document.getElementById("search");
const resultsEl = document.getElementById("results");
const vowelsEl = document.getElementById("vowels");
const consonantsEl = document.getElementById("consonants");
const gunintaluEl = document.getElementById("gunintalu");

const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

const minuteWordEl = document.getElementById("minute-word");
const minuteMeaningEl = document.getElementById("minute-meaning");
const wordTimerEl = document.getElementById("word-timer");
const nextWordBtn = document.getElementById("next-word");
const speakWordBtn = document.getElementById("speak-word");

const quizTimeEl = document.getElementById("quiz-time");
const quizScoreEl = document.getElementById("quiz-score");
const quizBestEl = document.getElementById("quiz-best");
const quizQuestionEl = document.getElementById("quiz-question");
const quizOptionsEl = document.getElementById("quiz-options");
const quizStatusEl = document.getElementById("quiz-status");
const quizStartBtn = document.getElementById("quiz-start");
const quizRestartBtn = document.getElementById("quiz-restart");

const taskKey = "teluguToolkitTasks";
const quizBestKey = "teluguToolkitQuizBest";

vowelsEl.textContent = vowels;
consonantsEl.textContent = consonants;
gunintaluEl.textContent = gunintalu;

function renderResults(query = "") {
  const q = query.trim().toLowerCase();
  resultsEl.innerHTML = "";

  const filtered = q
    ? data.filter((item) => item.te.includes(q) || item.en.toLowerCase().includes(q))
    : data.slice(0, 6);

  if (!filtered.length) {
    resultsEl.innerHTML = "<div class='result-item'>No matching word found.</div>";
    return;
  }

  filtered.forEach((item) => {
    const row = document.createElement("div");
    row.className = "result-item";
    row.textContent = `${item.te} - ${item.en}`;
    resultsEl.appendChild(row);
  });
}

searchInput.addEventListener("input", () => renderResults(searchInput.value));

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(taskKey) || "[]");
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(taskKey, JSON.stringify(tasks));
}

function renderTasks() {
  const tasks = loadTasks();
  taskList.innerHTML = "";

  tasks.forEach((task, idx) => {
    const li = document.createElement("li");
    li.className = `task ${task.done ? "done" : ""}`;

    const text = document.createElement("span");
    text.textContent = task.text;

    const actions = document.createElement("div");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = task.done ? "Undo" : "Done";
    doneBtn.addEventListener("click", () => {
      const next = loadTasks();
      next[idx].done = !next[idx].done;
      saveTasks(next);
      renderTasks();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      const next = loadTasks();
      next.splice(idx, 1);
      saveTasks(next);
      renderTasks();
    });

    actions.append(doneBtn, delBtn);
    li.append(text, actions);
    taskList.appendChild(li);
  });
}

addTaskBtn.addEventListener("click", () => {
  const value = taskInput.value.trim();
  if (!value) return;
  const tasks = loadTasks();
  tasks.push({ text: value, done: false });
  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
});

let minuteWord = data[0];
let secondsLeft = 60;

function pickWord() {
  minuteWord = data[Math.floor(Math.random() * data.length)];
  minuteWordEl.textContent = minuteWord.te;
  minuteMeaningEl.textContent = minuteWord.en;
  secondsLeft = 60;
  wordTimerEl.textContent = String(secondsLeft);
}

function speakWord() {
  if (!window.speechSynthesis) return;
  const ut = new SpeechSynthesisUtterance(minuteWord.te);
  ut.lang = "te-IN";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(ut);
}

setInterval(() => {
  secondsLeft -= 1;
  if (secondsLeft <= 0) {
    pickWord();
  }
  wordTimerEl.textContent = String(secondsLeft);
}, 1000);

nextWordBtn.addEventListener("click", pickWord);
speakWordBtn.addEventListener("click", speakWord);

let quizTime = 30;
let quizScore = 0;
let quizRunning = false;
let quizTimer = null;
let currentAnswer = "";

function getBestScore() {
  return Number(localStorage.getItem(quizBestKey) || 0);
}

function updateBestScore(score) {
  const best = getBestScore();
  if (score > best) {
    localStorage.setItem(quizBestKey, String(score));
  }
  quizBestEl.textContent = String(getBestScore());
}

function pickQuizQuestion() {
  const type = Math.random() > 0.5 ? "te-to-en" : "en-to-te";
  const answerItem = data[Math.floor(Math.random() * data.length)];
  currentAnswer = type === "te-to-en" ? answerItem.en : answerItem.te;

  quizQuestionEl.textContent = type === "te-to-en"
    ? `Meaning of: ${answerItem.te}`
    : `Telugu word for: ${answerItem.en}`;

  const options = [currentAnswer];
  while (options.length < 4) {
    const optItem = data[Math.floor(Math.random() * data.length)];
    const candidate = type === "te-to-en" ? optItem.en : optItem.te;
    if (!options.includes(candidate)) options.push(candidate);
  }

  options.sort(() => Math.random() - 0.5);
  quizOptionsEl.innerHTML = "";
  options.forEach((option) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.addEventListener("click", () => {
      if (!quizRunning) return;
      if (option === currentAnswer) {
        quizScore += 1;
        quizStatusEl.textContent = "Correct";
      } else {
        quizStatusEl.textContent = "Wrong";
      }
      quizScoreEl.textContent = String(quizScore);
      pickQuizQuestion();
    });
    quizOptionsEl.appendChild(btn);
  });
}

function stopQuiz() {
  quizRunning = false;
  if (quizTimer) clearInterval(quizTimer);
  quizTimer = null;
  updateBestScore(quizScore);
  quizStatusEl.textContent = `Time up. Final Score: ${quizScore}`;
}

function startQuiz() {
  quizTime = 30;
  quizScore = 0;
  quizRunning = true;
  quizTimeEl.textContent = String(quizTime);
  quizScoreEl.textContent = String(quizScore);
  quizStatusEl.textContent = "Quiz started";
  pickQuizQuestion();

  if (quizTimer) clearInterval(quizTimer);
  quizTimer = setInterval(() => {
    quizTime -= 1;
    quizTimeEl.textContent = String(quizTime);
    if (quizTime <= 0) {
      stopQuiz();
    }
  }, 1000);
}

quizStartBtn.addEventListener("click", startQuiz);
quizRestartBtn.addEventListener("click", startQuiz);

renderResults();
renderTasks();
pickWord();
quizBestEl.textContent = String(getBestScore());
