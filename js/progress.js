/**
 * Progress tracking via localStorage
 * Schema version 1.0
 */

const STORAGE_KEY = 'hebraeisch_kurs_v1';

const DEFAULT_STATE = {
  version: '1.0',
  user: { name: '', started: new Date().toISOString(), totalXP: 0, streak: 0, lastStudied: null },
  modules: {},
  vocabulary: {},
  settings: {
    audioEnabled: true,
    showNikud: true,
    showTransliteration: true,
    theme: 'light',
  },
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getProgress() {
  return load();
}

export function getSettings() {
  return load().settings;
}

export function saveSettings(settings) {
  const data = load();
  data.settings = { ...data.settings, ...settings };
  save(data);
}

export function getModuleProgress(moduleId) {
  const data = load();
  return data.modules[moduleId] ?? { completed: false, score: 0, attempts: 0, xp: 0 };
}

export function saveModuleProgress(moduleId, { score, xp = 0, completed = false }) {
  const data = load();
  const prev = data.modules[moduleId] ?? { completed: false, score: 0, attempts: 0, xp: 0 };
  data.modules[moduleId] = {
    completed: completed || prev.completed,
    score: Math.max(score, prev.score),
    attempts: prev.attempts + 1,
    xp: prev.xp + xp,
  };
  data.user.totalXP = (data.user.totalXP || 0) + xp;
  data.user.lastStudied = new Date().toISOString();
  save(data);
  return data.user.totalXP;
}

export function getTotalXP() {
  return load().user.totalXP || 0;
}

export function getStreakBadge(xp) {
  const badges = [
    { min: 0,    badge: 'א', label: 'Anfänger' },
    { min: 50,   badge: 'ב', label: 'Einsteiger' },
    { min: 150,  badge: 'ג', label: 'Lernender' },
    { min: 300,  badge: 'ד', label: 'Fortgeschritten' },
    { min: 600,  badge: 'ה', label: 'Geübt' },
    { min: 1000, badge: 'ו', label: 'Erfahren' },
    { min: 2000, badge: 'ז', label: 'Meister' },
    { min: 5000, badge: 'ח', label: 'Experte' },
  ];
  let current = badges[0];
  for (const b of badges) { if (xp >= b.min) current = b; }
  return current;
}

/** SM-2 Spaced Repetition for vocabulary */
export function updateVocabWord(wordId, quality) {
  // quality: 0-5 (0=blackout, 5=perfect)
  const data = load();
  const prev = data.vocabulary[wordId] ?? { n: 0, ef: 2.5, interval: 1, nextReview: new Date().toISOString() };
  let { n, ef, interval } = prev;

  if (quality >= 3) {
    if (n === 0) interval = 1;
    else if (n === 1) interval = 6;
    else interval = Math.round(interval * ef);
    n++;
  } else {
    n = 0;
    interval = 1;
  }
  ef = Math.max(1.3, ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + interval);

  data.vocabulary[wordId] = { n, ef, interval, nextReview: nextDate.toISOString() };
  save(data);
}

export function getVocabDue() {
  const data = load();
  const now = new Date();
  return Object.entries(data.vocabulary)
    .filter(([, v]) => new Date(v.nextReview) <= now)
    .map(([id]) => id);
}

export function resetAll() {
  localStorage.removeItem(STORAGE_KEY);
}
