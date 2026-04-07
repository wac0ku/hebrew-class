import { getTotalXP, getStreakBadge, getModuleProgress } from '../js/progress.js';

const LESSONS = [
  { id: 'alphabet',     title: 'Das Aleph-Bet',        desc: '22+5 Buchstaben des hebräischen Alphabets',    xp: 50,  route: '#/lektion/alphabet',      icon: 'א' },
  { id: 'nikud',        title: 'Nikud — Vokalzeichen',  desc: 'Die 10 Vokalzeichen lesen und erkennen',       xp: 50,  route: '#/lektion/nikud',         icon: '◌ַ' },
  { id: 'zahlen-1-10',  title: 'Zahlen 1–10',           desc: 'Hebräische Zahlen von אחד bis עשר',            xp: 30,  route: '#/lektion/zahlen-1-10',   icon: '123' },
  { id: 'begruessung',  title: 'Begrüßungen',           desc: 'Shalom, Toda und mehr',                        xp: 30,  route: '#/lektion/begruessung',   icon: '👋' },
  { id: 'vokabeln-a2',  title: 'Vokabeln A2',           desc: '300 Grundvokabeln für Alltag und Familie',     xp: 100, route: '#/lektion/vokabeln-a2',   icon: '📚', locked: true },
  { id: 'praesens',     title: 'Präsens Pa\'al',         desc: 'Verben in der Gegenwartsform',                 xp: 80,  route: '#/lektion/praesens',      icon: '⚡', locked: true },
  { id: 'vergangenheit',title: 'Vergangenheit Pa\'al',   desc: 'Verben in der Vergangenheit',                  xp: 80,  route: '#/lektion/vergangenheit', icon: '⏪', locked: true },
  { id: 'binyanim',     title: 'Die 7 Binyanim',         desc: 'Alle Verbalmuster des Hebräischen',            xp: 150, route: '#/lektion/binyanim',      icon: '🌳', locked: true },
];

export async function dashboardPage() {
  const xp    = getTotalXP();
  const badge = getStreakBadge(xp);
  const completed = LESSONS.filter(l => getModuleProgress(l.id).completed).length;
  const nextLesson = LESSONS.find(l => !getModuleProgress(l.id).completed && !l.locked) || LESSONS[0];

  const lessonCards = LESSONS.map((l, i) => {
    const prog = getModuleProgress(l.id);
    return `
      <a href="${l.route}" class="lesson-card ${prog.completed ? 'completed' : ''} ${l.locked ? 'locked' : ''}">
        <div class="lesson-num">${prog.completed ? '✓' : i + 1}</div>
        <div class="lesson-info">
          <div class="lesson-title">${l.title}</div>
          <div class="lesson-desc">${l.desc}</div>
        </div>
        <div class="lesson-meta">
          <span class="lesson-xp">+${l.xp} XP</span>
          ${l.locked ? '<span class="lock-icon">🔒</span>' : ''}
        </div>
        <span class="lesson-arrow">›</span>
      </a>`;
  }).join('');

  return `
<div class="lesson-wrapper" data-page-title="Übersicht">
  <div class="lesson-header">
    <div class="lesson-title-area">
      <div>
        <h1 class="lesson-title">Willkommen zurück! <span lang="he" style="font-family:var(--font-he)">שָׁלוֹם</span></h1>
        <p class="lesson-subtitle">Du bist auf Level <strong>${badge.label}</strong> — weiter so!</p>
      </div>
    </div>
  </div>

  <div class="dashboard-grid">
    <div class="dashboard-stat-card">
      <div class="dashboard-stat-icon">⭐</div>
      <div class="dashboard-stat-num">${xp.toLocaleString('de-DE')}</div>
      <div class="dashboard-stat-label">Gesamt-XP</div>
    </div>
    <div class="dashboard-stat-card">
      <div class="dashboard-stat-icon">📚</div>
      <div class="dashboard-stat-num">${completed} / ${LESSONS.length}</div>
      <div class="dashboard-stat-label">Module abgeschlossen</div>
    </div>
    <div class="dashboard-stat-card">
      <div class="dashboard-stat-icon">🏆</div>
      <div class="dashboard-stat-num" lang="he" style="font-family:var(--font-he);color:var(--color-primary)">${badge.badge}</div>
      <div class="dashboard-stat-label">Aktuelles Niveau</div>
    </div>
    <div class="dashboard-stat-card" style="cursor:pointer" onclick="location.hash='${nextLesson.route}'">
      <div class="dashboard-stat-icon">${nextLesson.icon}</div>
      <div class="dashboard-stat-num" style="font-size:1.1rem">${nextLesson.title}</div>
      <div class="dashboard-stat-label">Nächste Lektion</div>
    </div>
  </div>

  <div style="margin-bottom:var(--space-2xl)">
    <h2 class="section-title">Dein Lernpfad</h2>
    <div class="lesson-list">${lessonCards}</div>
  </div>

  <div class="card" style="background:linear-gradient(135deg,var(--color-primary),#0e3a8a);color:white;border:none">
    <h3 style="color:white;margin-bottom:0.5rem">Weiter lernen: ${nextLesson.title}</h3>
    <p style="opacity:0.85;margin-bottom:1rem">${nextLesson.desc}</p>
    <a href="${nextLesson.route}" class="btn" style="background:white;color:var(--color-primary)">Jetzt starten →</a>
  </div>
</div>`;
}
