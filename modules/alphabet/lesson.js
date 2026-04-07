import { loadJSON, shuffle } from '../../js/utils.js';
import { speakHebrew } from '../../js/audio.js';
import { saveModuleProgress } from '../../js/progress.js';

export async function alphabetPage() {
  const letters = await loadJSON('data/alphabet.json');
  const standard = letters.filter(l => l.category === 'standard');
  const sofit    = letters.filter(l => l.category === 'sofit');

  const gridCards = standard.map(l => `
    <div class="aleph-bet-card" data-id="${l.id}" data-letter="${l.letter}"
         data-name="${l.name}" tabindex="0" role="button" aria-label="${l.name}">
      <div class="aleph-bet-letter" lang="he">${l.letter}</div>
      <div class="aleph-bet-name">${l.name}</div>
      <div class="aleph-bet-sound">${l.ipa}</div>
    </div>`).join('');

  const sofitCards = sofit.map(s => `
    <div class="aleph-bet-card" data-id="${s.id}" data-letter="${s.letter}" tabindex="0">
      <div class="aleph-bet-letter" lang="he">${s.letter}</div>
      <div class="aleph-bet-name">${s.name}</div>
      <div class="aleph-bet-sound" style="font-size:0.7rem">nur am Wortende</div>
    </div>`).join('');

  return `
<div class="lesson-wrapper" data-page-title="Das Aleph-Bet">
  <div class="lesson-header">
    <div class="lesson-breadcrumb"><a href="#/dashboard">Übersicht</a> › A1 › Aleph-Bet</div>
    <div class="lesson-title-area">
      <div>
        <h1 class="lesson-title">Das Aleph-Bet <span lang="he" style="font-family:var(--font-he)">הָאָלֶף-בֵּית</span></h1>
        <p class="lesson-subtitle">22 Buchstaben — alle Konsonanten — von rechts nach links geschrieben. Dazu 5 Sonderformen am Wortende (Sofit).</p>
      </div>
      <div class="lesson-progress">
        <span class="lesson-xp">+50 XP</span>
      </div>
    </div>
  </div>

  <!-- TABS -->
  <div style="display:flex;gap:4px;margin-bottom:1.5rem;border-bottom:2px solid var(--color-border)">
    <button class="tab-btn" data-tab="kennen" style="padding:0.5rem 1.25rem;border:none;background:none;cursor:pointer;font-weight:600;font-size:0.9rem;border-bottom:3px solid var(--color-primary);color:var(--color-primary);margin-bottom:-2px">1. Kennenlernen</button>
    <button class="tab-btn" data-tab="ueben" style="padding:0.5rem 1.25rem;border:none;background:none;cursor:pointer;font-weight:600;font-size:0.9rem;border-bottom:3px solid transparent;color:var(--color-text-2);margin-bottom:-2px">2. Üben</button>
    <button class="tab-btn" data-tab="sofit" style="padding:0.5rem 1.25rem;border:none;background:none;cursor:pointer;font-weight:600;font-size:0.9rem;border-bottom:3px solid transparent;color:var(--color-text-2);margin-bottom:-2px">3. Sofit</button>
    <button class="tab-btn" data-tab="schreiben" style="padding:0.5rem 1.25rem;border:none;background:none;cursor:pointer;font-weight:600;font-size:0.9rem;border-bottom:3px solid transparent;color:var(--color-text-2);margin-bottom:-2px">4. Schreiben ✍️</button>
  </div>

  <!-- TAB 1 -->
  <div id="tab-kennen">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem">
      <p style="color:var(--color-text-2);font-size:0.9rem">Klicke auf einen Buchstaben um Details und Audio zu sehen</p>
      <button id="playAllBtn" class="btn btn-outline btn-sm">▶ Alle abspielen</button>
    </div>
    <div class="alphabet-grid">${gridCards}</div>
    <div id="letterDetail" style="display:none;margin-top:1.5rem" class="card">
      <div style="display:flex;gap:2rem;align-items:flex-start;flex-wrap:wrap">
        <div style="text-align:center;min-width:100px">
          <div lang="he" id="dLetter" style="font-family:var(--font-he);font-size:6rem;color:var(--color-primary);line-height:1;direction:rtl">א</div>
          <button id="dAudio" class="letter-audio-btn" style="margin-top:0.5rem">🔊 Hören</button>
        </div>
        <div style="flex:1">
          <h3 id="dName" style="font-size:1.3rem;margin-bottom:0.25rem"></h3>
          <p id="dIpa" style="color:var(--color-text-2);font-size:0.9rem;margin-bottom:0.5rem"></p>
          <div id="dGerman" style="background:var(--color-primary-light);padding:0.5rem 0.75rem;border-radius:8px;font-size:0.9rem;margin-bottom:0.75rem"></div>
          <div id="dExamples" style="display:flex;gap:0.75rem;flex-wrap:wrap"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- TAB 2 -->
  <div id="tab-ueben" style="display:none">
    <div class="exercise-shell">
      <div class="exercise-header">
        <span class="exercise-type-label">Buchstaben-Erkennung</span>
        <span class="exercise-counter" id="pCounter">1 / 22</span>
      </div>
      <div id="practiceArea" style="text-align:center;padding:1rem 0">
        <div id="pLetter" lang="he" style="font-family:var(--font-he);font-size:8rem;color:var(--color-primary);line-height:1;direction:rtl;margin-bottom:1rem">א</div>
        <p style="color:var(--color-text-2);margin-bottom:1.5rem">Wie heißt dieser Buchstabe?</p>
        <div class="quiz-options" id="pOptions"></div>
        <div id="pFeedback" style="margin-top:1rem"></div>
      </div>
      <div class="progress-bar-wrap" style="margin-top:1.5rem">
        <div class="progress-bar" id="pBar" style="width:0%"></div>
      </div>
    </div>
  </div>

  <!-- TAB 3 -->
  <div id="tab-sofit" style="display:none">
    <div class="grammar-block">
      <h3>Die 5 Sofit-Formen (סוֹפִיּוֹת)</h3>
      <p>5 Buchstaben haben eine besondere Form, wenn sie am Wortende stehen. Die Aussprache bleibt gleich — nur die Form ändert sich:</p>
    </div>
    <div class="alphabet-grid" style="margin:1.5rem 0">${sofitCards}</div>
    <div class="grammar-block" style="margin-top:1rem">
      <h3>Eselsbrücke: KMNPTZ</h3>
      <p>Die 5 Buchstaben mit Endform: <strong>כ מ נ פ צ</strong> → <strong>ך ם ן ף ץ</strong></p>
    </div>
    <button id="finishAlphabetBtn" class="btn btn-primary btn-lg" style="margin-top:1.5rem">
      ✓ Aleph-Bet abgeschlossen — +50 XP
    </button>
    <div id="finishMsg" style="margin-top:1rem"></div>
  </div>

  <!-- TAB 4 -->
  <div id="tab-schreiben" style="display:none">
    <div class="grammar-block" style="margin-bottom:1.5rem">
      <h3>Buchstaben nachzeichnen ✍️</h3>
      <p>Zeichne jeden Buchstaben nach. Das graue Vorbild zeigt dir die Form — versuche, es so genau wie möglich nachzuzeichnen. Klicke <strong>Weiter</strong> wenn du fertig bist.</p>
    </div>
    <div id="tracingMount" style="max-width:480px;margin:0 auto"></div>
  </div>
</div>

<script type="module">
setTimeout(async () => {
  const { speakHebrew, playCorrect, playWrong } = await import('/js/audio.js');
  const { shuffle } = await import('/js/utils.js');
  const { saveModuleProgress } = await import('/js/progress.js');

  const letters = await fetch('/data/alphabet.json').then(r => r.json());
  const standard = letters.filter(l => l.category === 'standard');

  // ---- Tab switching ----
  let tracingStarted = false;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.style.borderBottomColor = 'transparent';
        b.style.color = 'var(--color-text-2)';
      });
      ['tab-kennen','tab-ueben','tab-sofit','tab-schreiben'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      btn.style.borderBottomColor = 'var(--color-primary)';
      btn.style.color = 'var(--color-primary)';
      const target = document.getElementById('tab-' + btn.dataset.tab);
      if (target) target.style.display = 'block';
      if (btn.dataset.tab === 'ueben') startPractice();
      if (btn.dataset.tab === 'schreiben' && !tracingStarted) {
        tracingStarted = true;
        import('/js/tracing.js').then(({ createTracingLesson }) => {
          const mount = document.getElementById('tracingMount');
          if (!mount) return;
          createTracingLesson(mount, standard, () => {
            mount.innerHTML += '<div class="feedback-bar correct" style="margin-top:1.5rem"><span>🏆</span>'
              + '<div><strong>Alle Buchstaben gezeichnet!</strong> Sehr gut gemacht.</div></div>';
          });
        });
      }
    });
  });

  // ---- Letter detail ----
  document.querySelectorAll('.aleph-bet-card[data-id]').forEach(card => {
    card.addEventListener('click', () => {
      const l = standard.find(x => x.id === card.dataset.id);
      if (!l) return;
      speakHebrew(l.letter);
      document.getElementById('letterDetail').style.display = 'block';
      document.getElementById('dLetter').textContent = l.letter;
      document.getElementById('dAudio').onclick = () => speakHebrew(l.letter);
      document.getElementById('dName').textContent = l.name + '  ' + l.nameHe;
      document.getElementById('dIpa').textContent = l.sound + '  [' + l.ipa + ']';
      document.getElementById('dGerman').textContent = '🇩🇪 ' + l.germanComparison;
      document.getElementById('dExamples').innerHTML = l.examples.map(e =>
        '<div style="background:var(--color-bg);border:1px solid var(--color-border);border-radius:8px;padding:0.5rem 0.75rem;text-align:center;cursor:pointer" onclick="(async()=>{const {speakHebrew}=await import(\'/js/audio.js\');speakHebrew(\''+e.word+'\');})()">'
        + '<div lang="he" style="font-family:var(--font-he);font-size:1.4rem;direction:rtl">' + e.word + '</div>'
        + '<div style="font-size:0.78rem;color:var(--color-text-2)">' + e.transliteration + ' = ' + e.meaning + '</div></div>'
      ).join('');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') card.click(); });
  });

  // ---- Play all ----
  let playingAll = false;
  document.getElementById('playAllBtn')?.addEventListener('click', async () => {
    if (playingAll) return;
    playingAll = true;
    const btn = document.getElementById('playAllBtn');
    btn.textContent = '⏸ Spielt...';
    for (const l of standard) {
      speakHebrew(l.letter);
      await new Promise(r => setTimeout(r, 900));
    }
    btn.textContent = '▶ Alle abspielen';
    playingAll = false;
  });

  // ---- Practice ----
  let practiceList = [], practiceIdx = 0, practiceScore = 0;

  function startPractice() {
    practiceList = shuffle([...standard]);
    practiceIdx = 0; practiceScore = 0;
    renderQuestion();
  }

  function renderQuestion() {
    const area = document.getElementById('practiceArea');
    if (practiceIdx >= practiceList.length) {
      area.innerHTML = '<div class="completion-screen">'
        + '<div class="completion-trophy">🎉</div>'
        + '<h2 class="completion-title">Alle 22 Buchstaben geübt!</h2>'
        + '<div class="completion-stats">'
        + '<div class="completion-stat"><div class="completion-stat-num">' + practiceScore + '</div><div class="completion-stat-label">Richtig</div></div>'
        + '<div class="completion-stat"><div class="completion-stat-num">' + (practiceList.length - practiceScore) + '</div><div class="completion-stat-label">Fehler</div></div>'
        + '</div>'
        + '<button class="btn btn-outline" onclick="document.querySelector(\'[data-tab=sofit]\').click()">Weiter zu Sofit →</button>'
        + '</div>';
      return;
    }
    const curr = practiceList[practiceIdx];
    const wrong = shuffle(standard.filter(l => l.id !== curr.id)).slice(0, 3);
    const opts  = shuffle([curr, ...wrong]);

    document.getElementById('pCounter').textContent = (practiceIdx + 1) + ' / ' + standard.length;
    document.getElementById('pBar').style.width = (practiceIdx / standard.length * 100) + '%';

    area.innerHTML = '<div id="pLetter" lang="he" style="font-family:var(--font-he);font-size:8rem;color:var(--color-primary);line-height:1;direction:rtl;margin-bottom:1rem;text-align:center">'
      + curr.letter + '</div>'
      + '<p style="color:var(--color-text-2);margin-bottom:1.5rem;text-align:center">Wie heißt dieser Buchstabe?</p>'
      + '<div class="quiz-options" id="pOptions">'
      + opts.map(o => '<button class="quiz-option" data-correct="' + (o.id === curr.id) + '">' + o.name + '</button>').join('')
      + '</div><div id="pFeedback" style="margin-top:1rem"></div>';

    speakHebrew(curr.letter);

    area.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.correct === 'true';
        area.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) area.querySelectorAll('.quiz-option').forEach(b => { if (b.dataset.correct === 'true') b.classList.add('correct'); });
        if (ok) { playCorrect(); practiceScore++; }
        else {
          playWrong();
          area.querySelector('#pFeedback').innerHTML = '<div class="feedback-bar wrong"><span>✗</span><div>Es war: <strong>' + curr.name + '</strong> (' + curr.sound + ')</div></div>';
        }
        practiceIdx++;
        setTimeout(renderQuestion, 1400);
      });
    });
  }

  // ---- Finish ----
  document.getElementById('finishAlphabetBtn')?.addEventListener('click', async () => {
    await saveModuleProgress('alphabet', { score: 100, xp: 50, completed: true });
    document.dispatchEvent(new CustomEvent('progress:updated'));
    const btn = document.getElementById('finishAlphabetBtn');
    btn.textContent = '✓ Gespeichert!';
    btn.disabled = true;
    btn.classList.replace('btn-primary', 'btn-success');
    document.getElementById('finishMsg').innerHTML = '<div class="feedback-bar correct" style="margin-top:1rem"><span>🏆</span><div><strong>+50 XP freigeschaltet!</strong> Weiter mit Nikud.</div></div>';
  });

  // ---- Sofit card audio ----
  const sofitLetters = letters.filter(l => l.category === 'sofit');
  document.querySelectorAll('#tab-sofit .aleph-bet-card').forEach(card => {
    card.addEventListener('click', () => {
      const s = sofitLetters.find(x => x.id === card.dataset.id);
      if (s) speakHebrew(s.letter);
    });
  });

}, 50);
</script>`;
}
