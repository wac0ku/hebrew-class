import { loadJSON } from '../../js/utils.js';

export async function vocabPage(level = 'a2') {
  const levelLabel = level.toUpperCase();
  const levelDescs = {
    a1: 'Grundvokabular — Begrüßungen, Familie, Zahlen, Farben und erste Verben',
    a2: '300 häufige Wörter für Alltag, Essen, Haus und einfache Gespräche',
    b1: '500 Wörter — Berufe, Gesundheit, Reisen und komplexere Ausdrücke',
    b2: 'Fortgeschrittenes Vokabular — abstrakte Konzepte und formelle Sprache',
    c1: 'Idiome, Slang und literarische Ausdrücke für nahezu muttersprachliches Niveau',
  };

  return `
<div class="lesson-wrapper" data-page-title="Vokabeln ${levelLabel}">
  <div class="lesson-header">
    <div class="lesson-breadcrumb"><a href="#/dashboard">Übersicht</a> › Vokabeln</div>
    <div class="lesson-title-area">
      <div>
        <h1 class="lesson-title">Vokabeln ${levelLabel} <span lang="he" style="font-family:var(--font-he)">אוֹצַר מִלִּים</span></h1>
        <p class="lesson-subtitle">${levelDescs[level] || 'Vokabeltraining'}</p>
      </div>
      <span class="lesson-xp">+100 XP</span>
    </div>
  </div>

  <div class="grammar-block" style="margin-bottom:1.5rem">
    <h3>Spaced Repetition</h3>
    <p>Benutze den SM-2-Algorithmus: Karten die du gut kennst, erscheinen seltener. Schwierige Karten kommen häufiger — so lernst du maximal effizient.</p>
  </div>

  <div id="flashcardMount" style="max-width:540px;margin:0 auto">
    <div style="text-align:center;padding:3rem;color:var(--color-text-3)">
      <div style="font-size:2rem;margin-bottom:0.5rem">⏳</div>
      <p>Vokabeln werden geladen…</p>
    </div>
  </div>
</div>

<script type="module">
setTimeout(async () => {
  const { createFlashcardDeck } = await import('/js/flashcard.js');
  const { saveModuleProgress } = await import('/js/progress.js');
  const mount = document.getElementById('flashcardMount');
  if (!mount) return;
  try {
    const words = await fetch('/data/vocabulary/${level}.json').then(r => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
    createFlashcardDeck(words.slice(0, 20), mount, {
      onComplete: async (score, total) => {
        const pct = total ? Math.round(score / total * 100) : 0;
        await saveModuleProgress('vokabeln-${level}', { score: pct, xp: 100, completed: true });
        document.dispatchEvent(new CustomEvent('progress:updated'));
      }
    });
  } catch (e) {
    mount.innerHTML = '<div style="background:#ffebee;border:1px solid #f44336;border-radius:12px;padding:1.5rem;text-align:center">'
      + '<p style="color:#d32f2f;font-weight:600">Vokabeln konnten nicht geladen werden</p>'
      + '<p style="font-size:0.85rem;color:var(--color-text-2);margin-top:0.5rem">' + e.message + '</p>'
      + '</div>';
  }
}, 50);
</script>`;
}
