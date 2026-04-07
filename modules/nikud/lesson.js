import { loadJSON, shuffle } from '../../js/utils.js';

export async function nikudPage() {
  const nikud = await loadJSON('data/nikud.json');

  const grid = nikud.map(n => `
    <div class="nikud-card" data-id="${n.id}" tabindex="0" role="button">
      <div class="nikud-example" lang="he">${n.example}</div>
      <div class="nikud-name">${n.name}</div>
      <div class="nikud-sound">${n.sound}</div>
    </div>`).join('');

  return `
<div class="lesson-wrapper" data-page-title="Nikud — Vokalzeichen">
  <div class="lesson-header">
    <div class="lesson-breadcrumb"><a href="#/dashboard">Übersicht</a> › A1 › Nikud</div>
    <div class="lesson-title-area">
      <div>
        <h1 class="lesson-title">Nikud <span lang="he" style="font-family:var(--font-he)">נִקּוּד</span></h1>
        <p class="lesson-subtitle">Hebräisch wird normalerweise ohne Vokale geschrieben. Nikud sind kleine Punkte und Striche, die in Lernmaterialien, Kinderbüchern und der Bibel die Aussprache anzeigen.</p>
      </div>
      <div class="lesson-progress"><span class="lesson-xp">+50 XP</span></div>
    </div>
  </div>

  <div class="grammar-block">
    <h3>Warum Nikud?</h3>
    <p>Arabisch, Hebräisch und andere semitische Sprachen schreiben normalerweise nur Konsonanten. Fortgeschrittene Leser ergänzen die Vokale aus dem Kontext. Als Anfänger lernst du mit Nikud — und liest später auch ohne!</p>
  </div>

  <h2 style="font-size:1.1rem;margin:1.5rem 0 1rem">Die 10 wichtigsten Vokalzeichen</h2>
  <div class="nikud-grid">${grid}</div>

  <div id="nikudDetail" style="display:none;margin-top:1.5rem" class="card">
    <div style="display:flex;gap:2rem;align-items:flex-start;flex-wrap:wrap">
      <div style="text-align:center">
        <div id="ndEx" lang="he" style="font-family:var(--font-he);font-size:5rem;direction:rtl;color:var(--color-primary);line-height:1.5">בַ</div>
        <button id="ndAudio" class="letter-audio-btn">🔊 Hören</button>
      </div>
      <div style="flex:1">
        <h3 id="ndName" style="margin-bottom:0.25rem;font-size:1.2rem"></h3>
        <p id="ndSound" style="color:var(--color-text-2);margin-bottom:0.5rem"></p>
        <div id="ndGerman" style="background:var(--color-primary-light);padding:0.5rem 0.75rem;border-radius:8px;font-size:0.9rem;margin-bottom:0.75rem"></div>
        <p id="ndWord" style="font-size:0.9rem;color:var(--color-text-2)"></p>
        <p id="ndPos" style="font-size:0.8rem;color:var(--color-text-3);margin-top:0.25rem"></p>
      </div>
    </div>
  </div>

  <div class="exercise-shell" style="margin-top:2rem">
    <div class="exercise-header">
      <span class="exercise-type-label">Nikud-Drill</span>
      <span class="exercise-counter" id="ndCounter">1 / 10</span>
    </div>
    <div id="ndDrillArea" style="text-align:center;padding:1rem 0">
      <div id="ndQ" lang="he" style="font-family:var(--font-he);font-size:6rem;direction:rtl;color:var(--color-text);line-height:1.5;margin-bottom:0.5rem">בַ</div>
      <p style="color:var(--color-text-2);margin-bottom:1.5rem">Welchen Laut ergibt dieses Vokalzeichen?</p>
      <div class="quiz-options" id="ndOpts"></div>
      <div id="ndFb" style="margin-top:1rem"></div>
    </div>
    <div class="progress-bar-wrap" style="margin-top:1.5rem">
      <div class="progress-bar" id="ndBar" style="width:0%"></div>
    </div>
  </div>
</div>

<script type="module">
setTimeout(async () => {
  const { speakHebrew, playCorrect, playWrong } = await import('/js/audio.js');
  const { shuffle } = await import('/js/utils.js');
  const { saveModuleProgress } = await import('/js/progress.js');
  const nikud = await fetch('/data/nikud.json').then(r => r.json());

  // Card detail
  document.querySelectorAll('.nikud-card').forEach(card => {
    card.addEventListener('click', () => {
      const n = nikud.find(x => x.id === card.dataset.id);
      if (!n) return;
      speakHebrew(n.example);
      document.getElementById('nikudDetail').style.display = 'block';
      document.getElementById('ndEx').textContent = n.example;
      document.getElementById('ndAudio').onclick = () => speakHebrew(n.example);
      document.getElementById('ndName').textContent = n.name + ' (' + n.nameHe + ')';
      document.getElementById('ndSound').textContent = n.sound + '  IPA: [' + n.ipa + ']';
      document.getElementById('ndGerman').textContent = '🇩🇪 ' + n.germanComparison;
      document.getElementById('ndWord').textContent = 'Beispiel: ' + n.exampleWord + ' (' + n.exampleWordTranslit + ') = ' + n.exampleWordMeaning;
      document.getElementById('ndPos').textContent = 'Position: ' + n.position;
      card.scrollIntoView({ behavior:'smooth', block:'nearest' });
    });
    card.addEventListener('keydown', e => { if (e.key==='Enter') card.click(); });
  });

  // Drill
  const drillList = shuffle([...nikud]);
  let idx = 0, score = 0;

  function renderDrill() {
    const area = document.getElementById('ndDrillArea');
    if (idx >= drillList.length) {
      const pct = Math.round(score / drillList.length * 100);
      area.innerHTML = '<div class="completion-screen"><div class="completion-trophy">' + (pct >= 70 ? '🌟' : '📚') + '</div>'
        + '<h3 class="completion-title">Nikud-Drill abgeschlossen!</h3>'
        + '<div class="completion-stats">'
        + '<div class="completion-stat"><div class="completion-stat-num">' + score + '</div><div class="completion-stat-label">Richtig</div></div>'
        + '<div class="completion-stat"><div class="completion-stat-num">' + pct + '%</div><div class="completion-stat-label">Ergebnis</div></div>'
        + '</div>'
        + '<button id="saveNikud" class="btn btn-primary" style="margin-top:1rem">+50 XP einlösen</button></div>';
      document.getElementById('saveNikud')?.addEventListener('click', async () => {
        await saveModuleProgress('nikud', { score: pct, xp: 50, completed: true });
        document.dispatchEvent(new CustomEvent('progress:updated'));
        document.getElementById('saveNikud').textContent = '✓ Gespeichert!';
        document.getElementById('saveNikud').disabled = true;
      });
      return;
    }
    const curr = drillList[idx];
    const wrong = shuffle(nikud.filter(n => n.id !== curr.id)).slice(0, 3);
    const opts  = shuffle([curr, ...wrong]);
    document.getElementById('ndCounter').textContent = (idx + 1) + ' / ' + nikud.length;
    document.getElementById('ndBar').style.width = (idx / nikud.length * 100) + '%';
    speakHebrew(curr.example);
    area.innerHTML = '<div lang="he" style="font-family:var(--font-he);font-size:6rem;direction:rtl;color:var(--color-text);line-height:1.5;margin-bottom:0.5rem;text-align:center">'
      + curr.example + '</div>'
      + '<p style="color:var(--color-text-2);margin-bottom:1.5rem;text-align:center">Welchen Laut ergibt dieses Vokalzeichen?</p>'
      + '<div class="quiz-options" id="ndOpts">'
      + opts.map(o => '<button class="quiz-option" data-correct="' + (o.id === curr.id) + '">' + o.sound + '</button>').join('')
      + '</div><div id="ndFb" style="margin-top:1rem"></div>';
    area.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.correct === 'true';
        area.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) area.querySelectorAll('.quiz-option').forEach(b => { if (b.dataset.correct === 'true') b.classList.add('correct'); });
        if (ok) { playCorrect(); score++; }
        else { playWrong(); area.querySelector('#ndFb').innerHTML = '<div class="feedback-bar wrong"><span>✗</span><div>Richtig: <strong>' + curr.name + '</strong> = ' + curr.sound + '</div></div>'; }
        idx++;
        setTimeout(renderDrill, 1350);
      });
    });
  }
  renderDrill();
}, 50);
</script>`;
}
