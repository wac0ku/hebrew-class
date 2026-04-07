export async function begrPage() {
  const phrases = [
    {he:'שָׁלוֹם',          trans:'Shalom',          de:'Hallo / Frieden',        ctx:'Universell — Begrüßung und Abschied'},
    {he:'בֹּקֶר טוֹב',      trans:'Boker tov',        de:'Guten Morgen',            ctx:'Morgens'},
    {he:'צָהֳרַיִם טוֹבִים',trans:'Tzohorayim tovim', de:'Guten Mittag',            ctx:'Zur Mittagszeit'},
    {he:'עֶרֶב טוֹב',       trans:'Erev tov',         de:'Guten Abend',             ctx:'Am Abend'},
    {he:'לַיְלָה טוֹב',     trans:'Laila tov',        de:'Gute Nacht',              ctx:'Vor dem Schlafen'},
    {he:'מַה שְּׁלוֹמְךָ?', trans:'Ma shlomcha?',     de:'Wie geht es dir? (m)',    ctx:'An einen Mann'},
    {he:'מַה שְּׁלוֹמֵךְ?', trans:'Ma shlomech?',     de:'Wie geht es dir? (f)',    ctx:'An eine Frau'},
    {he:'בְּסֵדֶר',         trans:'Beseder',          de:'In Ordnung / Okay',       ctx:'Antwort: "Wie geht es dir?"'},
    {he:'תּוֹדָה',           trans:'Toda',             de:'Danke',                   ctx:'Immer passend'},
    {he:'תּוֹדָה רַבָּה',    trans:'Toda raba',        de:'Vielen Dank',             ctx:'Betonte Dankbarkeit'},
    {he:'בְּבַקָּשָׁה',     trans:'Bevakasha',        de:'Bitte / Gern geschehen',  ctx:'Als Bitte oder als Antwort auf Danke'},
    {he:'סְלִיחָה',          trans:'Slicha',           de:'Entschuldigung',          ctx:'Um Entschuldigung bitten oder "Bitte?" (nicht verstanden)'},
    {he:'כֵּן',              trans:'Ken',              de:'Ja',                      ctx:'Zustimmung'},
    {he:'לֹא',               trans:'Lo',               de:'Nein',                    ctx:'Verneinung'},
    {he:'לְהִתְרָאוֹת',     trans:'Lehitraot',        de:'Auf Wiedersehen',         ctx:'Beim Abschied'},
    {he:'יַאלָּה',           trans:'Yalla',            de:'Los! / Komm! / Na dann!', ctx:'Umgangssprachlich — sehr häufig im Alltag'},
  ];

  const cards = phrases.map((p, i) => `
    <div class="card" style="display:flex;gap:1.5rem;align-items:center;flex-wrap:wrap;padding:1rem 1.25rem" data-idx="${i}">
      <div lang="he" style="font-family:var(--font-he);font-size:1.8rem;direction:rtl;color:var(--color-primary);min-width:180px;text-align:right">${p.he}</div>
      <div style="flex:1;min-width:160px">
        <div style="font-weight:600;font-size:1rem">${p.de}</div>
        <div style="color:var(--color-text-2);font-size:0.85rem">${p.trans}</div>
        <div style="color:var(--color-text-3);font-size:0.78rem;margin-top:2px">💬 ${p.ctx}</div>
      </div>
      <button class="letter-audio-btn phrase-audio" data-text="${p.he}">🔊</button>
    </div>`).join('');

  return `
<div class="lesson-wrapper" data-page-title="Begrüßungen">
  <div class="lesson-header">
    <div class="lesson-breadcrumb"><a href="#/dashboard">Übersicht</a> › A1 › Begrüßungen</div>
    <h1 class="lesson-title">Begrüßungen & Alltagsphrasen <span lang="he" style="font-family:var(--font-he)">בְּרָכוֹת</span></h1>
    <p class="lesson-subtitle">Die wichtigsten Ausdrücke für alltägliche Begegnungen — von Shalom bis Yalla.</p>
  </div>

  <div class="grammar-block">
    <h3>Tipp für Deutsche</h3>
    <p><strong>שָׁלוֹם (Shalom)</strong> bedeutet sowohl "Hallo" als auch "Auf Wiedersehen" — genau wie das deutsche "Tschüss" oder das österreichische "Servus". Und <strong>תּוֹדָה</strong> klingt fast wie "Toda" — vielleicht sogar schon bekannt?</p>
  </div>

  <div style="display:flex;flex-direction:column;gap:0.75rem;margin:1.5rem 0">${cards}</div>

  <div class="exercise-shell" style="margin-top:2rem">
    <div class="exercise-header">
      <span class="exercise-type-label">Phrase-Quiz</span>
      <span class="exercise-counter" id="bCounter">1 / 8</span>
    </div>
    <div id="bArea" style="text-align:center;padding:1rem 0">
      <p style="color:var(--color-text-2)">Lade Quiz...</p>
    </div>
    <div class="progress-bar-wrap" style="margin-top:1.5rem">
      <div class="progress-bar" id="bBar" style="width:0%"></div>
    </div>
  </div>
</div>

<script type="module">
setTimeout(async () => {
  const { speakHebrew, playCorrect, playWrong } = await import('/js/audio.js');
  const { shuffle } = await import('/js/utils.js');
  const { saveModuleProgress } = await import('/js/progress.js');

  const phrases = [
    {he:'שָׁלוֹם',trans:'Shalom',de:'Hallo / Frieden'},{he:'בֹּקֶר טוֹב',trans:'Boker tov',de:'Guten Morgen'},
    {he:'עֶרֶב טוֹב',trans:'Erev tov',de:'Guten Abend'},{he:'לַיְלָה טוֹב',trans:'Laila tov',de:'Gute Nacht'},
    {he:'תּוֹדָה',trans:'Toda',de:'Danke'},{he:'בְּבַקָּשָׁה',trans:'Bevakasha',de:'Bitte / Gern geschehen'},
    {he:'סְלִיחָה',trans:'Slicha',de:'Entschuldigung'},{he:'לְהִתְרָאוֹת',trans:'Lehitraot',de:'Auf Wiedersehen'},
    {he:'כֵּן',trans:'Ken',de:'Ja'},{he:'לֹא',trans:'Lo',de:'Nein'},
    {he:'בְּסֵדֶר',trans:'Beseder',de:'Okay'},{he:'יַאלָּה',trans:'Yalla',de:'Los!'},
    {he:'מַה שְּׁלוֹמְךָ?',trans:'Ma shlomcha?',de:'Wie geht es dir?'},{he:'תּוֹדָה רַבָּה',trans:'Toda raba',de:'Vielen Dank'},
  ];

  // Audio buttons
  document.querySelectorAll('.phrase-audio').forEach(btn => {
    btn.addEventListener('click', () => speakHebrew(btn.dataset.text));
  });

  // Quiz: show German → pick Hebrew
  const qs = shuffle([...phrases]).slice(0, 8);
  let idx = 0, score = 0;

  function render() {
    const area = document.getElementById('bArea');
    if (idx >= qs.length) {
      const pct = Math.round(score/qs.length*100);
      area.innerHTML = '<div class="completion-screen"><div class="completion-trophy">'+(pct>=70?'👋':'📚')+'</div>'
        +'<h3 class="completion-title">Quiz abgeschlossen!</h3>'
        +'<div class="completion-stats"><div class="completion-stat"><div class="completion-stat-num">'+score+'/'+qs.length+'</div><div class="completion-stat-label">Richtig</div></div></div>'
        +'<button id="saveB" class="btn btn-primary" style="margin-top:1rem">+30 XP einlösen</button></div>';
      document.getElementById('saveB')?.addEventListener('click', async () => {
        await saveModuleProgress('begruessung', { score: pct, xp: 30, completed: true });
        document.dispatchEvent(new CustomEvent('progress:updated'));
        document.getElementById('saveB').textContent = '✓ Gespeichert!';
        document.getElementById('saveB').disabled = true;
      });
      return;
    }
    const curr = qs[idx];
    const wrong = shuffle(phrases.filter(p => p.he !== curr.he)).slice(0, 3);
    const opts  = shuffle([curr, ...wrong]);
    document.getElementById('bCounter').textContent = (idx+1) + ' / ' + qs.length;
    document.getElementById('bBar').style.width = (idx/qs.length*100) + '%';
    area.innerHTML = '<p style="font-size:1.2rem;font-weight:600;margin-bottom:1.5rem;color:var(--color-text)">'+curr.de+'</p>'
      +'<div class="quiz-options" id="bOpts" style="grid-template-columns:1fr">'
      +opts.map(o=>'<button class="quiz-option" lang="he" data-correct="'+(o.he===curr.he)+'" style="font-family:var(--font-he);font-size:1.3rem;direction:rtl">'+o.he+'</button>').join('')
      +'</div><div id="bFb" style="margin-top:1rem"></div>';
    area.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.correct === 'true';
        area.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) area.querySelectorAll('.quiz-option').forEach(b => { if(b.dataset.correct==='true') b.classList.add('correct'); });
        if (ok) { playCorrect(); score++; speakHebrew(curr.he); }
        else { playWrong(); area.querySelector('#bFb').innerHTML='<div class="feedback-bar wrong"><span>✗</span><div>Richtig: <span lang="he" style="font-family:var(--font-he)">'+curr.he+'</span> = '+curr.de+'</div></div>'; }
        idx++;
        setTimeout(render, 1400);
      });
    });
  }
  render();
}, 50);
</script>`;
}
