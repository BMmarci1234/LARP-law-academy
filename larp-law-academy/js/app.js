import { loadAllData, getTipOfDay } from "./data.js";
import {
  loadState,
  saveState,
  resetState,
  markLessonComplete,
  isLessonComplete,
  recordLessonQuizAttempt,
  computeStats
} from "./storage.js";
import { renderQuiz, renderQuizPicker } from "./quiz.js";
import { renderMiniQuiz } from "./miniQuiz.js";

const appEl = document.getElementById("app");
const themeToggle = document.getElementById("themeToggle");
const menuBtn = document.getElementById("menuBtn");
const drawerOverlay = document.getElementById("drawerOverlay");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerClose = document.getElementById("drawerClose");

let data = { modules: [], quizzes: [], tips: [] };
let state = loadState();

boot();

async function boot() {
  wireMobileDrawer();
  wireThemeButton();
  setActiveNav();
  window.addEventListener("hashchange", () => {
    setActiveNav();
    renderRoute();
  });

  try {
    data = await loadAllData();
  } catch (e) {
    appEl.innerHTML = errorCard("Could not load site data. Check your internet connection, then refresh.");
    console.error(e);
    return;
  }

  if (!location.hash) location.hash = "#/home";
  renderRoute();
}

function navigate(path) {
  location.hash = "#" + path;
}

function renderRoute() {
  const path = (location.hash || "#/home").replace(/^#/, "");
  const parts = path.split("/").filter(Boolean);
  const route = parts[0] || "home";

  if (route === "home") return renderHome();
  if (route === "learn") return renderLearn(parts);
  if (route === "quizzes") return renderQuizzes(parts);
  if (route === "government") return renderCategory("Government");
  if (route === "police") return renderCategory("Police");
  if (route === "courts") return renderCategory("Courts");
  if (route === "resources") return renderResources();
  if (route === "progress") return renderProgress();

  appEl.innerHTML = errorCard("Page not found.");
}

function renderHome() {
  const stats = computeStats(data, state);
  const tipOfDay = getTipOfDay(data.tips);
  const recommended = getRecommendedModules(data.modules, state).slice(0, 2);
  const nextTarget = getNextLessonTarget(data.modules, state);

  appEl.innerHTML = `
    <section class="fade-in space-y-4">
      <!-- Hero -->
      <div class="relative overflow-hidden rounded-3xl border border-white/10">
        <img src="./assets/images/hero-bg.jpg" alt="Los Angeles skyline" class="absolute inset-0 h-full w-full object-cover opacity-70" onerror="this.style.display='none'" />
        <div class="absolute inset-0 bg-gradient-to-br from-brand-950/90 via-brand-900/75 to-brand-600/30"></div>
        <div class="relative p-6 sm:p-10">
          <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div class="max-w-2xl">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold text-white/90">
                Free · Mobile-first · Made for roleplay
              </div>
              <h1 class="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-white">
                LARP Law Academy
              </h1>
              <p class="mt-3 text-white/90 text-sm sm:text-lg">
                Master US Law & Government for Better Roleplay in Los Angeles.
              </p>

              <div class="mt-5 flex flex-wrap gap-2">
                <a href="#/learn" class="hover-lift px-5 py-3 rounded-2xl bg-white text-brand-950 font-extrabold">Start Learning</a>
                <a href="#/quizzes" class="hover-lift px-5 py-3 rounded-2xl bg-black/25 text-white font-extrabold border border-white/20">Try a Quiz</a>
              </div>

              <div class="mt-6 grid sm:grid-cols-3 gap-2">
                ${miniStat("31,000+", "Discord members")}
                ${miniStat("1,247", "Completed Foundations")}
                ${miniStat("Fast", "Phone-friendly lessons")}
              </div>
            </div>

            <div class="glass-card rounded-2xl p-4 w-full max-w-md border border-white/12">
              <div class="flex items-center justify-between gap-3">
                <div>
                  <div class="text-xs font-extrabold text-white/75">Your progress</div>
                  <div class="mt-1 text-2xl font-black text-white">${stats.lessonPercent}%</div>
                  <div class="text-sm text-white/80">${stats.completedLessons}/${stats.totalLessons} main lessons</div>
                </div>
                ${progressRing(stats.lessonPercent)}
              </div>
              <div class="mt-4 grid grid-cols-2 gap-2">
                <a href="#/progress" class="hover-lift text-center px-4 py-3 rounded-xl bg-white/10 border border-white/10 font-extrabold text-white">Progress</a>
                <a href="#/resources" class="hover-lift text-center px-4 py-3 rounded-xl bg-white/10 border border-white/10 font-extrabold text-white">Search</a>
              </div>
              <div class="mt-3 text-xs text-white/70">
                Saved on this device. You can reset anytime.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid lg:grid-cols-3 gap-4">
        <!-- Daily tip carousel -->
        <div class="glass-card rounded-2xl p-5 hover-lift">
          <div class="flex items-center justify-between gap-3">
            <div class="text-sm font-extrabold text-white/80">Daily law tip</div>
            <div class="flex gap-2">
              <button id="tipPrev" class="px-3 py-2 rounded-xl bg-white/10 border border-white/10 font-extrabold text-white" type="button">←</button>
              <button id="tipNext" class="px-3 py-2 rounded-xl bg-white/10 border border-white/10 font-extrabold text-white" type="button">→</button>
            </div>
          </div>
          <div id="tipText" class="mt-3 text-white text-lg font-bold leading-snug">${escapeHtml(tipOfDay)}</div>
          <div class="mt-3 text-xs text-white/70">Short, simple, and roleplay-friendly.</div>
        </div>

        <!-- Recommended -->
        <div class="glass-card rounded-2xl p-5 hover-lift">
          <div class="text-sm font-extrabold text-white/80">Recommended next</div>
          <div class="mt-3 grid gap-2">
            ${
              recommended.length
                ? recommended.map(m => recommendedCard(m, state)).join("")
                : `<div class="text-white/80 text-sm">You’re up to date. Try a quiz!</div>`
            }
          </div>
        </div>

        <!-- Announcements -->
        <div class="glass-card rounded-2xl p-5 hover-lift">
          <div class="flex items-center justify-between">
            <div class="text-sm font-extrabold text-white/80">Government news (placeholder)</div>
            <img src="./assets/images/LARP_GOV_LOGO.png" alt="LA government logo" class="h-9 w-9 rounded-xl bg-white/10 border border-white/10 object-contain" onerror="this.style.display='none'" />
          </div>
          <div class="mt-3 grid gap-2 text-sm text-white/85">
            ${newsItem("Election week starts soon. Check the schedule in Discord.")}
            ${newsItem("New police SOP updates: traffic stops and searches.")}
            ${newsItem("Court RP tips: organize evidence before trial.")}
          </div>
          <div class="mt-3 text-xs text-white/70">Later we can connect this to a JSON feed or manual updates.</div>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-4">
        <div class="rounded-2xl border border-slate-200/40 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5">
          <div class="text-sm font-extrabold text-slate-700 dark:text-white/80">Quick links</div>
          <div class="mt-3 grid sm:grid-cols-3 gap-2">
            ${quickLink(nextTarget ? `#/learn/${nextTarget.module.id}/${nextTarget.lessonIndex}` : "#/progress", "Next Lesson")}
            ${quickLink("#/learn/police-interactions-rights/0", "Police & Rights")}
            ${quickLink("#/quizzes/constitutional-basics-quiz", "Quiz: Rights")}
          </div>
        </div>
        <div class="rounded-2xl border border-slate-200/40 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5">
          <div class="text-sm font-extrabold text-slate-700 dark:text-white/80">Try it now</div>
          <div class="mt-2 text-slate-600 dark:text-white/70 text-sm">
            Want a username? We can add “Guest123” (or your Roblox name) and keep progress per user later.
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <a href="#/learn" class="hover-lift px-4 py-3 rounded-xl bg-brand-600 text-brand-950 font-extrabold">Open Learn Hub</a>
            <a href="#/resources" class="hover-lift px-4 py-3 rounded-xl bg-slate-900 text-white dark:bg-white/10 dark:text-white font-extrabold border border-slate-800/30 dark:border-white/10">Search Terms</a>
          </div>
        </div>
      </div>
    </section>
  `;

  wireTipCarousel(data.tips);
}

function renderLearn(parts) {
  // Routes:
  // #/learn (list)
  // #/learn/:moduleId/:lessonIndex
  const moduleId = parts[1] || null;
  const lessonIndex = parts[2] ? Number(parts[2]) : 0;

  if (!moduleId) return renderModuleList("Learn");

  const module = data.modules.find(m => m.id === moduleId);
  if (!module) {
    appEl.innerHTML = errorCard("Module not found.");
    return;
  }

  const lesson = module.lessons[lessonIndex];
  if (!lesson) {
    appEl.innerHTML = errorCard("Lesson not found.");
    return;
  }

  if (!isLessonUnlocked(data.modules, state, module.id, lessonIndex)) {
    const next = getNextLessonTarget(data.modules, state);
    appEl.innerHTML = `
      <section class="fade-in space-y-4">
        <div class="glass-card rounded-2xl p-6">
          <div class="text-xs font-extrabold text-white/70">Locked lesson</div>
          <h1 class="mt-2 text-2xl font-black text-white">Finish the earlier lesson first</h1>
          <p class="mt-2 text-white/80">The academy unlocks one lesson at a time so new players do not get lost.</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <a href="#/learn" class="px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white font-extrabold hover:bg-white/15">Back to Learn</a>
            ${next ? `<a href="#/learn/${next.module.id}/${next.lessonIndex}" class="px-4 py-3 rounded-xl bg-white text-brand-950 font-extrabold">Go to Next Lesson</a>` : ""}
          </div>
        </div>
      </section>
    `;
    return;
  }

  const completed = isLessonComplete(state, module.id, lesson.id);
  const hasStructured = Array.isArray(lesson.sections);
  const hasPrev = lessonIndex > 0;
  const hasNext = lessonIndex < module.lessons.length - 1;

  if (hasStructured) {
    appEl.innerHTML = `
      <section class="fade-in space-y-4">
        <div class="flex items-center justify-between gap-3">
          <button class="text-sm font-extrabold text-slate-700 dark:text-white/80 hover:underline" id="backToModules">← Back</button>
          <div class="text-sm text-slate-600 dark:text-white/70">${lessonIndex + 1}/${module.lessons.length}</div>
        </div>

        <div class="relative overflow-hidden rounded-3xl border border-white/10">
          ${lesson.heroImage ? `<img src="${escapeAttr(lesson.heroImage)}" alt="" class="absolute inset-0 h-full w-full object-cover opacity-70" />` : ""}
          <div class="absolute inset-0 bg-gradient-to-br from-brand-950/90 via-brand-900/70 to-brand-600/20"></div>
          <div class="relative p-6 sm:p-8">
            <div class="text-xs font-extrabold text-white/75">${escapeHtml(module.title)}</div>
            <h1 class="mt-2 text-2xl sm:text-4xl font-black text-white">${escapeHtml(lesson.title)}</h1>
            <p class="mt-3 max-w-3xl text-white/90">${escapeHtml(lesson.intro || "")}</p>

            <div class="mt-5 flex flex-wrap gap-2">
              <button id="slidesBtn" class="hover-lift px-4 py-3 rounded-2xl bg-white text-brand-950 font-extrabold" type="button">View as Slides</button>
              <a href="#mini-quiz" class="hover-lift px-4 py-3 rounded-2xl bg-white/10 border border-white/10 text-white font-extrabold">Jump to Quiz</a>
              <div class="ml-auto inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold ${
                completed ? "bg-emerald-500/15 border border-emerald-300/20 text-emerald-100" : "bg-white/10 border border-white/10 text-white/80"
              }">${completed ? "Completed" : "Not completed yet"}</div>
            </div>
          </div>
        </div>

        <div class="grid gap-4">
          ${(lesson.sections || [])
            .map((s, i) => `
              <div class="glass-card rounded-2xl p-5">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <div class="text-xs font-extrabold text-white/70">Section ${i + 1}</div>
                    <div class="mt-1 text-xl font-black text-white">${escapeHtml(s.heading || "")}</div>
                  </div>
                </div>
                ${s.image ? `<img class="mt-4 w-full rounded-2xl border border-white/10" src="${escapeAttr(s.image)}" alt="" />` : ""}
                <ul class="mt-4 space-y-2 text-white/85">
                  ${(s.bullets || []).map(b => `<li class="flex gap-2"><span class="mt-2 h-2 w-2 rounded-full bg-brand-600 shrink-0"></span><span class="font-semibold">${escapeHtml(b)}</span></li>`).join("")}
                </ul>
              </div>
            `)
            .join("")}
        </div>

        ${lesson.roleplayTip ? `
          <div class="roleplay-tip rounded-2xl p-5">
            <div class="text-xs font-extrabold text-cyan-100/80">LARP ROLEPLAY TIP</div>
            <div class="mt-2 text-lg font-black text-white">${escapeHtml(lesson.roleplayTip)}</div>
          </div>
        ` : ""}

        <div class="grid lg:grid-cols-2 gap-4">
          <div class="rounded-2xl border border-slate-200/50 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5">
            <div class="text-sm font-black text-slate-900 dark:text-white">Why this matters in LARP</div>
            <ul class="mt-3 space-y-2">
              ${(lesson.whyThisMatters || []).map(x => `<li class="text-slate-700 dark:text-white/80 font-semibold">• ${escapeHtml(x)}</li>`).join("")}
            </ul>
          </div>
          <div class="rounded-2xl border border-slate-200/50 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5">
            <div class="text-sm font-black text-slate-900 dark:text-white">Real life vs LARP</div>
            <div class="mt-3 grid gap-3">
              ${(lesson.realVsLarp || []).map(x => `
                <div class="rounded-xl border border-slate-200/60 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4">
                  <div class="text-xs font-extrabold text-slate-600 dark:text-white/70">Real life</div>
                  <div class="mt-1 font-semibold text-slate-800 dark:text-white/85">${escapeHtml(x.real)}</div>
                  <div class="mt-3 text-xs font-extrabold text-slate-600 dark:text-white/70">LARP</div>
                  <div class="mt-1 font-semibold text-slate-800 dark:text-white/85">${escapeHtml(x.larp)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="rounded-2xl border border-slate-200/50 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5">
          <div class="text-sm font-black text-slate-900 dark:text-white">Key terms (tap a term)</div>
          <div class="mt-3 flex flex-wrap gap-2">
            ${(lesson.keyTerms || [])
              .map((t, i) => `
                <button data-term="${i}" class="hover-lift px-4 py-2 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200/70 dark:border-white/10 text-slate-900 dark:text-white font-extrabold text-sm" type="button">
                  ${escapeHtml(t.term)}
                </button>
              `)
              .join("")}
          </div>
          <div class="mt-3 text-sm text-slate-600 dark:text-white/70">Tip: learn these words to win cases faster.</div>
        </div>

        <div class="rounded-2xl border border-slate-200/50 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5">
          <div class="text-sm font-black text-slate-900 dark:text-white">LARP roleplay examples</div>
          <div class="mt-3 grid md:grid-cols-2 gap-3">
            ${(lesson.larpExamples || [])
              .map(ex => `
                <div class="rounded-2xl border border-slate-200/60 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4">
                  <div class="font-black text-slate-900 dark:text-white">${escapeHtml(ex.title)}</div>
                  <ol class="mt-2 space-y-1 text-slate-700 dark:text-white/80 text-sm">
                    ${(ex.steps || []).map(s => `<li>• ${escapeHtml(s)}</li>`).join("")}
                  </ol>
                </div>
              `)
              .join("")}
          </div>
        </div>

        <div id="mini-quiz" class="scroll-mt-24"></div>
        <div id="miniQuizMount"></div>

        <div class="flex flex-wrap items-center gap-2">
          <button id="prevLesson" class="px-4 py-3 rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/10 font-extrabold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/15 disabled:opacity-50" type="button" ${hasPrev ? "" : "disabled"}>Prev lesson</button>
          <button id="nextLesson" class="px-4 py-3 rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/10 font-extrabold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/15 disabled:opacity-50" type="button" ${hasNext ? "" : "disabled"}>Next lesson</button>
          <div class="ml-auto text-sm text-slate-600 dark:text-white/70">${completed ? "Completed on this device." : "Pass the mini quiz to complete."}</div>
        </div>
      </section>
    `;

    document.getElementById("backToModules").addEventListener("click", () => navigate("/learn"));
    document.getElementById("prevLesson").addEventListener("click", () => hasPrev && navigate(`/learn/${moduleId}/${lessonIndex - 1}`));
    document.getElementById("nextLesson").addEventListener("click", () => hasNext && navigate(`/learn/${moduleId}/${lessonIndex + 1}`));

    // Slides
    document.getElementById("slidesBtn")?.addEventListener("click", () => openSlidesModal(lesson));

    // Glossary popups
    document.querySelectorAll("[data-term]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-term"));
        const term = (lesson.keyTerms || [])[i];
        if (term) openTermModal(term);
      });
    });

    // Mini quiz
    const miniMount = document.getElementById("miniQuizMount");
    renderMiniQuiz(miniMount, lesson.miniQuiz, {
      onAttempt: ({ percent, passed }) => {
        recordLessonQuizAttempt(state, module.id, lesson.id, percent, passed);
      },
      onPass: () => {
        markLessonComplete(state, module.id, lesson.id);
        if (hasNext) navigate(`/learn/${moduleId}/${lessonIndex + 1}`);
        else navigate("/progress");
      }
    });
    return;
  }

  // Legacy lesson renderer (older content)
  const cards = Array.isArray(lesson.cards) ? lesson.cards : [];
  const realVs = Array.isArray(lesson.realVsRoleplay) ? lesson.realVsRoleplay : [];
  const keyTerms = Array.isArray(lesson.keyTerms) ? lesson.keyTerms : [];

  appEl.innerHTML = `
      <section class="fade-in space-y-4">
        <div class="flex items-center justify-between gap-3">
          <button class="text-sm font-bold text-slate-700 dark:text-slate-200 hover:underline" id="backToModules">← Back</button>
          <div class="text-sm text-slate-600 dark:text-slate-300">${lessonIndex + 1}/${module.lessons.length}</div>
        </div>

        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/40 p-5">
          <div class="text-sm font-extrabold text-slate-600 dark:text-slate-300">${escapeHtml(module.title)}</div>
          <h1 class="mt-1 text-2xl font-extrabold text-slate-900 dark:text-slate-50">${escapeHtml(lesson.title)}</h1>

          <div class="mt-4 grid gap-3">
            ${cards
              .map(
                c => `
                  <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/20 p-4">
                    <div class="font-bold text-slate-900 dark:text-slate-50">${escapeHtml(c.heading)}</div>
                    <div class="mt-1 text-slate-700 dark:text-slate-200">${escapeHtml(c.text)}</div>
                  </div>
                `
              )
              .join("")}
          </div>

          <div class="mt-4 grid md:grid-cols-2 gap-3">
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-white/5 p-4">
              <div class="font-extrabold">Real life vs roleplay</div>
              <div class="mt-2 space-y-2">
                ${realVs
                  .map(
                    x => `
                    <div class="text-sm">
                      <div class="font-bold text-slate-700 dark:text-slate-200">Real:</div>
                      <div class="text-slate-700 dark:text-slate-200">${escapeHtml(x.real)}</div>
                      <div class="mt-1 font-bold text-slate-700 dark:text-slate-200">Roleplay:</div>
                      <div class="text-slate-700 dark:text-slate-200">${escapeHtml(x.roleplay)}</div>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-white/5 p-4">
              <div class="font-extrabold">Key terms</div>
              <div class="mt-2 space-y-2">
                ${keyTerms
                  .map(
                    t => `
                    <div class="text-sm">
                      <div class="font-bold text-slate-900 dark:text-slate-50">${escapeHtml(t.term)}</div>
                      <div class="text-slate-700 dark:text-slate-200">${escapeHtml(t.simple)}</div>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <div class="mt-5 flex flex-wrap items-center gap-2">
            <button id="markDone" class="px-4 py-2 rounded-xl font-extrabold ${
              completed
                ? "bg-emerald-100 text-emerald-950 dark:bg-emerald-900/30 dark:text-emerald-200"
                : "bg-teal-600 text-white hover:bg-teal-500"
            }" type="button">
              ${completed ? "Completed" : "Mark as completed"}
            </button>
            <div class="ml-auto flex gap-2">
              <button id="prevLesson" class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 font-bold hover:bg-slate-50 dark:hover:bg-white/10" type="button" ${
                lessonIndex === 0 ? "disabled" : ""
              }>Prev</button>
              <button id="nextLesson" class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 font-bold hover:bg-slate-50 dark:hover:bg-white/10" type="button" ${
                lessonIndex === module.lessons.length - 1 ? "disabled" : ""
              }>Next</button>
            </div>
          </div>
        </div>
      </section>
    `;

  document.getElementById("backToModules").addEventListener("click", () => navigate("/learn"));
  document.getElementById("prevLesson").addEventListener("click", () => {
    if (lessonIndex > 0) navigate(`/learn/${moduleId}/${lessonIndex - 1}`);
  });
  document.getElementById("nextLesson").addEventListener("click", () => {
    if (lessonIndex < module.lessons.length - 1) navigate(`/learn/${moduleId}/${lessonIndex + 1}`);
  });
  document.getElementById("markDone").addEventListener("click", () => {
    markLessonComplete(state, module.id, lesson.id);
    // re-render to show badge
    renderLearn(parts);
  });
}

function renderQuizzes(parts) {
  const quizId = parts[1] || null;
  if (!quizId) return renderQuizPicker(appEl, data.quizzes, state, navigate);

  const quiz = data.quizzes.find(q => q.id === quizId);
  if (!quiz) {
    appEl.innerHTML = errorCard("Quiz not found.");
    return;
  }
  renderQuiz(appEl, quiz, state, navigate);
}

function renderCategory(categoryName) {
  return renderModuleList(categoryName);
}

function renderModuleList(categoryName) {
  const list = data.modules.filter(m => (categoryName === "Learn" ? m.mainCourse : m.category === categoryName));
  const title = categoryName === "Learn" ? "Learn" : categoryName;
  const stats = computeStats(data, state);

  appEl.innerHTML = `
    <section class="fade-in space-y-4">
      <div class="relative overflow-hidden rounded-3xl border border-white/10">
        <div class="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-900/80 to-brand-600/15"></div>
        <div class="relative p-6 sm:p-8 flex items-start justify-between gap-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-black text-white">${escapeHtml(title)}</h1>
            <p class="mt-2 text-white/80 text-sm sm:text-base">${stats.totalLessons} short lessons. Simple English. Roleplay examples.</p>
          </div>
          <div class="hidden sm:flex items-center gap-2">
            <img src="./assets/images/LARP_GOV_LOGO.png" class="h-12 w-12 rounded-2xl bg-white/10 border border-white/10 object-contain" alt="LA government logo" onerror="this.style.display='none'" />
          </div>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-3">
        ${list
          .map(m => {
            const completedCount = Object.keys(state.progress.completedLessons[m.id] || {}).length;
            const percent = m.lessons.length ? Math.round((completedCount / m.lessons.length) * 100) : 0;
            return `
              ${moduleLearningCard(m)}
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function moduleLearningCard(m) {
  const completedCount = Object.keys(state.progress.completedLessons[m.id] || {}).length;
  const percent = m.lessons.length ? Math.round((completedCount / m.lessons.length) * 100) : 0;
  const nextIndex = getNextLessonIndex(m, state);
  const unlocked = isLessonUnlocked(data.modules, state, m.id, nextIndex);
  return `
              <div class="glass-card hover-lift rounded-2xl p-5">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <div class="font-black text-white text-lg">${escapeHtml(m.title)}</div>
                    <div class="mt-1 text-sm text-white/75">${escapeHtml(m.level)} · ${m.estimatedMinutes} min · ${m.lessons.length} lessons</div>
                  </div>
                  <div class="shrink-0 text-right">
                    <div class="text-sm font-black text-white">${percent}%</div>
                    <div class="text-xs text-white/70">${completedCount}/${m.lessons.length}</div>
                  </div>
                </div>
                <div class="mt-4 w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <div class="h-2.5 bg-brand-600" style="width:${percent}%"></div>
                </div>
                <div class="mt-4 flex flex-wrap gap-2">
                  <a href="${unlocked ? `#/learn/${m.id}/${nextIndex}` : "#/learn"}" class="px-4 py-3 rounded-xl ${unlocked ? "bg-white text-brand-950" : "bg-white/10 text-white/60 border border-white/10"} font-extrabold">
                    ${percent >= 100 ? "Review Module" : unlocked ? `Lesson ${nextIndex + 1}` : "Locked"}
                  </a>
                  <span class="px-3 py-3 rounded-xl bg-white/10 border border-white/10 text-xs font-extrabold text-white/70">${m.lessons.length} lessons</span>
                </div>
              </div>
  `;
}

function renderResources() {
  const docs = flattenLessons(data.modules);
  const glossary = buildGlossary(data.modules);

  appEl.innerHTML = `
    <section class="fade-in space-y-4">
      <div class="relative overflow-hidden rounded-3xl border border-white/10">
        <div class="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-900/80 to-brand-600/15"></div>
        <div class="relative p-6 sm:p-8">
          <h1 class="text-2xl sm:text-3xl font-black text-white">Resources</h1>
          <p class="mt-2 text-white/80">Search lessons or open the glossary.</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-2">
        <button id="tabSearch" class="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white font-extrabold" type="button">Search</button>
        <button id="tabGlossary" class="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 font-extrabold hover:bg-white/10" type="button">Glossary</button>
      </div>

      <div id="panelSearch" class="glass-card rounded-2xl p-5">
        <label class="text-sm font-extrabold text-white/80">Search</label>
        <input id="q" class="mt-2 w-full px-4 py-3 rounded-xl border border-white/10 bg-white/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-brand-600/60" placeholder="Example: warrant, detained, bench trial" />
        <div id="results" class="mt-4 grid gap-2"></div>
      </div>

      <div id="panelGlossary" class="hidden glass-card rounded-2xl p-5">
        <div class="flex items-end justify-between gap-3">
          <div>
            <div class="text-sm font-black text-white">Glossary</div>
            <div class="text-sm text-white/70">Tap a term for a quick definition.</div>
          </div>
          <div class="text-xs font-extrabold text-white/70">${glossary.length} terms</div>
        </div>
        <input id="gq" class="mt-3 w-full px-4 py-3 rounded-xl border border-white/10 bg-white/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-brand-600/60" placeholder="Search terms (example: appeal)" />
        <div id="glist" class="mt-4 grid sm:grid-cols-2 gap-2"></div>
      </div>
    </section>
  `;

  const tabSearch = appEl.querySelector("#tabSearch");
  const tabGlossary = appEl.querySelector("#tabGlossary");
  const panelSearch = appEl.querySelector("#panelSearch");
  const panelGlossary = appEl.querySelector("#panelGlossary");

  const q = appEl.querySelector("#q");
  const results = appEl.querySelector("#results");
  const gq = appEl.querySelector("#gq");
  const glist = appEl.querySelector("#glist");

  const setTab = (tab) => {
    const isSearch = tab === "search";
    panelSearch.classList.toggle("hidden", !isSearch);
    panelGlossary.classList.toggle("hidden", isSearch);

    tabSearch.className = isSearch
      ? "px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white font-extrabold"
      : "px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 font-extrabold hover:bg-white/10";
    tabGlossary.className = !isSearch
      ? "px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white font-extrabold"
      : "px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 font-extrabold hover:bg-white/10";
  };

  tabSearch.addEventListener("click", () => setTab("search"));
  tabGlossary.addEventListener("click", () => setTab("glossary"));

  const run = () => {
    const query = q.value.trim().toLowerCase();
    if (!query) {
      results.innerHTML = `<div class="text-sm text-white/70">Type to search.</div>`;
      return;
    }
    const matches = docs
      .filter(d => d.searchText.includes(query))
      .slice(0, 20);
    if (matches.length === 0) {
      results.innerHTML = `<div class="text-sm text-white/70">No results.</div>`;
      return;
    }
    results.innerHTML = matches
      .map(
        m => `
          <a class="hover-lift rounded-2xl bg-white/10 border border-white/10 p-4 transition block" href="#/learn/${m.moduleId}/${m.lessonIndex}">
            <div class="font-black text-white">${escapeHtml(m.lessonTitle)}</div>
            <div class="text-sm text-white/70">${escapeHtml(m.moduleTitle)} · ${escapeHtml(m.category)}</div>
          </a>
        `
      )
      .join("");
  };

  q.addEventListener("input", run);
  run();

  const renderGlossary = () => {
    const query = (gq.value || "").trim().toLowerCase();
    const list = query ? glossary.filter(t => `${t.term} ${t.simple}`.toLowerCase().includes(query)) : glossary;
    glist.innerHTML = list
      .slice(0, 80)
      .map((t, i) => `
        <button data-gterm="${i}" class="hover-lift text-left rounded-2xl bg-white/10 border border-white/10 p-4" type="button">
          <div class="font-black text-white">${escapeHtml(t.term)}</div>
          <div class="mt-1 text-sm text-white/70">${escapeHtml(t.simple)}</div>
        </button>
      `)
      .join("");

    glist.querySelectorAll("[data-gterm]").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const shown = list[idx];
        if (shown) openTermModal(shown);
      });
    });
  };

  gq.addEventListener("input", renderGlossary);
  renderGlossary();
}

function renderProgress() {
  const stats = computeStats(data, state);
  const certificateUnlocked = stats.isMainCourseComplete;

  appEl.innerHTML = `
    <section class="fade-in space-y-4">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h1 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Your Progress</h1>
          <p class="mt-1 text-slate-600 dark:text-white/70">Saved on this device (LocalStorage).</p>
        </div>
        <button id="reset" class="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-extrabold hover:bg-slate-50 dark:hover:bg-white/10" type="button">
          Reset
        </button>
      </div>

      <div class="grid md:grid-cols-3 gap-3">
        <div class="glass-card rounded-2xl p-5 hover-lift">
          <div class="text-sm font-extrabold text-white/80">Lessons</div>
          <div class="mt-2 text-3xl font-black text-white">${stats.lessonPercent}%</div>
          <div class="mt-1 text-sm text-white/70">${stats.completedLessons}/${stats.totalLessons} main course lessons</div>
          <div class="mt-4 w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
            <div class="h-2.5 bg-brand-600" style="width:${stats.lessonPercent}%"></div>
          </div>
        </div>
        <div class="glass-card rounded-2xl p-5 hover-lift">
          <div class="text-sm font-extrabold text-white/80">Quizzes</div>
          <div class="mt-2 text-3xl font-black text-white">${stats.quizzesPassed}/${stats.quizzesTotal}</div>
          <div class="mt-1 text-sm text-white/70">Passed (best score)</div>
          <div class="mt-3">
            <a href="#/quizzes" class="text-sm font-extrabold text-teal-700 dark:text-teal-300 hover:underline">Go to quizzes →</a>
          </div>
        </div>
        <div class="glass-card rounded-2xl p-5 hover-lift">
          <div class="text-sm font-extrabold text-white/80">Certificate</div>
          <div class="mt-2 text-lg font-black text-white">${certificateUnlocked ? "Unlocked" : "Locked"}</div>
          <div class="mt-1 text-sm text-white/70">${certificateUnlocked ? "You finished the main course lessons." : "Finish all main course lessons to unlock."}</div>
          <div class="mt-3 flex flex-wrap gap-2">
            <button id="printCert" class="px-4 py-2 rounded-xl font-extrabold ${certificateUnlocked ? "bg-teal-600 text-white hover:bg-teal-500" : "bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400"}" ${certificateUnlocked ? "" : "disabled"}>Print certificate</button>
          </div>
        </div>
      </div>

      <div class="glass-card rounded-2xl p-5">
        <div class="font-black text-white">Badges (demo)</div>
        <div class="mt-2 grid sm:grid-cols-3 gap-2">
          ${badgeTile(stats.completedLessons >= 1, "Rookie", "Complete 1 lesson")}
          ${badgeTile(stats.completedLessons >= 5, "Cadet", "Complete 5 lessons")}
          ${badgeTile(stats.isMainCourseComplete, "Graduate", "Complete all main lessons")}
        </div>
      </div>
    </section>
  `;

  appEl.querySelector("#reset").addEventListener("click", () => {
    if (!confirm("Reset all progress on this device?")) return;
    resetState();
    state = loadState();
    renderProgress();
  });

  appEl.querySelector("#printCert").addEventListener("click", () => {
    openCertificateWindow();
  });
}

function openCertificateWindow() {
  const w = window.open("", "certificate", "width=900,height=650");
  if (!w) return alert("Popup blocked. Allow popups to print the certificate.");
  w.document.write(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Certificate - LARP Law Academy</title>
        <style>
          body{font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial; background:#0b1220; margin:0; padding:24px;}
          .card{max-width:820px;margin:0 auto;background:white;border-radius:20px;padding:28px;}
          .top{display:flex;align-items:center;justify-content:space-between;gap:16px;}
          .logo{height:54px;width:54px;object-fit:contain;border:1px solid #e2e8f0;border-radius:12px;padding:6px;}
          h1{margin:18px 0 0;font-size:34px;}
          .sub{color:#334155;margin-top:6px;}
          .name{margin-top:18px;font-size:22px;font-weight:800;}
          .box{margin-top:18px;border:2px dashed #0ea5a5;border-radius:16px;padding:16px;}
          .row{display:flex;justify-content:space-between;margin-top:18px;color:#334155;font-size:14px;}
          .btn{margin:18px auto 0; display:block; padding:10px 14px; border-radius:10px; border:0; background:#0ea5a5; color:white; font-weight:800; cursor:pointer;}
          @media print {.btn{display:none;} body{background:white;padding:0;} .card{border-radius:0;}}
        </style>
      </head>
      <body>
        <div class="card">
          <div class="top">
            <div style="display:flex;align-items:center;gap:12px;">
              <img class="logo" src="./assets/images/LARP_LOGO.png" onerror="this.style.display='none'" />
              <div>
                <div style="font-weight:900;letter-spacing:.2px;">LARP Law Academy</div>
                <div style="color:#475569;font-size:14px;">Certificate of Completion</div>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-weight:900;color:#0ea5a5;">Los Angeles Roleplay</div>
              <div style="color:#475569;font-size:12px;">Learning Center</div>
            </div>
          </div>

          <h1>You finished the main course!</h1>
          <div class="sub">This certificate is for roleplay learning. It is not legal advice.</div>

          <div class="box">
            <div style="font-weight:800;color:#0b1220;">Awarded to:</div>
            <div class="name">____________________________</div>
            <div style="color:#475569;margin-top:6px;">(Write your character name or your name)</div>
          </div>

          <div class="row">
            <div>Date: ${new Date().toLocaleDateString()}</div>
            <div>Signature: ____________________</div>
          </div>

          <button class="btn" onclick="window.print()">Print</button>
        </div>
      </body>
    </html>
  `);
  w.document.close();
}

function wireThemeButton() {
  updateThemeButtonText();
  themeToggle.addEventListener("click", () => {
    const current = state.theme === "light" ? "light" : "dark";
    state.theme = current === "dark" ? "light" : "dark";
    saveState(state);
    applyTheme();
    updateThemeButtonText();
  });
  applyTheme();
}

function applyTheme() {
  const theme = state.theme === "light" ? "light" : "dark";
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function updateThemeButtonText() {
  const t = state.theme === "light" ? "light" : "dark";
  themeToggle.textContent = t === "dark" ? "Dark" : "Light";
}

function wireMobileDrawer() {
  if (!menuBtn || !drawerOverlay || !mobileDrawer || !drawerClose) return;

  const open = () => {
    drawerOverlay.classList.remove("hidden");
    mobileDrawer.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    drawerOverlay.classList.add("hidden");
    mobileDrawer.classList.add("hidden");
    document.body.style.overflow = "";
  };

  menuBtn.addEventListener("click", open);
  drawerClose.addEventListener("click", close);
  drawerOverlay.addEventListener("click", close);
  mobileDrawer.querySelectorAll(".drawerLink").forEach(a => a.addEventListener("click", close));
}

function wireTipCarousel(tips) {
  const tipText = document.getElementById("tipText");
  const prev = document.getElementById("tipPrev");
  const next = document.getElementById("tipNext");
  if (!tipText || !prev || !next) return;

  const list = Array.isArray(tips) ? tips : [];
  if (list.length === 0) return;

  let i = Math.floor(Math.random() * list.length);
  tipText.textContent = list[i];

  const show = (dir) => {
    i = (i + dir + list.length) % list.length;
    tipText.textContent = list[i];
  };

  prev.addEventListener("click", () => show(-1));
  next.addEventListener("click", () => show(1));
}

function getRecommendedModules(modules, state) {
  const list = (modules || []).filter(m => m.mainCourse);
  const scored = list.map(m => {
    const done = Object.keys(state.progress.completedLessons[m.id] || {}).length;
    return { m, done };
  });
  const incomplete = scored
    .filter(x => x.done < x.m.lessons.length)
    .sort((a, b) => a.done - b.done);
  return incomplete.map(x => x.m);
}

function recommendedCard(m, state) {
  const completedCount = Object.keys(state.progress.completedLessons[m.id] || {}).length;
  const percent = m.lessons.length ? Math.round((completedCount / m.lessons.length) * 100) : 0;
  const nextIndex = getNextLessonIndex(m, state);
  return `
    <a href="#/learn/${m.id}/${nextIndex}" class="hover-lift block rounded-2xl bg-white/10 border border-white/10 p-4">
      <div class="flex items-start justify-between gap-3">
        <div>
          <div class="font-extrabold text-white">${escapeHtml(m.title)}</div>
          <div class="mt-1 text-xs text-white/70">${escapeHtml(m.level)} · ${m.estimatedMinutes} min</div>
        </div>
        <div class="text-right">
          <div class="text-sm font-black text-white">${percent}%</div>
          <div class="text-xs text-white/70">${completedCount}/${m.lessons.length}</div>
        </div>
      </div>
      <div class="mt-3 w-full h-2 rounded-full bg-white/10 overflow-hidden">
        <div class="h-2 bg-brand-600" style="width:${percent}%"></div>
      </div>
    </a>
  `;
}

function getNextLessonTarget(modules, state) {
  for (const m of modules.filter(x => x.mainCourse)) {
    const idx = getNextLessonIndex(m, state);
    if (idx < m.lessons.length && isLessonUnlocked(modules, state, m.id, idx)) {
      return { module: m, lesson: m.lessons[idx], lessonIndex: idx };
    }
  }
  return null;
}

function getNextLessonIndex(module, state) {
  const completed = state.progress.completedLessons[module.id] || {};
  const idx = module.lessons.findIndex(l => !completed[l.id]);
  return idx === -1 ? 0 : idx;
}

function isLessonUnlocked(modules, state, moduleId, lessonIndex) {
  const main = modules.filter(m => m.mainCourse);
  const modulePos = main.findIndex(m => m.id === moduleId);
  const module = main[modulePos];
  if (!module || lessonIndex < 0 || lessonIndex >= module.lessons.length) return false;
  if (lessonIndex === 0) return true;

  if (lessonIndex > 0) {
    const prev = module.lessons[lessonIndex - 1];
    return isLessonComplete(state, module.id, prev.id);
  }
  return modulePos >= 0;
}

function miniStat(value, label) {
  return `
    <div class="rounded-2xl bg-white/10 border border-white/10 px-3 py-2">
      <div class="text-lg font-black text-white">${escapeHtml(value)}</div>
      <div class="text-xs font-extrabold text-white/70">${escapeHtml(label)}</div>
    </div>
  `;
}

function newsItem(text) {
  return `
    <div class="rounded-xl bg-white/10 border border-white/10 p-3">
      <div class="font-bold">${escapeHtml(text)}</div>
    </div>
  `;
}

function progressRing(percent) {
  const p = Math.max(0, Math.min(100, Number(percent) || 0));
  const r = 26;
  const c = 2 * Math.PI * r;
  const offset = c - (p / 100) * c;
  return `
    <svg width="72" height="72" viewBox="0 0 72 72" aria-label="Progress ring">
      <defs>
        <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="#00D4FF" />
          <stop offset="1" stop-color="#7CF7FF" />
        </linearGradient>
      </defs>
      <circle cx="36" cy="36" r="${r}" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="8" />
      <circle cx="36" cy="36" r="${r}" fill="none" stroke="url(#ring)" stroke-width="8"
        stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}" transform="rotate(-90 36 36)"/>
      <text x="36" y="41" text-anchor="middle" font-size="14" font-weight="900" fill="white">${p}%</text>
    </svg>
  `;
}

function setActiveNav() {
  const current = (location.hash || "#/home").replace(/^#/, "");
  document.querySelectorAll(".navlink").forEach(a => {
    const href = a.getAttribute("href") || "";
    const isActive =
      href === "#/home" ? current === "/home" || current === "/" || current === "" : current.startsWith(href.replace("#", ""));
    a.classList.toggle("bg-slate-100", isActive);
    a.classList.toggle("dark:bg-white/10", isActive);
  });
}

function quickLink(href, label) {
  return `<a class="hover-lift px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/10 font-extrabold hover:opacity-95" href="${href}">${escapeHtml(label)} →</a>`;
}

function badgeTile(unlocked, title, rule) {
  return `
    <div class="rounded-2xl border border-slate-200/50 dark:border-white/10 p-4 ${unlocked ? "bg-emerald-50 dark:bg-emerald-500/10" : "bg-slate-50 dark:bg-white/5"}">
      <div class="font-black ${unlocked ? "text-emerald-900 dark:text-emerald-200" : "text-slate-900 dark:text-white"}">${escapeHtml(title)}</div>
      <div class="text-sm text-slate-600 dark:text-white/70">${escapeHtml(rule)}</div>
      <div class="mt-2 text-xs font-extrabold ${unlocked ? "text-emerald-700 dark:text-emerald-200" : "text-slate-500 dark:text-white/50"}">${unlocked ? "Unlocked" : "Locked"}</div>
    </div>
  `;
}

function escapeAttr(s) {
  // Basic attribute escaping (we only use this for local asset paths)
  return escapeHtml(s).replaceAll("`", "");
}

function openTermModal(term) {
  const title = term.term || "Term";
  const body = `
    <div class="text-white/85 leading-relaxed">
      ${escapeHtml(term.simple || "")}
    </div>
  `;
  openOverlay({ title, body });
}

function openSlidesModal(lesson) {
  const slides = [];
  slides.push({
    heading: lesson.title || "Lesson",
    bullets: lesson.intro ? [lesson.intro] : [],
    image: lesson.heroImage || null
  });
  (lesson.sections || []).forEach(s => {
    slides.push({
      heading: s.heading || "",
      bullets: s.bullets || [],
      image: s.image || null
    });
  });

  let i = 0;

  const overlay = openOverlay({
    title: "Slides",
    body: `<div id="slideMount"></div>`,
    wide: true
  });

  const mount = overlay.querySelector("#slideMount");

  const render = () => {
    const s = slides[i];
    mount.innerHTML = `
      <div class="grid gap-4">
        <div class="text-xs font-extrabold text-white/70">Slide ${i + 1}/${slides.length}</div>
        <div class="text-2xl sm:text-3xl font-black text-white">${escapeHtml(s.heading)}</div>
        ${s.image ? `<img class="w-full rounded-2xl border border-white/10" src="${escapeAttr(s.image)}" alt="" />` : ""}
        <ul class="space-y-2 text-white/85">
          ${(s.bullets || []).map(b => `<li class="flex gap-2"><span class="mt-2 h-2 w-2 rounded-full bg-brand-600 shrink-0"></span><span class="font-semibold">${escapeHtml(b)}</span></li>`).join("")}
        </ul>
        <div class="flex items-center justify-between gap-2 pt-2">
          <button id="prevSlide" class="px-4 py-3 rounded-2xl bg-white/10 border border-white/10 text-white font-extrabold hover:bg-white/15 disabled:opacity-50" ${i === 0 ? "disabled" : ""}>Prev</button>
          <button id="nextSlide" class="px-4 py-3 rounded-2xl bg-white text-brand-950 font-extrabold disabled:opacity-50" ${i === slides.length - 1 ? "disabled" : ""}>Next</button>
        </div>
      </div>
    `;
    mount.querySelector("#prevSlide")?.addEventListener("click", () => {
      if (i > 0) {
        i -= 1;
        render();
      }
    });
    mount.querySelector("#nextSlide")?.addEventListener("click", () => {
      if (i < slides.length - 1) {
        i += 1;
        render();
      }
    });
  };

  render();
}

function openOverlay({ title, body, wide } = {}) {
  const root = document.createElement("div");
  root.className = "fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60";
  root.innerHTML = `
    <div class="${wide ? "w-full max-w-3xl" : "w-full max-w-lg"}">
      <div class="glass-card rounded-3xl p-5 shadow-2xl border border-white/10">
        <div class="flex items-center justify-between gap-3">
          <div class="text-lg font-black text-white">${escapeHtml(title || "Info")}</div>
          <button id="close" class="px-3 py-2 rounded-xl bg-white/10 border border-white/10 text-white font-extrabold hover:bg-white/15" type="button">Close</button>
        </div>
        <div class="mt-4" id="body">${body || ""}</div>
      </div>
    </div>
  `;

  const close = () => {
    document.removeEventListener("keydown", onKey);
    root.remove();
    document.body.style.overflow = "";
  };
  const onKey = (e) => {
    if (e.key === "Escape") close();
  };

  root.addEventListener("click", (e) => {
    if (e.target === root) close();
  });
  root.querySelector("#close")?.addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  document.body.style.overflow = "hidden";
  document.body.appendChild(root);

  return root;
}

function flattenLessons(modules) {
  const out = [];
  modules.forEach(m => {
    m.lessons.forEach((l, i) => {
      const terms = (l.keyTerms || []).map(t => `${t.term} ${t.simple}`).join(" ");
      const cards = (l.cards || []).map(c => `${c.heading} ${c.text}`).join(" ");
      const sections = (l.sections || []).map(s => `${s.heading} ${(s.bullets || []).join(" ")}`).join(" ");
      const rvrp = (l.realVsRoleplay || []).map(x => `${x.real} ${x.roleplay}`).join(" ");
      const rvlarp = (l.realVsLarp || []).map(x => `${x.real} ${x.larp}`).join(" ");
      out.push({
        moduleId: m.id,
        moduleTitle: m.title,
        category: m.category,
        lessonIndex: i,
        lessonTitle: l.title,
        searchText: `${m.title} ${l.title} ${terms} ${cards} ${sections} ${rvrp} ${rvlarp}`.toLowerCase()
      });
    });
  });
  return out;
}

function buildGlossary(modules) {
  const map = new Map(); // key lower term -> {term, simple}
  (modules || []).forEach(m => {
    (m.lessons || []).forEach(l => {
      (l.keyTerms || []).forEach(t => {
        const term = (t.term || "").trim();
        const simple = (t.simple || "").trim();
        if (!term) return;
        const key = term.toLowerCase();
        if (!map.has(key)) map.set(key, { term, simple });
      });
    });
  });
  return Array.from(map.values()).sort((a, b) => a.term.localeCompare(b.term));
}

function errorCard(msg) {
  return `
    <div class="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-900/20 p-4">
      <div class="font-extrabold">Error</div>
      <div class="mt-1 text-sm">${escapeHtml(msg)}</div>
    </div>
  `;
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
