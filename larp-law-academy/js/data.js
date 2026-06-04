export async function loadAllData() {
  const [modules, quizzes, tips] = await Promise.all([
    fetchJson("./data/modules.json"),
    fetchJson("./data/quizzes.json"),
    fetchJson("./data/tips.json")
  ]);
  return {
    modules: modules.modules || [],
    quizzes: quizzes.quizzes || [],
    tips: tips.tips || []
  };
}

async function fetchJson(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to load ${url}`);
  return res.json();
}

export function getTipOfDay(tips) {
  if (!tips || tips.length === 0) return "Tip: Learn one new word today.";
  const d = new Date();
  const key = Number(`${d.getFullYear()}${d.getMonth() + 1}${d.getDate()}`);
  const idx = Math.abs(hashNumber(key)) % tips.length;
  return tips[idx];
}

function hashNumber(n) {
  // tiny deterministic hash
  let x = n | 0;
  x = ((x >>> 16) ^ x) * 0x45d9f3b;
  x = ((x >>> 16) ^ x) * 0x45d9f3b;
  x = (x >>> 16) ^ x;
  return x;
}

