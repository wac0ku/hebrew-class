export async function zahlPage() {
  const zahlen = [
    {num:1,  m:'אֶחָד',    f:'אַחַת',    transM:'echad',    transF:'achat',    de:'eins'},
    {num:2,  m:'שְׁנַיִם', f:'שְׁתַּיִם',transM:'shnaim',  transF:'shtaim',   de:'zwei'},
    {num:3,  m:'שְׁלֹשָׁה',f:'שָׁלֹשׁ',  transM:'shlosha',  transF:'shalosh',  de:'drei'},
    {num:4,  m:'אַרְבָּעָה',f:'אַרְבַּע', transM:"arba'a",   transF:'arba',     de:'vier'},
    {num:5,  m:'חֲמִישָׁה', f:'חָמֵשׁ',  transM:'chamisha', transF:'chamesh',  de:'fünf'},
    {num:6,  m:'שִׁשָּׁה',  f:'שֵׁשׁ',   transM:'shisha',   transF:'shesh',    de:'sechs'},
    {num:7,  m:'שִׁבְעָה',  f:'שֶׁבַע',  transM:"shiv'a",   transF:'sheva',    de:'sieben'},
    {num:8,  m:'שְׁמוֹנָה', f:'שְׁמֹנֶה',transM:'shmona',   transF:'shmone',   de:'acht'},
    {num:9,  m:'תִּשְׁעָה', f:'תֵּשַׁע',  transM:"tish'a",   transF:'tesha',    de:'neun'},
    {num:10, m:'עֲשָׂרָה',  f:'עֶשֶׂר',  transM:'asara',    transF:'eser',     de:'zehn'},
  ];

  const rows = zahlen.map(z => `
    <tr>
      <td style="font-size:1.5rem;font-weight:700;color:var(--color-primary);text-align:center">${z.num}</td>
      <td lang="he" style="font-family:var(--font-he);font-size:1.4rem;direction:rtl;text-align:right;cursor:pointer" onclick="(async()=>{const {speakHebrew}=await import('/js/audio.js');speakHebrew('${z.m}');})()">
        ${z.m} <span style="font-size:0.75rem;opacity:0.5" title="fem">${z.f}</span>
      </td>
      <td style="color:var(--color-text-2);font-size:0.85rem">${z.transM} / ${z.transF}</td>
      <td style="font-weight:600">${z.de}</td>
      <td><button class="btn-icon btn" style="font-size:0.9rem" onclick="(async()=>{const {speakHebrew}=await import('/js/audio.js');speakHebrew('${z.m}');})()">🔊</button></td>
    </tr>`).join('');

  return `
<div class="lesson-wrapper" data-page-title="Zahlen 1–10">
  <div class="lesson-header">
    <div class="lesson-breadcrumb"><a href="#/dashboard">Übersicht</a> › A1 › Zahlen</div>
    <h1 class="lesson-title">Zahlen 1–10 <span lang="he" style="font-family:var(--font-he)">מִסְפָּרִים</span></h1>
    <p class="lesson-subtitle">Hebräische Zahlen haben zwei Formen: maskulin und feminin — je nach Geschlecht des gezählten Objekts.</p>
  </div>

  <div class="grammar-block">
    <h3>Maskulin vs. Feminin bei Zahlen</h3>
    <p>Im Hebräischen stimmt die Zahl im Geschlecht mit dem Nomen überein. Interessanterweise gilt: Die längere Form (maskulin) wird für männliche Nomen verwendet, die kürzere (feminin) für weibliche. Beispiel: שְׁלֹשָׁה יְלָדִים (drei Jungen) aber שָׁלֹשׁ יְלָדוֹת (drei Mädchen).</p>
  </div>

  <div class="card" style="margin:1.5rem 0;overflow-x:auto">
    <table class="grammar-table" style="width:100%">
      <thead>
        <tr>
          <th style="text-align:center">Ziffer</th>
          <th style="text-align:right">Hebräisch (m / f)</th>
          <th>Transliteration</th>
          <th>Deutsch</th>
          <th>Audio</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  </div>

  <div class="exercise-shell">
    <div class="exercise-header">
      <span class="exercise-type-label">Zahlen-Quiz</span>
      <span class="exercise-counter" id="zCounter">1 / 10</span>
    </div>
    <div id="zArea" style="text-align:center;padding:1rem 0">
      <p id="zQ" style="font-size:1.2rem;margin-bottom:1.5rem;color:var(--color-text-2)">Lade...</p>
      <div class="quiz-options" id="zOpts"></div>
      <div id="zFb" style="margin-top:1rem"></div>
    </div>
    <div class="progress-bar-wrap" style="margin-top:1.5rem">
      <div class="progress-bar" id="zBar" style="width:0%"></div>
    </div>
  </div>
</div>

<script type="module">
setTimeout(async () => {
  const { speakHebrew, playCorrect, playWrong } = await import('/js/audio.js');
  const { shuffle } = await import('/js/utils.js');
  const { saveModuleProgress } = await import('/js/progress.js');
  const zahlen = [
    {num:1,m:'אֶחָד',f:'אַחַת',de:'eins'},{num:2,m:'שְׁנַיִם',f:'שְׁתַּיִם',de:'zwei'},
    {num:3,m:'שְׁלֹשָׁה',f:'שָׁלֹשׁ',de:'drei'},{num:4,m:'אַרְבָּעָה',f:'אַרְבַּע',de:'vier'},
    {num:5,m:'חֲמִישָׁה',f:'חָמֵשׁ',de:'fünf'},{num:6,m:'שִׁשָּׁה',f:'שֵׁשׁ',de:'sechs'},
    {num:7,m:'שִׁבְעָה',f:'שֶׁבַע',de:'sieben'},{num:8,m:'שְׁמוֹנָה',f:'שְׁמֹנֶה',de:'acht'},
    {num:9,m:'תִּשְׁעָה',f:'תֵּשַׁע',de:'neun'},{num:10,m:'עֲשָׂרָה',f:'עֶשֶׂר',de:'zehn'},
  ];
  const qs = shuffle([...zahlen]);
  let idx = 0, score = 0;
  function render() {
    const area = document.getElementById('zArea');
    if (idx >= qs.length) {
      const pct = Math.round(score/qs.length*100);
      area.innerHTML = '<div class="completion-screen"><div class="completion-trophy">'+(pct>=70?'🔢':'📚')+'</div>'
        +'<h3 class="completion-title">Zahlen gelernt!</h3>'
        +'<div class="completion-stats"><div class="completion-stat"><div class="completion-stat-num">'+score+'</div><div class="completion-stat-label">Richtig</div></div></div>'
        +'<button id="saveZ" class="btn btn-primary" style="margin-top:1rem">+30 XP einlösen</button></div>';
      document.getElementById('saveZ')?.addEventListener('click', async () => {
        await saveModuleProgress('zahlen-1-10', { score: pct, xp: 30, completed: true });
        document.dispatchEvent(new CustomEvent('progress:updated'));
        document.getElementById('saveZ').textContent = '✓ Gespeichert!';
        document.getElementById('saveZ').disabled = true;
      });
      return;
    }
    const curr = qs[idx];
    // Mix: show hebrew → pick german number, or show number → pick hebrew
    const type = idx % 2 === 0 ? 'he2de' : 'de2he';
    const wrong = shuffle(zahlen.filter(z => z.num !== curr.num)).slice(0, 3);
    const opts  = shuffle([curr, ...wrong]);
    document.getElementById('zCounter').textContent = (idx+1) + ' / ' + qs.length;
    document.getElementById('zBar').style.width = (idx/qs.length*100) + '%';
    speakHebrew(curr.m);
    if (type === 'he2de') {
      area.innerHTML = '<div lang="he" style="font-family:var(--font-he);font-size:5rem;direction:rtl;color:var(--color-primary);line-height:1;margin-bottom:0.75rem;text-align:center">'+curr.m+'</div>'
        +'<p style="color:var(--color-text-2);margin-bottom:1.5rem;text-align:center">Welche Zahl ist das?</p>'
        +'<div class="quiz-options" id="zOpts">'
        +opts.map(o=>'<button class="quiz-option" data-correct="'+(o.num===curr.num)+'">'+o.num+' — '+o.de+'</button>').join('')
        +'</div><div id="zFb" style="margin-top:1rem"></div>';
    } else {
      area.innerHTML = '<div style="font-size:4rem;font-weight:700;color:var(--color-primary);margin-bottom:0.75rem;text-align:center">'+curr.num+'</div>'
        +'<p style="color:var(--color-text-2);margin-bottom:1.5rem;text-align:center">Wie lautet diese Zahl auf Hebräisch?</p>'
        +'<div class="quiz-options" id="zOpts">'
        +opts.map(o=>'<button class="quiz-option" lang="he" data-correct="'+(o.num===curr.num)+'" style="font-family:var(--font-he);font-size:1.3rem;direction:rtl">'+o.m+'</button>').join('')
        +'</div><div id="zFb" style="margin-top:1rem"></div>';
    }
    area.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.correct === 'true';
        area.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
        btn.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) area.querySelectorAll('.quiz-option').forEach(b => { if(b.dataset.correct==='true') b.classList.add('correct'); });
        if (ok) { playCorrect(); score++; } else playWrong();
        idx++;
        setTimeout(render, 1350);
      });
    });
  }
  render();
}, 50);
</script>`;
}
