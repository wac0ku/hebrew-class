/**
 * App entry point
 * Initializes router, settings, progress display, and all page modules
 */
import { initRouter, defineRoute, navigate } from './router.js';
import { getProgress, getTotalXP, getStreakBadge, saveSettings, resetAll } from './progress.js';
import { setAudioEnabled } from './audio.js';
import { dashboardPage } from '../modules/dashboard.js';
import { alphabetPage } from '../modules/alphabet/lesson.js';
import { nikudPage }    from '../modules/nikud/lesson.js';
import { zahlPage }     from '../modules/zahlen/lesson.js';
import { begrPage }     from '../modules/begruessung/lesson.js';
import { vocabPage }    from '../modules/vocabulary/lesson.js';
import { praesensPage } from '../modules/grammar/praesens.js';
import { vergPage }     from '../modules/grammar/vergangenheit.js';
import { zukunftPage }  from '../modules/grammar/zukunft.js';
import { binyanPage }   from '../modules/binyanim/lesson.js';
import { stufePage }    from '../modules/stufe.js';
import { readingPage }  from '../modules/reading/lesson.js';

// ---- DOM refs ----
const pageContent  = document.getElementById('pageContent');
const topbarTitle  = document.getElementById('topbarTitle');
const navItems     = document.querySelectorAll('.nav-item');
const totalXPEl    = document.getElementById('totalXP');
const currentBadge = document.getElementById('currentBadge');
const menuToggle   = document.getElementById('menuToggle');
const sidebar      = document.getElementById('sidebar');
const sidebarClose = document.getElementById('sidebarClose');
const settingsBtn  = document.getElementById('settingsBtn');
const settingsModal = document.getElementById('settingsModal');
const settingsClose = document.getElementById('settingsClose');
const audioToggle  = document.getElementById('audioToggle');
const nikudToggle  = document.getElementById('nikudToggle');
const resetBtn     = document.getElementById('resetProgress');
const achievOverlay = document.getElementById('achievementOverlay');
const achievClose   = document.getElementById('achievementClose');

// ---- Routes ----
defineRoute('dashboard',          () => dashboardPage());
defineRoute('lektion/alphabet',   () => alphabetPage());
defineRoute('lektion/nikud',      () => nikudPage());
defineRoute('lektion/zahlen-1-10',() => zahlPage());
defineRoute('lektion/begruessung',() => begrPage());
defineRoute('lektion/vokabeln-a2',() => vocabPage('a2'));
defineRoute('lektion/praesens',   () => praesensPage());
defineRoute('lektion/vergangenheit',() => vergPage());
defineRoute('lektion/zukunft',    () => zukunftPage());
defineRoute('lektion/binyanim',   () => binyanPage());
defineRoute('lektion/lesen/:level',({ level }) => readingPage(level));
defineRoute('lektion/lesen',      () => readingPage('a1'));
defineRoute('stufe/:level',       ({ level }) => stufePage(level));

// ---- Init ----
initRouter(pageContent, topbarTitle, navItems);
refreshXP();
applySettings();

// ---- Progress display ----
function refreshXP() {
  const xp = getTotalXP();
  const badge = getStreakBadge(xp);
  if (totalXPEl)    totalXPEl.textContent = xp.toLocaleString('de-DE');
  if (currentBadge) currentBadge.textContent = badge.badge;
}

// Listen for XP updates from lesson modules
document.addEventListener('progress:updated', refreshXP);

// ---- Settings ----
function applySettings() {
  const p = getProgress();
  const s = p.settings;
  document.documentElement.dataset.theme = s.theme || 'light';
  setAudioEnabled(s.audioEnabled !== false);
  document.body.classList.toggle('nikud-hidden', !s.showNikud);
  if (document.getElementById('settingAudio'))   document.getElementById('settingAudio').checked   = s.audioEnabled !== false;
  if (document.getElementById('settingNikud'))   document.getElementById('settingNikud').checked   = s.showNikud !== false;
  if (document.getElementById('settingTranslit'))document.getElementById('settingTranslit').checked = s.showTransliteration !== false;
  if (document.getElementById('settingDark'))    document.getElementById('settingDark').checked    = s.theme === 'dark';
}

// ---- Event Listeners ----

// Sidebar mobile toggle
menuToggle?.addEventListener('click', () => sidebar.classList.toggle('open'));
sidebarClose?.addEventListener('click', () => sidebar.classList.remove('open'));
document.addEventListener('click', e => {
  if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== menuToggle) {
    sidebar.classList.remove('open');
  }
});

// Settings modal
settingsBtn?.addEventListener('click', () => { settingsModal.hidden = false; });
settingsClose?.addEventListener('click', () => { settingsModal.hidden = true; });
settingsModal?.addEventListener('click', e => { if (e.target === settingsModal) settingsModal.hidden = true; });

// Audio toggle button
audioToggle?.addEventListener('click', () => {
  const p = getProgress();
  const newVal = !(p.settings.audioEnabled !== false);
  saveSettings({ audioEnabled: newVal });
  setAudioEnabled(newVal);
  audioToggle.textContent = newVal ? '🔊' : '🔇';
});

// Nikud toggle
nikudToggle?.addEventListener('click', () => {
  const hidden = document.body.classList.toggle('nikud-hidden');
  saveSettings({ showNikud: !hidden });
});

// Settings checkboxes
document.getElementById('settingAudio')?.addEventListener('change', e => {
  saveSettings({ audioEnabled: e.target.checked });
  setAudioEnabled(e.target.checked);
  audioToggle.textContent = e.target.checked ? '🔊' : '🔇';
});
document.getElementById('settingNikud')?.addEventListener('change', e => {
  document.body.classList.toggle('nikud-hidden', !e.target.checked);
  saveSettings({ showNikud: e.target.checked });
});
document.getElementById('settingTranslit')?.addEventListener('change', e => {
  saveSettings({ showTransliteration: e.target.checked });
});
document.getElementById('settingDark')?.addEventListener('change', e => {
  const theme = e.target.checked ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  saveSettings({ theme });
});

// Reset progress
resetBtn?.addEventListener('click', () => {
  if (confirm('Wirklich alle Fortschritte löschen? Das kann nicht rückgängig gemacht werden.')) {
    resetAll();
    location.reload();
  }
});

// Achievement overlay close
achievClose?.addEventListener('click', () => { achievOverlay.hidden = true; });

// Global achievement trigger
export function showAchievement(icon, title, desc) {
  document.getElementById('achievementIcon').textContent = icon;
  document.getElementById('achievementTitle').textContent = title;
  document.getElementById('achievementDesc').textContent = desc;
  achievOverlay.hidden = false;
}
