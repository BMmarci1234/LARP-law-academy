export function renderMiniQuiz(mount, miniQuiz, { onPass, onAttempt } = {}) {
  if (!mount) return;
  if (!miniQuiz || !Array.isArray(miniQuiz.questions) || miniQuiz.questions.length === 0) {
    mount.innerHTML = "";
    return;
  }

  const pass = Number(miniQuiz.passingScore || 70);
  const questions = miniQuiz.questions;

  let idx = 0;
  let correct = 0;
  let answered = false;

  function render() {
    const q = questions[idx];
    const progress = Math.round((idx / questions.length) * 100);

    mount.innerHTML = `
      <div class="glass-card rounded-2xl p-5">
        <div class="flex items-center justify-between gap-3">
          <div>
            <div class="text-xs font-extrabold text-white/70">Mini quiz</div>
            <div class="text-lg font-black text-white">${idx + 1}/${questions.length}</div>
          </div>
          <div class="text-xs font-extrabold text-white/70">Pass: ${pass}%</div>
        </div>

        <div class="mt-3 w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
          <div class="h-2.5 bg-brand-600" style="width:${progress}%"></div>
        </div>

        <div class="mt-4 font-extrabold text-white">${escapeHtml(q.prompt)}</div>
        <div id="choices" class="mt-3 grid gap-2"></div>

        <div id="feedback" class="hidden mt-3 rounded-xl p-3 text-sm"></div>

        <div class="mt-4 flex items-center justify-end gap-2">
          <button id="next" class="px-4 py-3 rounded-xl bg-white text-brand-950 font-extrabold disabled:opacity-50" type="button" disabled>
            ${idx === questions.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    `;

    const choicesEl = mount.querySelector("#choices");
    const feedbackEl = mount.querySelector("#feedback");
    const nextBtn = mount.querySelector("#next");

    const buttons = (q.choices || []).map((choice, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className =
        "hover-lift w-full text-left rounded-xl bg-white/10 border border-white/10 px-4 py-3 font-extrabold text-white";
      b.textContent = choice;
      b.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const isCorrect = i === q.answerIndex;
        if (isCorrect) correct += 1;

        feedbackEl.classList.remove("hidden");
        feedbackEl.className =
          "mt-3 rounded-xl p-3 text-sm " +
          (isCorrect
            ? "bg-emerald-500/15 border border-emerald-300/20 text-emerald-100"
            : "bg-rose-500/15 border border-rose-300/20 text-rose-100");
        feedbackEl.innerHTML = `
          <div class="font-extrabold">${isCorrect ? "Correct!" : "Not quite."}</div>
          <div class="mt-1 text-white/90">${escapeHtml(q.explain || "")}</div>
        `;

        buttons.forEach(x => (x.disabled = true));
        nextBtn.disabled = false;
      });
      return b;
    });

    buttons.forEach(b => choicesEl.appendChild(b));

    nextBtn.addEventListener("click", () => {
      if (!answered) return;
      if (idx < questions.length - 1) {
        idx += 1;
        answered = false;
        render();
      } else {
        renderResult();
      }
    });
  }

  function renderResult() {
    const percent = Math.round((correct / questions.length) * 100);
    const passed = percent >= pass;
    if (onAttempt) onAttempt({ percent, passed, correct, total: questions.length });

    mount.innerHTML = `
      <div class="glass-card rounded-2xl p-5">
        <div class="text-xs font-extrabold text-white/70">Mini quiz result</div>
        <div class="mt-1 text-3xl font-black text-white">${percent}%</div>
        <div class="mt-1 text-white/80 text-sm">${correct}/${questions.length} correct</div>

        <div class="mt-3 inline-flex items-center px-3 py-1 rounded-full text-sm font-extrabold ${
          passed ? "bg-emerald-500/15 border border-emerald-300/20 text-emerald-100" : "bg-amber-500/15 border border-amber-300/20 text-amber-100"
        }">
          ${passed ? "Passed" : "Try again"}
        </div>

        <div class="mt-4 flex flex-wrap gap-2">
          <button id="retry" class="px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white font-extrabold hover:bg-white/15" type="button">Retry</button>
          ${passed ? `<button id="continue" class="px-4 py-3 rounded-xl bg-white text-brand-950 font-extrabold" type="button">Continue</button>` : ""}
        </div>
      </div>
    `;

    mount.querySelector("#retry").addEventListener("click", () => {
      idx = 0;
      correct = 0;
      answered = false;
      render();
    });
    const cont = mount.querySelector("#continue");
    if (cont) {
      cont.addEventListener("click", () => onPass && onPass({ percent, passed: true }));
    }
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
