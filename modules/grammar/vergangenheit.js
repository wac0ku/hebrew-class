export async function vergPage() {
  return `
<div class="lesson-wrapper" data-page-title="Vergangenheit Pa'al">

  <div class="lesson-header">
    <div class="lesson-title-area">
      <div>
        <div class="lesson-breadcrumb">
          <a href="#/dashboard">Übersicht</a> › <a href="#/stufe/b1">Stufe B1</a> › Vergangenheit Pa'al
        </div>
        <h1 class="lesson-title">Vergangenheit Pa'al — Die Vergangenheit</h1>
        <p class="lesson-subtitle">Vergangene Handlungen ausdrücken — das Vergangene (<span lang="he" style="font-family:var(--font-he);direction:rtl">עָבַר</span>) im Pa'al-Muster</p>
      </div>
    </div>
  </div>

  <!-- Erklärung -->
  <div class="grammar-block">
    <h3>Wie funktioniert die Vergangenheit im Hebräischen?</h3>
    <p>
      Im Gegensatz zum Präsens unterscheidet die hebräische Vergangenheit <strong>Person, Genus und Numerus</strong>.
      An die Verbwurzel werden Suffixe (Endungen) angehängt, die zeigen, wer die Handlung ausgeführt hat.
    </p>
    <p style="margin-top:0.75rem">
      Die Suffixe lauten: <strong>תִּי, תָּ, תְּ, -, ָה, נוּ, תֶּם, תֶּן, וּ</strong>
    </p>
  </div>

  <!-- Konjugationstabelle: הָלַךְ -->
  <div style="margin:var(--space-2xl) 0">
    <h2 class="section-title">
      Konjugation: <span lang="he" style="font-family:var(--font-he);direction:rtl">הָלַךְ</span> (gehen, Vergangenheit)
    </h2>
    <table class="grammar-table">
      <thead>
        <tr>
          <th>Pronomen</th>
          <th>Hebräisch</th>
          <th>Transliteration</th>
          <th>Deutsch</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אֲנִי</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתִּי</td>
          <td><em>halachti</em></td>
          <td>ich ging</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אַתָּה</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתָּ</td>
          <td><em>halachta</em></td>
          <td>du gingst (m.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אַתְּ</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתְּ</td>
          <td><em>halachte</em></td>
          <td>du gingst (f.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הוּא</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַךְ</td>
          <td><em>halach</em></td>
          <td>er ging</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הִיא</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלְכָה</td>
          <td><em>halcha</em></td>
          <td>sie ging</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אֲנַחְנוּ</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְנוּ</td>
          <td><em>halachnu</em></td>
          <td>wir gingen</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אַתֶּם</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתֶּם</td>
          <td><em>halachtem</em></td>
          <td>ihr gingt (m.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אַתֶּן</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתֶּן</td>
          <td><em>halachten</em></td>
          <td>ihr gingt (f.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הֵם / הֵן</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלְכוּ</td>
          <td><em>halchu</em></td>
          <td>sie gingen</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Suffix-Tabelle -->
  <div class="grammar-block">
    <h3>Die Vergangenheitssuffixe im Überblick</h3>
    <table class="grammar-table" style="margin-top:0.5rem">
      <thead>
        <tr>
          <th>Person</th>
          <th>Suffix</th>
          <th>Beispiel</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1. Sg. (ich)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תִּי-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתִּי</td>
        </tr>
        <tr>
          <td>2. Sg. m. (du, m.)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תָּ-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתָּ</td>
        </tr>
        <tr>
          <td>2. Sg. f. (du, f.)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תְּ-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתְּ</td>
        </tr>
        <tr>
          <td>3. Sg. m. (er)</td>
          <td style="color:var(--color-text-3)">—</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַךְ</td>
        </tr>
        <tr>
          <td>3. Sg. f. (sie)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">ָה-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלְכָה</td>
        </tr>
        <tr>
          <td>1. Pl. (wir)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">נוּ-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְנוּ</td>
        </tr>
        <tr>
          <td>2. Pl. m. (ihr, m.)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תֶּם-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתֶּם</td>
        </tr>
        <tr>
          <td>2. Pl. f. (ihr, f.)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תֶּן-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלַכְתֶּן</td>
        </tr>
        <tr>
          <td>3. Pl. (sie)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">וּ-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הָלְכוּ</td>
        </tr>
      </tbody>
    </table>
    <p style="margin-top:0.75rem;font-size:0.9rem;color:var(--color-text-2)">
      <strong>Tipp:</strong> Die Endungen der 1. und 2. Person klingen oft wie deutsche Pronomen —
      <em>ti</em> (ich), <em>ta/te</em> (du), <em>nu</em> (wir), <em>tem/ten</em> (ihr).
    </p>
  </div>

  <!-- Quiz -->
  <div class="exercise-shell" id="verg-quiz">
    <div class="exercise-header">
      <span class="exercise-type-label">Quiz</span>
      <span class="exercise-counter" id="verg-counter">Frage 1 / 5</span>
    </div>

    <div class="question-display">
      <p class="question-prompt" id="verg-q-text" style="font-size:1.15rem;font-weight:600;color:var(--color-text)"></p>
    </div>

    <div class="quiz-options" id="verg-options"></div>

    <div id="verg-feedback" style="display:none" class="feedback-bar">
      <span class="feedback-icon" id="verg-fb-icon"></span>
      <div class="feedback-text">
        <strong id="verg-fb-title"></strong>
        <span id="verg-fb-detail"></span>
      </div>
    </div>

    <div id="verg-next-wrap" style="display:none;margin-top:var(--space-xl);text-align:right">
      <button class="btn btn-primary" id="verg-next-btn">Weiter →</button>
    </div>
  </div>

  <!-- Abschluss -->
  <div id="verg-completion" style="display:none" class="completion-screen">
    <div class="completion-trophy">🏆</div>
    <h2 class="completion-title">Lektion abgeschlossen!</h2>
    <p class="completion-subtitle">Du hast die Vergangenheit Pa'al gemeistert.</p>
    <div class="completion-stats">
      <div class="completion-stat">
        <span class="completion-stat-num" id="verg-score-display">0/5</span>
        <span class="completion-stat-label">Richtige Antworten</span>
      </div>
      <div class="completion-stat">
        <span class="completion-stat-num" style="color:var(--color-accent)">+80 XP</span>
        <span class="completion-stat-label">Verdient</span>
      </div>
    </div>
    <div class="completion-actions">
      <a href="#/dashboard" class="btn btn-outline">← Zur Übersicht</a>
      <a href="#/lektion/zukunft" class="btn btn-primary">Nächste Lektion →</a>
    </div>
  </div>

  <div style="margin-top:var(--space-xl)">
    <a href="#/dashboard" class="btn btn-outline">← Zur Übersicht</a>
  </div>

</div>

<script type="module">
setTimeout(async () => {
  const { saveModuleProgress } = await import('/js/progress.js');
  const { playCorrect, playWrong } = await import('/js/audio.js');

  const questions = [
    { q: 'Wie lautet "ich ging" auf Hebräisch?', opts: ['הָלַכְתִּי', 'הָלַכְנוּ', 'הָלַכְתָּ', 'הָלַךְ'], correct: 0 },
    { q: 'Was bedeutet "הִיא הָלְכָה"?', opts: ['Sie ging', 'Er ging', 'Wir gingen', 'Sie gehen'], correct: 0 },
    { q: 'Welches Suffix steht für "wir" in der Vergangenheit?', opts: ['נוּ-', 'תִּי-', 'וּ-', 'תָּ-'], correct: 0 },
    { q: 'Wie heißt "sie gingen" (3. Person Plural)?', opts: ['הָלְכוּ', 'הָלַכְנוּ', 'הָלַכְתֶּם', 'הָלְכָה'], correct: 0 },
    { q: 'Welche Form wird für "er" (3. Sg. m.) in der Vergangenheit verwendet?', opts: ['Kein Suffix — Grundform', 'תִּי-', 'ָה-', 'נוּ-'], correct: 0 },
  ];

  let current = 0;
  let correct = 0;
  let answered = false;

  const qText    = document.getElementById('verg-q-text');
  const optWrap  = document.getElementById('verg-options');
  const counter  = document.getElementById('verg-counter');
  const feedback = document.getElementById('verg-feedback');
  const fbIcon   = document.getElementById('verg-fb-icon');
  const fbTitle  = document.getElementById('verg-fb-title');
  const fbDetail = document.getElementById('verg-fb-detail');
  const nextWrap = document.getElementById('verg-next-wrap');
  const nextBtn  = document.getElementById('verg-next-btn');
  const quiz     = document.getElementById('verg-quiz');
  const completion = document.getElementById('verg-completion');
  const scoreDisplay = document.getElementById('verg-score-display');

  function renderQuestion() {
    answered = false;
    feedback.style.display = 'none';
    nextWrap.style.display = 'none';

    const q = questions[current];
    counter.textContent = 'Frage ' + (current + 1) + ' / ' + questions.length;
    qText.textContent = q.q;

    const opts = q.opts.map((text, i) => ({ text, i }));
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }

    optWrap.innerHTML = '';
    opts.forEach(({ text, i }) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      if (/[\u0590-\u05FF]/.test(text)) {
        btn.lang = 'he';
        btn.style.fontFamily = 'var(--font-he)';
        btn.style.direction = 'rtl';
      }
      btn.textContent = text;
      btn.addEventListener('click', () => selectAnswer(btn, i === q.correct));
      optWrap.appendChild(btn);
    });
  }

  function selectAnswer(btn, isCorrect) {
    if (answered) return;
    answered = true;

    optWrap.querySelectorAll('.quiz-option').forEach(b => {
      b.style.pointerEvents = 'none';
    });

    if (isCorrect) {
      correct++;
      btn.classList.add('correct');
      playCorrect();
      fbIcon.textContent = '✅';
      fbTitle.textContent = 'Richtig!';
      fbDetail.textContent = 'Sehr gut gemacht.';
      feedback.className = 'feedback-bar correct';
    } else {
      btn.classList.add('wrong');
      playWrong();
      const correctText = questions[current].opts[questions[current].correct];
      optWrap.querySelectorAll('.quiz-option').forEach(b => {
        if (b.textContent === correctText) b.classList.add('correct');
      });
      fbIcon.textContent = '❌';
      fbTitle.textContent = 'Leider falsch.';
      fbDetail.textContent = 'Richtige Antwort: ' + correctText;
      feedback.className = 'feedback-bar wrong';
    }

    feedback.style.display = 'flex';
    nextWrap.style.display = 'block';
  }

  nextBtn.addEventListener('click', () => {
    current++;
    if (current < questions.length) {
      renderQuestion();
    } else {
      quiz.style.display = 'none';
      completion.style.display = 'block';
      scoreDisplay.textContent = correct + '/' + questions.length;

      saveModuleProgress('vergangenheit', {
        score: Math.round((correct / questions.length) * 100),
        xp: 80,
        completed: true,
      });
      document.dispatchEvent(new CustomEvent('progress:updated'));
    }
  });

  renderQuestion();
}, 50);
</script>`;
}
