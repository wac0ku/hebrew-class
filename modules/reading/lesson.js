import { loadJSON } from '../../js/utils.js';
import { saveModuleProgress } from '../../js/progress.js';
import { speakHebrew } from '../../js/audio.js';

const TEXTS = {
  a1: [{ id: 'a1_shalom', path: 'data/texts/a1/shalom.json', title: 'שָׁלוֹם', titleDe: 'Hallo' }],
  b1: [{ id: 'b1_tiyul',  path: 'data/texts/b1/tiyul.json',  title: 'טִיּוּל בָּאָרֶץ', titleDe: 'Eine Reise durch Israel' }],
  c1: [{ id: 'c1_zikaron',path: 'data/texts/c1/zikaron.json',title: 'זִיכָּרוֹן וְזֶהוּת', titleDe: 'Erinnerung und Identität' }],
};

export async function readingPage(level = 'a1') {
  const list = TEXTS[level] || TEXTS.a1;
  const meta = list[0];
  const text = await loadJSON(meta.path);

  const paragraphs = text.paragraphs.map((p, i) => `
    <div class="reading-paragraph" data-idx="${i}" style="margin-bottom:2rem;padding:1.25rem;border:1px solid var(--color-border);border-radius:12px;background:var(--color-bg)">
      <div class="reading-text" lang="he" style="font-family:var(--font-he);font-size:1.35rem;line-height:1.9;direction:rtl;margin-bottom:0.75rem;cursor:pointer"
           onclick="(async()=>{const {speakHebrew}=await import('/js/audio.js');speakHebrew('${p.he.replace(/'/g, "\\'")}');})()"
           title="Klicken zum Anhören">
        ${p.he}
      </div>
      <details style="margin-bottom:0.75rem">
        <summary style="cursor:pointer;color:var(--color-text-2);font-size:0.85rem;user-select:none">🇩🇪 Übersetzung anzeigen</summary>
        <p style="margin-top:0.5rem;padding:0.75rem;background:var(--color-primary-light);border-radius:8px;font-size:0.9rem">${p.de}</p>
      </details>
      <div style="display:flex;flex-wrap:wrap;gap:0.4rem">
        ${p.words.map(w => `
          <span class="vocab-chip" title="${w.de}" style="
            display:inline-flex;align-items:center;gap:0.35rem;
            padding:0.2rem 0.6rem;border-radius:20px;
            background:var(--color-primary-light);border:1px solid var(--color-primary);
            font-size:0.8rem;cursor:help">
            <span lang="he" style="font-family:var(--font-he);direction:rtl">${w.he}</span>
            <span style="color:var(--color-text-2)">= ${w.de}</span>
          </span>`).join('')}
      </div>
    </div>`).join('');

  const questions = text.comprehensionQuestions.map((q, qi) => `
    <div class="quiz-question-block" style="margin-bottom:1.5rem">
      <p style="font-weight:600;margin-bottom:0.75rem">${qi + 1}. ${q.question}</p>
      <div class="quiz-options">
        ${q.options.map((opt, oi) => `
          <button class="quiz-option" data-qi="${qi}" data-oi="${oi}" data-correct="${oi === q.answer}">
            ${opt}
          </button>`).join('')}
      </div>
      <div id="qFeedback${qi}" style="margin-top:0.5rem"></div>
    </div>`).join('');

  const levelLabel = { a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1', c2: 'C2' }[level] || level.toUpperCase();

  return `
<div class="lesson-wrapper" data-page-title="Lesen ${levelLabel}">
  <div class="lesson-header">
    <div class="lesson-breadcrumb"><a href="#/dashboard">Übersicht</a> › ${levelLabel} › Leseverstehen</div>
    <div class="lesson-title-area">
      <div>
        <h1 class="lesson-title">
          <span lang="he" style="font-family:var(--font-he)">${text.title}</span>
          <span style="font-size:1.1rem;color:var(--color-text-2);font-weight:400"> — ${text.titleDe}</span>
        </h1>
        <p class="lesson-subtitle">${levelLabel} · ${text.topic} · ~${text.readingTime} Min. Lesezeit · ${text.wordCount} Wörter</p>
      </div>
      <div class="lesson-progress">
        <span class="lesson-xp">+60 XP</span>
      </div>
    </div>
  </div>

  <div class="grammar-block" style="margin-bottom:1.5rem">
    <h3>Lesetext</h3>
    <p>Klicke auf einen Absatz um ihn anzuhören. Die blau markierten Vokabeln sind Schlüsselwörter — fahre darüber für die Übersetzung.</p>
  </div>

  ${paragraphs}

  <div style="margin-top:2.5rem">
    <h3 style="margin-bottom:1.25rem;font-size:1.1rem">Verständnisfragen</h3>
    ${questions}
  </div>

  <div id="readingResult" style="display:none;margin-top:1.5rem"></div>

  <button id="finishReadingBtn" class="btn btn-primary btn-lg" style="margin-top:1.5rem;display:none">
    ✓ Text abgeschlossen — +60 XP
  </button>
</div>

<script type="module">
setTimeout(async () => {
  const { saveModuleProgress } = await import('/js/progress.js');
  const { playCorrect, playWrong } = await import('/js/audio.js');

  let totalQ = ${text.comprehensionQuestions.length};
  let answered = 0, correct = 0;

  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const qi = btn.dataset.qi;
      const isCorrect = btn.dataset.correct === 'true';
      document.querySelectorAll('[data-qi="' + qi + '"]').forEach(b => b.disabled = true);
      btn.classList.add(isCorrect ? 'correct' : 'wrong');
      if (!isCorrect) {
        document.querySelectorAll('[data-qi="' + qi + '"][data-correct="true"]').forEach(b => b.classList.add('correct'));
      }
      const fb = document.getElementById('qFeedback' + qi);
      if (fb) {
        fb.innerHTML = isCorrect
          ? '<div class="feedback-bar correct"><span>✓</span><div>Richtig!</div></div>'
          : '<div class="feedback-bar wrong"><span>✗</span><div>Nicht ganz — die richtige Antwort ist markiert.</div></div>';
      }
      if (isCorrect) { correct++; playCorrect(); } else { playWrong(); }
      answered++;
      if (answered === totalQ) {
        document.getElementById('finishReadingBtn').style.display = 'inline-flex';
      }
    });
  });

  document.getElementById('finishReadingBtn')?.addEventListener('click', async () => {
    const score = Math.round((correct / totalQ) * 100);
    await saveModuleProgress('reading-${level}', { score, xp: 60, completed: true });
    document.dispatchEvent(new CustomEvent('progress:updated'));
    const btn = document.getElementById('finishReadingBtn');
    btn.textContent = '✓ Gespeichert!';
    btn.disabled = true;
    btn.classList.replace('btn-primary', 'btn-success');
    document.getElementById('readingResult').style.display = 'block';
    document.getElementById('readingResult').innerHTML =
      '<div class="feedback-bar correct"><span>🏆</span>'
      + '<div><strong>+60 XP freigeschaltet!</strong> Score: ' + correct + '/' + totalQ + '</div></div>';
  });
}, 50);
<\/script>`;
}
