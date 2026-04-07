import { saveModuleProgress } from '../../js/progress.js';

const BINYANIM = [
  {
    id: 'paal', nameHe: 'פָּעַל', nameDe: "Pa'al", color: '#1a56c4',
    desc: 'Die Grundform — aktive, einfache Handlungen. Das häufigste Verbalmuster im Modernen Hebräisch.',
    root: 'כ-ת-ב', rootMeaning: 'schreiben',
    present: [{p:'אני/הוא',m:'כּוֹתֵב',de:'ich schreibe/er schreibt'},{p:'היא',m:'כּוֹתֶבֶת',de:'sie schreibt'},{p:'אנחנו/הם',m:'כּוֹתְבִים',de:'wir/sie schreiben (m)'}],
    past:    [{p:'אני',v:'כָּתַבְתִּי',de:'ich schrieb'},{p:'הוא',v:'כָּתַב',de:'er schrieb'},{p:'היא',v:'כָּתְבָה',de:'sie schrieb'}],
    future:  [{p:'אני',v:'אֶכְתֹּב',de:'ich werde schreiben'},{p:'הוא',v:'יִכְתֹּב',de:'er wird schreiben'}],
    tip: 'Erkenne Pa\'al an der schlichten Form ohne Präfixe. Die häufigsten Alltagsverben gehören zu Pa\'al.',
    examples: ['הָלַךְ (gehen)', 'אָכַל (essen)', 'שָׁמַע (hören)', 'רָאָה (sehen)'],
  },
  {
    id: 'nifal', nameHe: 'נִפְעַל', nameDe: "Nif'al", color: '#9c27b0',
    desc: 'Passiv oder Reflexiv von Pa\'al. "Etwas wird getan" oder "sich selbst tun".',
    root: 'כ-ת-ב', rootMeaning: 'geschrieben werden',
    present: [{p:'הוא',m:'נִכְתָּב',de:'wird geschrieben'},{p:'היא',m:'נִכְתֶּבֶת',de:'wird geschrieben (f)'}],
    past:    [{p:'הוא',v:'נִכְתַּב',de:'wurde geschrieben'}],
    future:  [{p:'הוא',v:'יִכָּתֵב',de:'wird geschrieben werden'}],
    tip: "Erkenne Nif'al am נ-Präfix in der Vergangenheit und am נ-Infix in Gegenwart/Zukunft.",
    examples: ['נִשְׁמַע (gehört werden)', 'נִפְגַּשׁ (sich treffen)', 'נִזְכַּר (sich erinnern)'],
  },
  {
    id: 'piel', nameHe: 'פִּיעֵל', nameDe: "Pi'el", color: '#e91e63',
    desc: 'Intensiv oder faktitiv — oft intensive oder wiederholte Handlungen, transitiv.',
    root: 'כ-ת-ב', rootMeaning: 'briefen / schriftlich kommunizieren',
    present: [{p:'הוא',m:'מְכַתֵּב',de:'brieft'},{p:'היא',m:'מְכַתֶּבֶת',de:'brieft (f)'}],
    past:    [{p:'הוא',v:'כִּתֵּב',de:'briefte'}],
    future:  [{p:'הוא',v:'יְכַתֵּב',de:'wird briefen'}],
    tip: "Erkenne Pi'el an der Verdopplung des mittleren Wurzelbuchstabens (Dagesh intensivum).",
    examples: ['דִּיבֵּר (sprechen)', 'לִימֵּד (lehren)', 'שִׁיחֵק (spielen)', 'פִּיתֵּחַ (entwickeln)'],
  },
  {
    id: 'pual', nameHe: 'פֻּעַל', nameDe: "Pu'al", color: '#ff5722',
    desc: "Das Passiv von Pi'el. Seltener in der Umgangssprache, häufiger in Schrift und Medien.",
    root: 'כ-ת-ב', rootMeaning: 'gebrieft werden',
    present: [{p:'הוא',m:'מְכֻתָּב',de:'wird gebrieft'}],
    past:    [{p:'הוא',v:'כֻּתַּב',de:'wurde gebrieft'}],
    future:  [{p:'הוא',v:'יְכֻתַּב',de:'wird gebrieft werden'}],
    tip: "Erkenne Pu'al am u-Vokal (Kubutz קֻ) unter dem ersten Buchstaben.",
    examples: ['דֻּבַּר (wurde gesprochen)', 'לֻמַּד (wurde gelehrt)'],
  },
  {
    id: 'hifil', nameHe: 'הִפְעִיל', nameDe: "Hif'il", color: '#ff9800',
    desc: 'Kausativ — "jemanden oder etwas dazu bringen, etwas zu tun".',
    root: 'כ-ת-ב', rootMeaning: 'diktieren (zum Schreiben bringen)',
    present: [{p:'הוא',m:'מַכְתִּיב',de:'diktiert'},{p:'היא',m:'מַכְתִּיבָה',de:'diktiert (f)'}],
    past:    [{p:'הוא',v:'הִכְתִּיב',de:'diktierte'}],
    future:  [{p:'הוא',v:'יַכְתִּיב',de:'wird diktieren'}],
    tip: "Erkenne Hif'il am הִ-Präfix in der Vergangenheit und מַ-Präfix in der Gegenwart.",
    examples: ['הִגִּיד (sagen/erzählen)', 'הֵבִין (verstehen)', 'הִשְׁמִיעַ (hören lassen)'],
  },
  {
    id: 'hufal', nameHe: 'הֻפְעַל', nameDe: "Huf'al", color: '#795548',
    desc: "Das Passiv von Hif'il. Sehr selten im gesprochenen Hebräisch.",
    root: 'כ-ת-ב', rootMeaning: 'diktiert werden',
    present: [{p:'הוא',m:'מֻכְתָּב',de:'wird diktiert'}],
    past:    [{p:'הוא',v:'הֻכְתַּב',de:'wurde diktiert'}],
    future:  [{p:'הוא',v:'יֻכְתַּב',de:'wird diktiert werden'}],
    tip: "Erkenne Huf'al am u-Vokal unter dem הֻ-Präfix.",
    examples: ['הֻכְרַז (wurde verkündet)', 'הֻשְׁמַע (wurde gehört)'],
  },
  {
    id: 'hitpael', nameHe: 'הִתְפַּעֵל', nameDe: "Hitpa'el", color: '#009688',
    desc: 'Reflexiv oder reziprok — "sich selbst" oder "gegenseitig" etwas tun.',
    root: 'כ-ת-ב', rootMeaning: 'korrespondieren (gegenseitig schreiben)',
    present: [{p:'הוא',m:'מִתְכַּתֵּב',de:'korrespondiert'},{p:'היא',m:'מִתְכַּתֶּבֶת',de:'korrespondiert (f)'}],
    past:    [{p:'הוא',v:'הִתְכַּתֵּב',de:'korrespondierte'}],
    future:  [{p:'הוא',v:'יִתְכַּתֵּב',de:'wird korrespondieren'}],
    tip: "Erkenne Hitpa'el am הִתְ-Präfix. Das ת kann sich an nachfolgende Zischlaute assimilieren.",
    examples: ['הִתְלַבֵּשׁ (sich anziehen)', 'הִתְרַחֵץ (sich waschen)', 'הִתְאַהֵב (sich verlieben)'],
  },
];

export async function binyanPage() {
  const cards = BINYANIM.map(b => `
    <div class="binyan-card">
      <div class="binyan-header" style="background:${b.color}">
        <div>
          <div class="binyan-name-he" lang="he">${b.nameHe}</div>
          <div class="binyan-name-de" style="font-weight:600">${b.nameDe}</div>
        </div>
        <div style="text-align:right;opacity:0.85;font-size:0.8rem">
          <div>${b.root}</div>
          <div>${b.rootMeaning}</div>
        </div>
      </div>
      <div class="binyan-body">
        <p style="font-size:0.9rem;color:var(--color-text-2);margin-bottom:0.75rem">${b.desc}</p>

        <table style="width:100%;border-collapse:collapse;font-size:0.85rem;margin-bottom:0.75rem">
          <thead><tr>
            <th style="text-align:left;padding:3px 6px;color:var(--color-text-3);font-weight:600;font-size:0.75rem;border-bottom:1px solid var(--color-border)">Pronomen</th>
            <th style="text-align:right;padding:3px 6px;color:var(--color-text-3);font-weight:600;font-size:0.75rem;border-bottom:1px solid var(--color-border)">Gegenwart</th>
            <th style="text-align:left;padding:3px 6px;color:var(--color-text-3);font-weight:600;font-size:0.75rem;border-bottom:1px solid var(--color-border)">Deutsch</th>
          </tr></thead>
          <tbody>
            ${b.present.map(r => `<tr>
              <td style="padding:3px 6px;color:var(--color-text-2)" lang="he">${r.p}</td>
              <td style="padding:3px 6px;font-family:var(--font-he);direction:rtl;text-align:right;color:${b.color};font-size:1rem" lang="he">${r.m}</td>
              <td style="padding:3px 6px;color:var(--color-text-2);font-size:0.82rem">${r.de}</td>
            </tr>`).join('')}
            ${b.past.slice(0,2).map(r => `<tr style="opacity:0.7">
              <td style="padding:3px 6px;color:var(--color-text-2)" lang="he">${r.p}</td>
              <td style="padding:3px 6px;font-family:var(--font-he);direction:rtl;text-align:right;font-size:1rem" lang="he">${r.v}</td>
              <td style="padding:3px 6px;color:var(--color-text-2);font-size:0.82rem">${r.de}</td>
            </tr>`).join('')}
          </tbody>
        </table>

        <div style="background:${b.color}12;border-left:3px solid ${b.color};padding:0.5rem 0.75rem;border-radius:0 6px 6px 0;font-size:0.82rem;margin-bottom:0.75rem">
          💡 ${b.tip}
        </div>

        <div style="font-size:0.8rem;color:var(--color-text-3)">
          Weitere Verben: ${b.examples.join(' · ')}
        </div>
      </div>
    </div>`).join('');

  const quizQs = [
    {q:'Welcher Binyan ist der kausative (jemanden etwas tun lassen)?',opts:[{t:"Hif'il",c:true},{t:"Pa'al",c:false},{t:"Nif'al",c:false},{t:"Pi'el",c:false}]},
    {q:'Was bedeutet Nif\'al?',opts:[{t:'Passiv/Reflexiv',c:true},{t:'Intensiv',c:false},{t:'Kausativ',c:false},{t:'Grundform',c:false}]},
    {q:'Welcher Binyan verwendet das הִתְ-Präfix?',opts:[{t:"Hitpa'el",c:true},{t:"Hif'il",c:false},{t:"Nif'al",c:false},{t:"Pa'al",c:false}]},
    {q:'דִּיבֵּר (sprechen) gehört zu welchem Binyan?',opts:[{t:"Pi'el",c:true},{t:"Pa'al",c:false},{t:"Hif'il",c:false},{t:"Nif'al",c:false}]},
    {q:'Wie viele Binyanim gibt es im Hebräischen?',opts:[{t:'7',c:true},{t:'5',c:false},{t:'3',c:false},{t:'12',c:false}]},
  ];

  return `
<div class="lesson-wrapper" data-page-title="Die 7 Binyanim">
  <div class="lesson-header">
    <div class="lesson-breadcrumb"><a href="#/dashboard">Übersicht</a> › B2 › Binyanim</div>
    <h1 class="lesson-title">Die 7 Binyanim <span lang="he" style="font-family:var(--font-he)">שִׁבְעָה בִּנְיָנִים</span></h1>
    <p class="lesson-subtitle">Das Herzstück der hebräischen Grammatik: 7 Verbalmuster erzeugen aus einer Drei-Buchstaben-Wurzel ein vollständiges Verbsystem.</p>
  </div>

  <div class="grammar-block" style="margin-bottom:1.5rem">
    <h3>Das Shoresh-System — revolutionär anders</h3>
    <p>Jedes hebräische Verb basiert auf einer 3-buchstabigen Wurzel (שֹׁרֶשׁ). Die Wurzel <strong>כ-ת-ב</strong> bedeutet "Schreiben". Je nach Binyan entstehen:</p>
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem">
      ${BINYANIM.map(b => `<span style="background:${b.color}20;color:${b.color};padding:3px 12px;border-radius:999px;font-size:0.82rem;font-weight:600">${b.nameDe}</span>`).join('')}
    </div>
  </div>

  <div class="binyan-grid">${cards}</div>

  <div class="exercise-shell" style="margin-top:2rem">
    <div class="exercise-header">
      <span class="exercise-type-label">Binyanim-Quiz</span>
      <span class="exercise-counter" id="bqCounter">1 / 5</span>
    </div>
    <div id="bqArea" style="padding:0.5rem 0"></div>
    <div class="progress-bar-wrap" style="margin-top:1.5rem">
      <div class="progress-bar" id="bqBar" style="width:0%"></div>
    </div>
  </div>
</div>

<script type="module">
setTimeout(async () => {
  const { playCorrect, playWrong } = await import('/js/audio.js');
  const { shuffle } = await import('/js/utils.js');
  const { saveModuleProgress } = await import('/js/progress.js');
  const qs = ${JSON.stringify(quizQs)};
  let idx = 0, score = 0;
  function render() {
    const area = document.getElementById('bqArea');
    if (idx >= qs.length) {
      const pct = Math.round(score/qs.length*100);
      area.innerHTML = '<div class="completion-screen"><div class="completion-trophy">'+(pct>=80?'🏆':'📚')+'</div>'
        +'<h3 class="completion-title">Quiz abgeschlossen!</h3>'
        +'<div class="completion-stats"><div class="completion-stat"><div class="completion-stat-num">'+score+'/'+qs.length+'</div><div class="completion-stat-label">Richtig</div></div></div>'
        +'<button id="saveBq" class="btn btn-primary" style="margin-top:1.5rem">+150 XP einlösen</button></div>';
      document.getElementById('saveBq')?.addEventListener('click', async () => {
        await saveModuleProgress('binyanim', { score: pct, xp: 150, completed: true });
        document.dispatchEvent(new CustomEvent('progress:updated'));
        document.getElementById('saveBq').textContent = '✓ Gespeichert! +150 XP';
        document.getElementById('saveBq').disabled = true;
      });
      return;
    }
    const q = qs[idx];
    const opts = shuffle(q.opts.map(o => o));
    document.getElementById('bqCounter').textContent = (idx+1)+' / '+qs.length;
    document.getElementById('bqBar').style.width = (idx/qs.length*100)+'%';
    area.innerHTML = '<div class="question-display" style="text-align:center;margin-bottom:1.5rem"><div class="question-prompt">'+q.q+'</div></div>'
      +'<div class="quiz-options" id="bqOpts" style="grid-template-columns:1fr 1fr">'
      +opts.map(o=>'<button class="quiz-option" data-correct="'+o.c+'">'+o.t+'</button>').join('')
      +'</div><div id="bqFb" style="margin-top:1rem"></div>';
    area.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const ok = btn.dataset.correct==='true';
        area.querySelectorAll('.quiz-option').forEach(b=>b.disabled=true);
        btn.classList.add(ok?'correct':'wrong');
        if(!ok) area.querySelectorAll('.quiz-option').forEach(b=>{if(b.dataset.correct==='true')b.classList.add('correct');});
        if(ok){playCorrect();score++;}else playWrong();
        idx++; setTimeout(render, 1400);
      });
    });
  }
  render();
}, 50);
</script>`;
}
