import { recordQuizAttempt } from "./storage.js";

export function renderQuizPicker(mount, quizzes, state, navigate) {
  mount.innerHTML = `
    <div class="fade-in space-y-4">
      <h1 class="text-2xl font-bold text-slate-900 dark:text-slate-50">Quizzes</h1>
      <p class="text-slate-600 dark:text-slate-300">Instant feedback. Try again anytime.</p>
      <div class="grid gap-3">
        ${quizzes
          .map(q => {
            const score = state.progress.quizScores[q.id];
            const best = score?.bestScore ?? null;
            const badge = best === null ? "" : best >= q.passingScore ? "Passed" : "In progress";
            const badgeClass = best === null ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200" :
              best >= q.passingScore ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200" :
              "bg-amber-100 text-amber-900 dark:bg-amber-900/30 dark:text-amber-200";
            return `
              <button data-quiz="${q.id}" class="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/40 p-4 hover:shadow-sm transition">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <div class="font-semibold text-slate-900 dark:text-slate-50">${escapeHtml(q.title)}</div>
                    <div class="text-sm text-slate-600 dark:text-slate-300">Difficulty: ${escapeHtml(q.difficulty)} · Pass: ${q.passingScore}%</div>
                  </div>
                  <div class="shrink-0 px-2 py-1 rounded-full text-xs font-semibold ${badgeClass}">${badge || "New"}</div>
                </div>
                ${best === null ? "" : `<div class="mt-2 text-sm text-slate-700 dark:text-slate-200">Best score: <b>${best}%</b></div>`}
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  mount.querySelectorAll("[data-quiz]").forEach(btn => {
    btn.addEventListener("click", () => navigate(`/quizzes/${btn.getAttribute("data-quiz")}`));
  });
}

export function renderQuiz(mount, quiz, state, navigate) {
  let idx = 0;
  let correct = 0;
  let answered = false;

  const answers = [];

  function render() {
    const q = quiz.questions[idx];
    const progress = Math.round(((idx) / quiz.questions.length) * 100);

    mount.innerHTML = `
      <div class="fade-in space-y-4">
        <div class="flex items-center justify-between gap-3">
          <button id="back" class="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:underline">← Back</button>
          <div class="text-sm text-slate-600 dark:text-slate-300">${idx + 1} / ${quiz.questions.length}</div>
        </div>
        <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div class="h-2 bg-teal-500" style="width:${progress}%"></div>
        </div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-slate-50">${escapeHtml(quiz.title)}</h1>
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/40 p-4 space-y-3">
          <div class="font-semibold text-slate-900 dark:text-slate-50">${escapeHtml(q.prompt)}</div>
          <div id="choices" class="grid gap-2"></div>
          <div id="feedback" class="hidden rounded-lg p-3 text-sm"></div>
          <div class="flex items-center justify-between gap-3 pt-1">
            <button id="next" class="ml-auto px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    `;

    mount.querySelector("#back").addEventListener("click", () => navigate("/quizzes"));

    const choicesEl = mount.querySelector("#choices");
    const feedbackEl = mount.querySelector("#feedback");
    const nextBtn = mount.querySelector("#next");

    const choiceButtons = buildChoiceButtons(q);
    choiceButtons.forEach(b => choicesEl.appendChild(b));

    function answer(isCorrect) {
      if (answered) return;
      answered = true;
      if (isCorrect) correct += 1;
      answers[idx] = isCorrect;

      feedbackEl.classList.remove("hidden");
      feedbackEl.className = `rounded-lg p-3 text-sm ${isCorrect
        ? "bg-emerald-100 text-emerald-950 dark:bg-emerald-900/30 dark:text-emerald-200"
        : "bg-rose-100 text-rose-950 dark:bg-rose-900/30 dark:text-rose-200"}`;
      feedbackEl.innerHTML = `
        <div class="font-semibold">${isCorrect ? "Correct!" : "Not quite."}</div>
        <div class="mt-1">${escapeHtml(q.explain || "")}</div>
      `;

      nextBtn.disabled = false;
      nextBtn.textContent = idx === quiz.questions.length - 1 ? "Finish" : "Next";

      choiceButtons.forEach(btn => (btn.disabled = true));
    }

    choiceButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-value");
        const isCorrect = value === "true";
        answer(isCorrect);
      });
    });

    nextBtn.addEventListener("click", () => {
      if (!answered) return;
      if (idx < quiz.questions.length - 1) {
        idx += 1;
        answered = false;
        render();
      } else {
        renderResults();
      }
    });
  }

  function renderResults() {
    const percent = Math.round((correct / quiz.questions.length) * 100);
    const passed = percent >= quiz.passingScore;
    recordQuizAttempt(state, quiz.id, percent, passed);

    mount.innerHTML = `
      <div class="fade-in space-y-4">
        <button id="back" class="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:underline">← Back to quizzes</button>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-slate-50">Results</h1>
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/40 p-4">
          <div class="text-lg font-semibold text-slate-900 dark:text-slate-50">${escapeHtml(quiz.title)}</div>
          <div class="mt-2 text-slate-700 dark:text-slate-200">Score: <b>${percent}%</b> (${correct}/${quiz.questions.length})</div>
          <div class="mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
            passed
              ? "bg-emerald-100 text-emerald-950 dark:bg-emerald-900/30 dark:text-emerald-200"
              : "bg-amber-100 text-amber-950 dark:bg-amber-900/30 dark:text-amber-200"
          }">${passed ? "Passed" : "Try again"}</div>
          <div class="mt-3 text-sm text-slate-600 dark:text-slate-300">${passed ? "Nice work. Keep learning!" : "Review the lessons and retry anytime."}</div>
          <div class="mt-4 flex flex-wrap gap-2">
            <button id="retry" class="px-4 py-2 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-500">Retry</button>
            <button id="goProgress" class="px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold">View Progress</button>
          </div>
        </div>
      </div>
    `;

    mount.querySelector("#back").addEventListener("click", () => navigate("/quizzes"));
    mount.querySelector("#retry").addEventListener("click", () => navigate(`/quizzes/${quiz.id}`));
    mount.querySelector("#goProgress").addEventListener("click", () => navigate("/progress"));
  }

  function buildChoiceButtons(question) {
    if (question.type === "truefalse") {
      const correctTrue = question.answer === true;
      return [
        btn("True", correctTrue),
        btn("False", !correctTrue)
      ];
    }
    // mcq
    return (question.choices || []).map((c, i) => btn(c, i === question.answerIndex));
  }

  function btn(label, isCorrect) {
    const b = document.createElement("button");
    b.type = "button";
    b.className =
      "w-full text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/20 px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 transition";
    b.textContent = label;
    b.setAttribute("data-value", String(isCorrect));
    return b;
  }

  render();
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

