/**
 * Quiz Engine — multiple exercise types
 */
import { playCorrect, playWrong } from './audio.js';
import { shuffle, showXPPop } from './utils.js';

/** Multiple-choice quiz */
export function createMCQuiz(questions, container, opts = {}) {
  const xpPer = opts.xpPerCorrect ?? 10;
  let idx = 0, score = 0;

  function render() {
    if (idx >= questions.length) { showResults(); return; }
    const q = questions[idx];
    const shuffledOpts = shuffle([...q.options]);
    container.innerHTML = `
      <div class="exercise-header">
        <span class="exercise-type-label">Multiple Choice</span>
        <span class="exercise-counter">${idx + 1} / ${questions.length}</span>
      </div>
      <div class="question-display">
        ${q.questionHe ? `<div class="question-he" lang="he">${q.questionHe}</div>` : ''}
        <div class="question-prompt">${q.question}</div>
      </div>
      <div class="quiz-options" id="mcOpts">
        ${shuffledOpts.map(o => `<button class="quiz-option" data-correct="${o.isCorrect}">${o.text}</button>`).join('')}
      </div>
      <div id="mcFb"></div>
      <div class="progress-bar-wrap" style="margin-top:1.5rem">
        <div class="progress-bar" style="width:${idx / questions.length * 100}%"></div>
      </div>`;

    container.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.correct === 'true';
        container.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) container.querySelectorAll('.quiz-option').forEach(b => { if (b.dataset.correct === 'true') b.classList.add('correct'); });
        if (ok) { playCorrect(); score++; showXPPop(xpPer, btn); }
        else { playWrong(); }
        container.querySelector('#mcFb').innerHTML = ok
          ? `<div class="feedback-bar correct"><span class="feedback-icon">✓</span><div class="feedback-text"><strong>Richtig!</strong> ${q.explanation || ''}</div></div>`
          : `<div class="feedback-bar wrong"><span class="feedback-icon">✗</span><div class="feedback-text"><strong>Falsch.</strong> ${q.explanation || ''}</div></div>`;
        idx++;
        setTimeout(render, 1500);
      });
    });
  }

  function showResults() {
    const pct = Math.round(score / questions.length * 100);
    container.innerHTML = `
      <div class="completion-screen">
        <div class="completion-trophy">${pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚'}</div>
        <h2 class="completion-title">${pct >= 80 ? 'Ausgezeichnet!' : pct >= 60 ? 'Gut gemacht!' : 'Weiter üben!'}</h2>
        <div class="completion-stats">
          <div class="completion-stat"><div class="completion-stat-num">${score}</div><div class="completion-stat-label">Richtig</div></div>
          <div class="completion-stat"><div class="completion-stat-num">${questions.length - score}</div><div class="completion-stat-label">Falsch</div></div>
          <div class="completion-stat"><div class="completion-stat-num">${pct}%</div><div class="completion-stat-label">Ergebnis</div></div>
        </div>
        <div class="completion-actions">
          <button class="btn btn-primary" id="mcDone">Fertig (+${score * xpPer} XP)</button>
          <button class="btn btn-outline" id="mcRetry">Nochmal</button>
        </div>
      </div>`;
    container.querySelector('#mcDone').addEventListener('click', () => opts.onComplete?.(score, questions.length));
    container.querySelector('#mcRetry').addEventListener('click', () => { idx = 0; score = 0; render(); });
  }

  render();
}

/** Fill-in-the-blank */
export function createFillBlank(items, container, opts = {}) {
  let idx = 0, score = 0;

  function render() {
    if (idx >= items.length) {
      container.innerHTML = `<div class="completion-screen"><div class="completion-trophy">✅</div>
        <h2 class="completion-title">Lückentexte abgeschlossen!</h2>
        <p style="color:var(--color-text-2)">${score} / ${items.length} richtig</p>
        <button class="btn btn-primary" id="fbDone" style="margin-top:1rem">Fertig</button></div>`;
      container.querySelector('#fbDone').addEventListener('click', () => opts.onComplete?.(score, items.length));
      return;
    }
    const item = items[idx];
    container.innerHTML = `
      <div class="exercise-header">
        <span class="exercise-type-label">Lückentext</span>
        <span class="exercise-counter">${idx + 1} / ${items.length}</span>
      </div>
      <div class="question-display">
        <p class="question-prompt">${item.sentence}</p>
        ${item.hint ? `<p style="color:var(--color-text-3);font-size:0.85rem">Hinweis: ${item.hint}</p>` : ''}
      </div>
      <input class="fill-blank-input" id="fbInput" placeholder="Hebräisch eingeben…" autocomplete="off" dir="rtl">
      <div style="margin-top:1rem;display:flex;gap:0.5rem">
        <button class="btn btn-primary" id="fbCheck">Prüfen</button>
        <button class="btn btn-ghost" id="fbSkip">Überspringen</button>
      </div>
      <div id="fbFb" style="margin-top:1rem"></div>`;

    const input = container.querySelector('#fbInput');
    setTimeout(() => input.focus(), 50);

    function check() {
      const val = input.value.trim();
      const stripNikud = s => s.replace(/[\u05B0-\u05BD\u05BF\u05C1\u05C2\u05C7]/g, '');
      const ok = val === item.answer || stripNikud(val) === stripNikud(item.answer);
      input.classList.add(ok ? 'correct' : 'wrong');
      if (ok) { playCorrect(); score++; }
      else playWrong();
      container.querySelector('#fbFb').innerHTML = ok
        ? `<div class="feedback-bar correct"><span>✓</span><div>Richtig! <span lang="he" style="font-family:var(--font-he)">${item.answer}</span></div></div>`
        : `<div class="feedback-bar wrong"><span>✗</span><div>Richtig: <span lang="he" style="font-family:var(--font-he)">${item.answer}</span></div></div>`;
      container.querySelector('#fbCheck').disabled = true;
      idx++;
      setTimeout(render, 1600);
    }
    container.querySelector('#fbCheck').addEventListener('click', check);
    container.querySelector('#fbSkip').addEventListener('click', () => { idx++; render(); });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  }

  render();
}

/** Matching exercise */
export function createMatching(pairs, container, opts = {}) {
  let selected = null, matched = 0;
  const shuffledRight = shuffle(pairs.map((p, i) => ({ ...p, origIdx: i })));

  container.innerHTML = `
    <div class="exercise-header">
      <span class="exercise-type-label">Zuordnung</span>
      <span class="exercise-counter" id="matchCount">0 / ${pairs.length}</span>
    </div>
    <div class="matching-grid">
      <div class="matching-col" id="leftCol">
        ${pairs.map((p, i) => `<div class="matching-item" data-idx="${i}" data-side="left" ${p.leftLang ? `lang="${p.leftLang}"` : ''}>${p.left}</div>`).join('')}
      </div>
      <div class="matching-col" id="rightCol">
        ${shuffledRight.map(p => `<div class="matching-item" data-idx="${p.origIdx}" data-side="right" ${p.rightLang ? `lang="${p.rightLang}"` : ''}>${p.right}</div>`).join('')}
      </div>
    </div>`;

  container.querySelectorAll('.matching-item').forEach(item => {
    item.addEventListener('click', () => {
      if (item.classList.contains('matched')) return;
      if (!selected) {
        item.classList.add('selected');
        selected = item;
      } else {
        if (selected.dataset.side === item.dataset.side) {
          selected.classList.remove('selected');
          item.classList.add('selected');
          selected = item;
          return;
        }
        if (selected.dataset.idx === item.dataset.idx) {
          [selected, item].forEach(el => { el.classList.remove('selected'); el.classList.add('matched'); });
          playCorrect(); matched++;
          container.querySelector('#matchCount').textContent = `${matched} / ${pairs.length}`;
          if (matched === pairs.length) setTimeout(() => opts.onComplete?.(pairs.length, pairs.length), 600);
        } else {
          playWrong();
          [selected, item].forEach(el => el.classList.add('wrong'));
          setTimeout(() => [selected, item].forEach(el => el.classList.remove('wrong', 'selected')), 600);
        }
        selected = null;
      }
    });
  });
}

/** Word order / sentence builder */
export function createWordOrder(sentences, container, opts = {}) {
  let idx = 0, score = 0;

  function render() {
    if (idx >= sentences.length) {
      container.innerHTML = `<div class="completion-screen"><div class="completion-trophy">✅</div>
        <h2 class="completion-title">Sätze gebaut!</h2>
        <p style="color:var(--color-text-2)">${score} / ${sentences.length} richtig</p>
        <button class="btn btn-primary" id="woDone" style="margin-top:1rem">Fertig</button></div>`;
      container.querySelector('#woDone').addEventListener('click', () => opts.onComplete?.(score, sentences.length));
      return;
    }
    const s = sentences[idx];
    const scrambled = shuffle([...s.words]);
    let built = [];

    function rerender() {
      const zone = container.querySelector('#buildZone');
      const bank = container.querySelector('#wordBank');
      if (!zone || !bank) return;
      zone.innerHTML = built.map((w, i) => `<span class="sentence-token" data-bi="${i}" lang="he">${w}</span>`).join('');
      bank.innerHTML = scrambled.filter(w => !built.includes(w))
        .map(w => `<span class="word-chip" data-w="${w.replace(/"/g,'&quot;')}" lang="he">${w}</span>`).join('');
      bank.querySelectorAll('.word-chip').forEach(chip => {
        chip.addEventListener('click', () => { built.push(chip.dataset.w); rerender(); });
      });
      zone.querySelectorAll('.sentence-token').forEach(tok => {
        tok.addEventListener('click', () => { built.splice(parseInt(tok.dataset.bi), 1); rerender(); });
      });
    }

    container.innerHTML = `
      <div class="exercise-header">
        <span class="exercise-type-label">Satz bauen</span>
        <span class="exercise-counter">${idx + 1} / ${sentences.length}</span>
      </div>
      <p style="color:var(--color-text-2);margin-bottom:0.75rem">Baue: <strong>${s.german}</strong></p>
      <div class="sentence-builder" id="buildZone"></div>
      <div class="word-bank" id="wordBank"></div>
      <div style="margin-top:1rem;display:flex;gap:0.5rem">
        <button class="btn btn-primary" id="woCheck">Prüfen</button>
        <button class="btn btn-ghost" id="woClear">Zurücksetzen</button>
      </div>
      <div id="woFb" style="margin-top:1rem"></div>`;

    rerender();
    container.querySelector('#woClear').addEventListener('click', () => { built = []; rerender(); });
    container.querySelector('#woCheck').addEventListener('click', () => {
      const ok = JSON.stringify(built) === JSON.stringify(s.words);
      if (ok) { playCorrect(); score++; }
      else playWrong();
      container.querySelector('#woFb').innerHTML = ok
        ? `<div class="feedback-bar correct"><span>✓</span><div>Richtig!</div></div>`
        : `<div class="feedback-bar wrong"><span>✗</span><div>Korrekt: <span lang="he" style="font-family:var(--font-he);direction:rtl">${s.words.join(' ')}</span></div></div>`;
      idx++;
      setTimeout(render, 1600);
    });
  }

  render();
}
