/**
 * Utility functions
 */

/** Fisher-Yates shuffle */
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Pick N random items from array */
export function sample(arr, n) {
  return shuffle(arr).slice(0, n);
}

/** Pick 3 wrong answers from pool, exclude correct */
export function getWrongOptions(pool, correct, key, n = 3) {
  return shuffle(pool.filter(x => x[key] !== correct[key])).slice(0, n);
}

/** Escape HTML */
export function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Format XP gain popup */
export function showXPPop(xp, anchorEl) {
  const el = document.createElement('div');
  el.className = 'xp-pop';
  el.textContent = `+${xp} XP`;
  const rect = anchorEl.getBoundingClientRect();
  el.style.left = `${rect.left + rect.width / 2}px`;
  el.style.top  = `${rect.top}px`;
  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

/** Format a date as relative (heute, gestern, vor N Tagen) */
export function relativeDate(isoString) {
  const diff = Date.now() - new Date(isoString).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'heute';
  if (days === 1) return 'gestern';
  return `vor ${days} Tagen`;
}

/** Deep clone */
export function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

/** Clamp number */
export function clamp(val, min, max) { return Math.min(Math.max(val, min), max); }

/** Load JSON data file */
export async function loadJSON(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
  return res.json();
}

/** Debounce */
export function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}
