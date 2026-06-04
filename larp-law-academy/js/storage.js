const STORAGE_KEY = "larpLawAcademy:v1";

export function defaultState() {
  return {
    theme: "dark", // "light" | "dark"
    progress: {
      completedLessons: {}, // { [moduleId]: { [lessonId]: true } }
      lessonQuizScores: {}, // { [moduleId]: { [lessonId]: { lastScore:number, bestScore:number, attempts:number, lastPassed:boolean } } }
      quizScores: {}, // { [quizId]: { lastScore:number, bestScore:number, attempts:number, lastPassed:boolean } }
      badges: {} // { [badgeId]: { unlockedAt:number } }
    }
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return mergeDefaults(defaultState(), parsed);
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
}

function mergeDefaults(defaults, incoming) {
  const out = structuredClone(defaults);
  if (!incoming || typeof incoming !== "object") return out;

  // shallow merge is enough for our structure
  out.theme = typeof incoming.theme === "string" ? incoming.theme : out.theme;
  out.progress = out.progress || {};
  if (incoming.progress && typeof incoming.progress === "object") {
    out.progress.completedLessons = incoming.progress.completedLessons || out.progress.completedLessons;
    out.progress.lessonQuizScores = incoming.progress.lessonQuizScores || out.progress.lessonQuizScores;
    out.progress.quizScores = incoming.progress.quizScores || out.progress.quizScores;
    out.progress.badges = incoming.progress.badges || out.progress.badges;
  }
  return out;
}

export function markLessonComplete(state, moduleId, lessonId) {
  state.progress.completedLessons[moduleId] = state.progress.completedLessons[moduleId] || {};
  state.progress.completedLessons[moduleId][lessonId] = true;
  saveState(state);
}

export function isLessonComplete(state, moduleId, lessonId) {
  return !!(state.progress.completedLessons[moduleId] && state.progress.completedLessons[moduleId][lessonId]);
}

export function recordQuizAttempt(state, quizId, scorePercent, passed) {
  const cur = state.progress.quizScores[quizId] || { attempts: 0, bestScore: 0, lastScore: 0, lastPassed: false };
  cur.attempts += 1;
  cur.lastScore = scorePercent;
  cur.bestScore = Math.max(cur.bestScore || 0, scorePercent);
  cur.lastPassed = !!passed;
  state.progress.quizScores[quizId] = cur;
  saveState(state);
}

export function recordLessonQuizAttempt(state, moduleId, lessonId, scorePercent, passed) {
  state.progress.lessonQuizScores[moduleId] = state.progress.lessonQuizScores[moduleId] || {};
  const cur = state.progress.lessonQuizScores[moduleId][lessonId] || { attempts: 0, bestScore: 0, lastScore: 0, lastPassed: false };
  cur.attempts += 1;
  cur.lastScore = scorePercent;
  cur.bestScore = Math.max(cur.bestScore || 0, scorePercent);
  cur.lastPassed = !!passed;
  state.progress.lessonQuizScores[moduleId][lessonId] = cur;
  saveState(state);
}

export function computeStats({ modules, quizzes }, state) {
  const mainCourseModules = modules.filter(m => m.mainCourse);
  const totalLessons = mainCourseModules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = mainCourseModules.reduce((sum, m) => {
    const map = state.progress.completedLessons[m.id] || {};
    return sum + Object.keys(map).length;
  }, 0);
  const percent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const quizList = quizzes || [];
  const passedCount = quizList.reduce((sum, q) => {
    const score = state.progress.quizScores[q.id];
    return sum + (score && score.bestScore >= q.passingScore ? 1 : 0);
  }, 0);

  return {
    totalLessons,
    completedLessons,
    lessonPercent: percent,
    quizzesTotal: quizList.length,
    quizzesPassed: passedCount,
    isMainCourseComplete: totalLessons > 0 && completedLessons >= totalLessons
  };
}
