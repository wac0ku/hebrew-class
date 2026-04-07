export async function zukunftPage() {
  return `
<div class="lesson-wrapper" data-page-title="Zukunft Pa'al">

  <div class="lesson-header">
    <div class="lesson-title-area">
      <div>
        <div class="lesson-breadcrumb">
          <a href="#/dashboard">Übersicht</a> › <a href="#/stufe/b1">Stufe B1</a> › Zukunft Pa'al
        </div>
        <h1 class="lesson-title">Zukunft Pa'al — Die Zukunft</h1>
        <p class="lesson-subtitle">Zukünftige Handlungen ausdrücken — das Zukünftige (<span lang="he" style="font-family:var(--font-he);direction:rtl">עָתִיד</span>) im Pa'al-Muster</p>
      </div>
    </div>
  </div>

  <!-- Erklärung -->
  <div class="grammar-block">
    <h3>Wie funktioniert die Zukunft im Hebräischen?</h3>
    <p>
      Die hebräische Zukunft wird durch <strong>Präfixe</strong> (Vorsilben) gebildet, die vor die Verbwurzel gesetzt werden.
      Zusätzlich können noch Suffixe (Endungen) hinzukommen.
    </p>
    <p style="margin-top:0.75rem">
      Die vier Präfixe lauten:
    </p>
    <table class="grammar-table" style="margin-top:0.5rem">
      <thead>
        <tr>
          <th>Präfix</th>
          <th>Verwendet für</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right;font-size:1.3rem">א-</td>
          <td>1. Person Singular (ich)</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right;font-size:1.3rem">ת-</td>
          <td>2. Person (du, ihr) und 3. Person f. Sg. (sie)</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right;font-size:1.3rem">י-</td>
          <td>3. Person m. Sg. (er) und 3. Person m. Pl. (sie, m.)</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right;font-size:1.3rem">נ-</td>
          <td>1. Person Plural (wir)</td>
        </tr>
      </tbody>
    </table>
    <p style="margin-top:0.75rem;font-size:0.9rem;color:var(--color-text-2)">
      <strong>Merkhilfe:</strong> Die Präfixe können mit dem Akronym
      <strong lang="he" style="font-family:var(--font-he);direction:rtl">אִיתַן</strong> (<em>itan</em> = stark) gemerkt werden:
      <strong>א</strong>, <strong>י</strong>, <strong>ת</strong>, <strong>נ</strong>.
    </p>
  </div>

  <!-- Konjugationstabelle: הָלַךְ -->
  <div style="margin:var(--space-2xl) 0">
    <h2 class="section-title">
      Konjugation: <span lang="he" style="font-family:var(--font-he);direction:rtl">הָלַךְ</span> (gehen, Zukunft)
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
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">אֵלֵךְ</td>
          <td><em>elech</em></td>
          <td>ich werde gehen</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אַתָּה</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תֵּלֵךְ</td>
          <td><em>telech</em></td>
          <td>du wirst gehen (m.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אַתְּ</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תֵּלְכִי</td>
          <td><em>telchi</em></td>
          <td>du wirst gehen (f.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הוּא</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">יֵלֵךְ</td>
          <td><em>yelech</em></td>
          <td>er wird gehen</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הִיא</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תֵּלֵךְ</td>
          <td><em>telech</em></td>
          <td>sie wird gehen</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אֲנַחְנוּ</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">נֵלֵךְ</td>
          <td><em>nelech</em></td>
          <td>wir werden gehen</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אַתֶּם / אַתֶּן</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תֵּלְכוּ</td>
          <td><em>telchu</em></td>
          <td>ihr werdet gehen</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הֵם</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">יֵלְכוּ</td>
          <td><em>yelchu</em></td>
          <td>sie werden gehen (m.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הֵן</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תֵּלַכְנָה</td>
          <td><em>telachna</em></td>
          <td>sie werden gehen (f.)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Muster-Block -->
  <div class="grammar-block">
    <h3>Das Präfix-Suffix-Muster der Zukunft</h3>
    <p>
      Die Zukunft entsteht aus: <strong>Präfix + (veränderte) Wurzel + (optionales Suffix)</strong>
    </p>
    <p style="margin-top:0.5rem">
      Besonderheiten bei <span lang="he" style="font-family:var(--font-he);direction:rtl">הָלַךְ</span>:
      Da הָלַךְ unregelmäßig ist, verschmelzen Präfix und Wurzelanfang zu einem neuen Vokal.
      Bei regulären Verben (z.B. כתב → יִכְתֹּב) bleibt die Struktur sichtbarer.
    </p>
    <table class="grammar-table" style="margin-top:0.75rem">
      <thead>
        <tr>
          <th>Beispiel</th>
          <th>Präfix</th>
          <th>Form</th>
          <th>Bedeutung</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">כתב (schreiben)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">י-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">יִכְתֹּב</td>
          <td>er wird schreiben</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">אכל (essen)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">נ-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">נֹאכַל</td>
          <td>wir werden essen</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">שתה (trinken)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">א-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">אֶשְׁתֶּה</td>
          <td>ich werde trinken</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">קרא (lesen)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">ת-</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">תִּקְרָא</td>
          <td>du wirst lesen / sie wird lesen</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Quiz -->
  <div class="exercise-shell" id="zukunft-quiz">
    <div class="exercise-header">
      <span class="exercise-type-label">Quiz</span>
      <span class="exercise-counter" id="zukunft-counter">Frage 1 / 5</span>
    </div>

    <div class="question-display">
      <p class="question-prompt" id="zukunft-q-text" style="font-size:1.15rem;font-weight:600;color:var(--color-text)"></p>
    </div>

    <div class="quiz-options" id="zukunft-options"></div>

    <div id="zukunft-feedback" style="display:none" class="feedback-bar">
      <span class="feedback-icon" id="zukunft-fb-icon"></span>
      <div class="feedback-text">
        <strong id="zukunft-fb-title"></strong>
        <span id="zukunft-fb-detail"></span>
      </div>
    </div>

    <div id="zukunft-next-wrap" style="display:none;margin-top:var(--space-xl);text-align:right">
      <button class="btn btn-primary" id="zukunft-next-btn">Weiter →</button>
    </div>
  </div>

  <!-- Abschluss -->
  <div id="zukunft-completion" style="display:none" class="completion-screen">
    <div class="completion-trophy">🏆</div>
    <h2 class="completion-title">Lektion abgeschlossen!</h2>
    <p class="completion-subtitle">Du hast die Zukunft Pa'al gemeistert.</p>
    <div class="completion-stats">
      <div class="completion-stat">
        <span class="completion-stat-num" id="zukunft-score-display">0/5</span>
        <span class="completion-stat-label">Richtige Antworten</span>
      </div>
      <div class="completion-stat">
        <span class="completion-stat-num" style="color:var(--color-accent)">+80 XP</span>
        <span class="completion-stat-label">Verdient</span>
      </div>
    </div>
    <div class="completion-actions">
      <a href="#/dashboard" class="btn btn-outline">← Zur Übersicht</a>
      <a href="#/lektion/binyanim" class="btn btn-primary">Nächste Lektion →</a>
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
    { q: 'Welches Präfix steht für "ich" in der Zukunft?', opts: ['א-', 'י-', 'ת-', 'נ-'], correct: 0 },
    { q: 'Was bedeutet "הוּא יֵלֵךְ"?', opts: ['Er wird gehen', 'Er ging', 'Er geht', 'Wir werden gehen'], correct: 0 },
    { q: 'Wie lautet "wir werden gehen"?', opts: ['נֵלֵךְ', 'אֵלֵךְ', 'יֵלְכוּ', 'תֵּלֵךְ'], correct: 0 },
    { q: 'Welches Präfix verwenden "er" (הוא) und "sie (Pl.)" (הם) gemeinsam?', opts: ['י-', 'ת-', 'נ-', 'א-'], correct: 0 },
    { q: 'Was bedeutet "תֵּלְכִי" (mit dem Suffix -י)?', opts: ['Du wirst gehen (f.)', 'Sie wird gehen', 'Ihr werdet gehen', 'Du gingst (f.)'], correct: 0 },
  ];

  let current = 0;
  let correct = 0;
  let answered = false;

  const qText    = document.getElementById('zukunft-q-text');
  const optWrap  = document.getElementById('zukunft-options');
  const counter  = document.getElementById('zukunft-counter');
  const feedback = document.getElementById('zukunft-feedback');
  const fbIcon   = document.getElementById('zukunft-fb-icon');
  const fbTitle  = document.getElementById('zukunft-fb-title');
  const fbDetail = document.getElementById('zukunft-fb-detail');
  const nextWrap = document.getElementById('zukunft-next-wrap');
  const nextBtn  = document.getElementById('zukunft-next-btn');
  const quiz     = document.getElementById('zukunft-quiz');
  const completion = document.getElementById('zukunft-completion');
  const scoreDisplay = document.getElementById('zukunft-score-display');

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

      saveModuleProgress('zukunft', {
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
