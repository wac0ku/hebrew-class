/**
 * Hash-based client-side router
 * Routes: #/dashboard, #/lektion/:id, #/uebung/:id, #/stufe/:level
 */

const routes = {};
let currentRoute = null;

export function defineRoute(pattern, handler) {
  routes[pattern] = handler;
}

function matchRoute(hash) {
  const path = hash.replace(/^#\//, '') || 'dashboard';
  const parts = path.split('/');

  for (const [pattern, handler] of Object.entries(routes)) {
    const pParts = pattern.split('/');
    if (pParts.length !== parts.length) continue;
    const params = {};
    let match = true;
    for (let i = 0; i < pParts.length; i++) {
      if (pParts[i].startsWith(':')) {
        params[pParts[i].slice(1)] = decodeURIComponent(parts[i]);
      } else if (pParts[i] !== parts[i]) {
        match = false; break;
      }
    }
    if (match) return { handler, params };
  }
  return null;
}

export function navigate(path) {
  window.location.hash = path.startsWith('#') ? path : `#/${path}`;
}

export function initRouter(container, titleEl, navItems) {
  async function render() {
    const hash = window.location.hash || '#/dashboard';
    currentRoute = hash;

    // Update nav active state
    if (navItems) {
      navItems.forEach(el => {
        const href = el.getAttribute('href');
        el.classList.toggle('active', href === hash);
      });
    }

    const result = matchRoute(hash);
    if (!result) {
      container.innerHTML = notFoundPage();
      return;
    }

    container.innerHTML = '<div class="loading-screen"><span class="loading-he" lang="he">עברית</span><p>Wird geladen…</p></div>';
    try {
      const html = await result.handler(result.params);
      container.innerHTML = html;
      // Update title
      if (titleEl) {
        const h1 = container.querySelector('[data-page-title]');
        if (h1) titleEl.textContent = h1.dataset.pageTitle;
      }
      // Dispatch event so modules can attach listeners
      container.dispatchEvent(new CustomEvent('route:rendered', { bubbles: true, detail: result }));
    } catch (e) {
      console.error('Router render error:', e);
      container.innerHTML = errorPage(e.message);
    }
  }

  window.addEventListener('hashchange', render);
  render();
}

function notFoundPage() {
  return `<div class="lesson-wrapper" style="text-align:center;padding:3rem">
    <div style="font-family:var(--font-he);font-size:5rem;direction:rtl;color:var(--color-primary)">?</div>
    <h1>Seite nicht gefunden</h1>
    <p style="color:var(--color-text-2);margin:1rem 0">Diese Seite existiert noch nicht oder wurde verschoben.</p>
    <a href="#/dashboard" class="btn btn-primary">Zur Übersicht</a>
  </div>`;
}

function errorPage(msg) {
  return `<div class="lesson-wrapper" style="padding:2rem">
    <div style="background:#ffebee;border:1px solid #f44336;border-radius:12px;padding:1.5rem">
      <strong>Fehler beim Laden:</strong> ${escHtml(msg)}
    </div>
    <a href="#/dashboard" class="btn btn-outline" style="margin-top:1rem">← Zurück</a>
  </div>`;
}

function escHtml(s) { return String(s).replace(/[<>&"]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c])); }
