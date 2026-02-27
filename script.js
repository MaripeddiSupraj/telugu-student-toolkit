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
  { te: "గణితం", en: "mathematics" }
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

const taskKey = "teluguToolkitTasks";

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

renderResults();
renderTasks();
