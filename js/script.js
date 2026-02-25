const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const metaEl = document.getElementById("meta");
const card = document.getElementById("card");
const cardInner = document.getElementById("cardInner");

let questions = [];
let idx = 0;

function loadQuestions() {
  fetch("questions.json")
    .then((r) => {
      if (!r.ok) throw new Error("Faylni yuklab bo‘lmadi");
      return r.json();
    })
    .then((data) => {
      questions = data;
      if (!questions.length) throw new Error("Savollar topilmadi");
      idx = 0;
      showCard();
    })
    .catch((err) => {
      questionEl.textContent = "Xato: " + err.message;
      answerEl.textContent = "";
      metaEl.textContent = "";
    });
}

function showCard(opts = { animate: true }) {
  const q = questions[idx];
  if (!q) return;

  // animate out then in
  if (opts.animate) {
    card.classList.remove("card-enter");
    card.classList.add("card-exit");
    setTimeout(() => {
      card.classList.remove("card-exit");
      updateContent(q);
      card.classList.add("card-enter");
    }, 300);
  } else {
    updateContent(q);
  }
}

function updateContent(q) {
  questionEl.textContent = q.question;
  answerEl.textContent = q.answer;
  metaEl.textContent = `Qiyinlik: ${q.difficulty || "qiyin"} · Teglar: ${(q.tags || []).join(", ")}`;
  // Ensure back face is hidden
  card.classList.remove("flipped");
}

document.getElementById("show").addEventListener("click", () => {
  card.classList.toggle("flipped");
});

document.getElementById("next").addEventListener("click", () => {
  idx = (idx + 1) % questions.length;
  showCard();
});
document.getElementById("prev").addEventListener("click", () => {
  idx = (idx - 1 + questions.length) % questions.length;
  showCard();
});
document.getElementById("random").addEventListener("click", () => {
  idx = Math.floor(Math.random() * questions.length);
  showCard();
});

// keyboard shortcuts
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") document.getElementById("next").click();
  if (e.key === "ArrowLeft") document.getElementById("prev").click();
  if (e.key === " ") {
    e.preventDefault();
    document.getElementById("show").click();
  }
});

// load on start
loadQuestions();
