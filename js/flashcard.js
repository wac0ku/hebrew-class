/**
 * Flashcard deck with SM-2 spaced repetition integration
 */
import { speakHebrew } from './audio.js';
import { updateVocabWord } from './progress.js';

export function createFlashcardDeck(words, container, opts = {}) {
  let idx = 0, results = [];

  function render() {
    if (idx >= words.length) { showSummary(); return; }
    const w = words[idx];
    container.innerHTML = `
      <div style="text-align:center;margin-bottom:0.75rem">
        <span style="font-size:0.85rem;color:var(--color-text-3)">${idx + 1} / ${words.length}</span>
      </div>
      <div class="progress-bar-wrap" style="margin-bottom:1.5rem">
        <div class="progress-bar" style="width:${idx / words.length * 100}%"></div>
      </div>
      <div class="flashcard-container">
        <div class="flashcard" id="fc">
          <div class="flashcard-front">
            <div class="flashcard-word" lang="he">${w.hebrew}</div>
            ${opts.showTransliteration !== false && w.transliteration
              ? `<div class="flashcard-transliteration">${w.transliteration}</div>` : ''}
            <button class="letter-audio-btn" id="fcAudio" style="margin-top:0.75rem">🔊 Anhören</button>
            <div class="flashcard-hint">Tippe zum Wenden ↩</div>
          </div>
          <div class="flashcard-back">
            <div class="flashcard-translation">${w.german}</div>
            ${w.example ? `<div class="flashcard-transliteration" style="font-size:0.85rem;margin-top:0.5rem;opacity:0.85">${w.example}</div>` : ''}
            <div class="flashcard-hint">Wie gut wusstest du das?</div>
          </div>
        </div>
      </div>
      <div id="fcRatings" style="display:none;margin-top:1.5rem">
        <p style="text-align:center;font-size:0.8rem;color:var(--color-text-3);margin-bottom:0.5rem">Wie gut wusstest du es?</p>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.4rem">
          <button class="btn btn-danger btn-sm" data-q="0" style="flex-direction:column;height:auto;padding:0.5rem">
            <span>😰</span><small>Nicht gewusst</small>
          </button>
          <button class="btn btn-ghost btn-sm" data-q="2" style="flex-direction:column;height:auto;padding:0.5rem">
            <span>😅</span><small>Fast</small>
          </button>
          <button class="btn btn-outline btn-sm" data-q="4" style="flex-direction:column;height:auto;padding:0.5rem">
            <span>😊</span><small>Gut</small>
          </button>
          <button class="btn btn-success btn-sm" data-q="5" style="flex-direction:column;height:auto;padding:0.5rem">
            <span>🌟</span><small>Perfekt</small>
          </button>
        </div>
      </div>`;

    const fc = container.querySelector('#fc');
    fc.style.cursor = 'pointer';
    fc.addEventListener('click', e => {
      if (e.target.id === 'fcAudio') return;
      fc.classList.toggle('flipped');
      container.querySelector('#fcRatings').style.display =
        fc.classList.contains('flipped') ? 'block' : 'none';
    });

    container.querySelector('#fcAudio').addEventListener('click', e => {
      e.stopPropagation();
      speakHebrew(w.hebrew);
    });
    if (opts.autoAudio) speakHebrew(w.hebrew);

    container.querySelectorAll('#fcRatings button').forEach(btn => {
      btn.addEventListener('click', () => {
        const quality = parseInt(btn.dataset.q);
        if (w.id) updateVocabWord(w.id, quality);
        results.push({ word: w, quality });
        idx++;
        render();
      });
    });
  }

  function showSummary() {
    const good = results.filter(r => r.quality >= 3).length;
    const pct  = results.length ? Math.round(good / results.length * 100) : 0;
    const hard = results.filter(r => r.quality < 3).map(r => r.word);
    container.innerHTML = `
      <div class="completion-screen">
        <div class="completion-trophy">${pct >= 80 ? '🌟' : pct >= 60 ? '👍' : '📚'}</div>
        <h2 class="completion-title">Kartenstapel abgeschlossen!</h2>
        <p style="color:var(--color-text-2);max-width:380px;margin:0 auto 1.5rem">
          Spaced Repetition sorgt dafür, dass schwierige Karten bald wiederholt werden.
        </p>
        <div class="completion-stats">
          <div class="completion-stat">
            <div class="completion-stat-num">${good}</div>
            <div class="completion-stat-label">Gut/Perfekt</div>
          </div>
          <div class="completion-stat">
            <div class="completion-stat-num">${results.length - good}</div>
            <div class="completion-stat-label">Wiederholen</div>
          </div>
          <div class="completion-stat">
            <div class="completion-stat-num">${pct}%</div>
            <div class="completion-stat-label">Beherrscht</div>
          </div>
        </div>
        <div class="completion-actions">
          <button class="btn btn-primary" id="fcDone">Fertig</button>
          ${hard.length > 0
            ? `<button class="btn btn-outline" id="fcRepeat">Schwierige (${hard.length}) wiederholen</button>`
            : ''}
        </div>
      </div>`;
    container.querySelector('#fcDone').addEventListener('click', () => opts.onComplete?.(good, results.length));
    if (hard.length > 0) {
      container.querySelector('#fcRepeat')?.addEventListener('click', () => {
        idx = 0; results = [];
        // Rebuild with only hard words
        const hardWords = hard;
        container.innerHTML = '';
        createFlashcardDeck(hardWords, container, opts);
      });
    }
  }

  render();
}
