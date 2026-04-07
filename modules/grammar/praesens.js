export async function praesensPage() {
  return `
<div class="lesson-wrapper" data-page-title="Präsens Pa'al">

  <div class="lesson-header">
    <div class="lesson-title-area">
      <div>
        <div class="lesson-breadcrumb">
          <a href="#/dashboard">Übersicht</a> › <a href="#/stufe/a2">Stufe A2</a> › Präsens Pa'al
        </div>
        <h1 class="lesson-title">Präsens Pa'al — Die Gegenwart</h1>
        <p class="lesson-subtitle">Das Grundmuster der hebräischen Verben in der Gegenwartsform</p>
      </div>
    </div>
  </div>

  <!-- Erklärung -->
  <div class="grammar-block">
    <h3>Was ist Pa'al?</h3>
    <p>
      Pa'al (<span lang="he" style="font-family:var(--font-he);direction:rtl">פָּעַל</span>) ist das grundlegendste der sieben hebräischen Verbalmuster (Binyanim).
      Die meisten alltäglichen Verben gehören zu diesem Muster.
    </p>
    <p style="margin-top:0.75rem">
      Im Präsens werden hebräische Verben <strong>nicht nach Person</strong> konjugiert, sondern nur nach
      <strong>Genus</strong> (männlich/weiblich) und <strong>Numerus</strong> (Singular/Plural).
      Es gibt daher genau <strong>4 Formen</strong> für jedes Pa'al-Verb.
    </p>
  </div>

  <!-- Konjugationstabelle: הָלַךְ -->
  <div style="margin:var(--space-2xl) 0">
    <h2 class="section-title">
      Konjugation: <span lang="he" style="font-family:var(--font-he);direction:rtl">הָלַךְ</span> (gehen)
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
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אֲנִי</span> (m.)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הוֹלֵךְ</td>
          <td><em>holech</em></td>
          <td>ich gehe</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אֲנִי</span> (f.)</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הוֹלֶכֶת</td>
          <td><em>holechet</em></td>
          <td>ich gehe</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אַתָּה</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הוֹלֵךְ</td>
          <td><em>holech</em></td>
          <td>du gehst (m.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אַתְּ</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הוֹלֶכֶת</td>
          <td><em>holechet</em></td>
          <td>du gehst (f.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הוּא</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הוֹלֵךְ</td>
          <td><em>holech</em></td>
          <td>er geht</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הִיא</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הוֹלֶכֶת</td>
          <td><em>holechet</em></td>
          <td>sie geht</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">אֲנַחְנוּ</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הוֹלְכִים / הוֹלְכוֹת</td>
          <td><em>holchim / holchot</em></td>
          <td>wir gehen</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הֵם</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הוֹלְכִים</td>
          <td><em>holchim</em></td>
          <td>sie gehen (m.)</td>
        </tr>
        <tr>
          <td><span lang="he" style="font-family:var(--font-he);direction:rtl">הֵן</span></td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">הוֹלְכוֹת</td>
          <td><em>holchot</em></td>
          <td>sie gehen (f.)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Muster-Erklärung -->
  <div class="grammar-block">
    <h3>Die 4 Grundformen des Präsens</h3>
    <table class="grammar-table" style="margin-top:0.5rem">
      <thead>
        <tr>
          <th>Form</th>
          <th>Endung</th>
          <th>Verwendung</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Maskulin Singular</td>
          <td>—</td>
          <td>אני / אתה / הוא</td>
        </tr>
        <tr>
          <td>Feminin Singular</td>
          <td>ֶת-</td>
          <td>אני / את / היא</td>
        </tr>
        <tr>
          <td>Maskulin Plural</td>
          <td>ִים-</td>
          <td>אנחנו / אתם / הם</td>
        </tr>
        <tr>
          <td>Feminin Plural</td>
          <td>וֹת-</td>
          <td>אנחנו / אתן / הן</td>
        </tr>
      </tbody>
    </table>
    <p style="margin-top:0.75rem;font-size:0.9rem;color:var(--color-text-2)">
      <strong>Merkhilfe:</strong> Anders als im Deutschen unterscheidet das Hebräische im Präsens
      nicht zwischen ich/du/er — nur Genus und Numerus zählen.
    </p>
  </div>

  <!-- Weitere Beispielverben -->
  <div style="margin:var(--space-2xl) 0">
    <h2 class="section-title">5 wichtige Pa'al-Verben im Präsens</h2>
    <table class="grammar-table">
      <thead>
        <tr>
          <th>Wurzel</th>
          <th>Bedeutung</th>
          <th>m. Sg.</th>
          <th>f. Sg.</th>
          <th>m. Pl.</th>
          <th>f. Pl.</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">אָכַל</td>
          <td>essen</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">אוֹכֵל</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">אוֹכֶלֶת</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">אוֹכְלִים</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">אוֹכְלוֹת</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">שָׁתָה</td>
          <td>trinken</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">שׁוֹתֶה</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">שׁוֹתָה</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">שׁוֹתִים</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">שׁוֹתוֹת</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">כָּתַב</td>
          <td>schreiben</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">כּוֹתֵב</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">כּוֹתֶבֶת</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">כּוֹתְבִים</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">כּוֹתְבוֹת</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">קָרָא</td>
          <td>lesen</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">קוֹרֵא</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">קוֹרֵאת</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">קוֹרְאִים</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">קוֹרְאוֹת</td>
        </tr>
        <tr>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">יָשַׁב</td>
          <td>sitzen</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">יוֹשֵׁב</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">יוֹשֶׁבֶת</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">יוֹשְׁבִים</td>
          <td lang="he" style="font-family:var(--font-he);direction:rtl;text-align:right">יוֹשְׁבוֹת</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Quiz -->
  <div class="exercise-shell" id="praesens-quiz">
    <div class="exercise-header">
      <span class="exercise-type-label">Quiz</span>
      <span class="exercise-counter" id="praesens-counter">Frage 1 / 5</span>
    </div>

    <div class="question-display" id="praesens-question-display">
      <p class="question-prompt" id="praesens-q-text" style="font-size:1.15rem;font-weight:600;color:var(--color-text)"></p>
    </div>

    <div class="quiz-options" id="praesens-options"></div>

    <div id="praesens-feedback" style="display:none" class="feedback-bar">
      <span class="feedback-icon" id="praesens-fb-icon"></span>
      <div class="feedback-text">
        <strong id="praesens-fb-title"></strong>
        <span id="praesens-fb-detail"></span>
      </div>
    </div>

    <div id="praesens-next-wrap" style="display:none;margin-top:var(--space-xl);text-align:right">
      <button class="btn btn-primary" id="praesens-next-btn">Weiter →</button>
    </div>
  </div>

  <!-- Abschluss (versteckt bis Quiz fertig) -->
  <div id="praesens-completion" style="display:none" class="completion-screen">
    <div class="completion-trophy">🏆</div>
    <h2 class="completion-title">Lektion abgeschlossen!</h2>
    <p class="completion-subtitle">Du hast das Präsens Pa'al gemeistert.</p>
    <div class="completion-stats">
      <div class="completion-stat">
        <span class="completion-stat-num" id="praesens-score-display">0/5</span>
        <span class="completion-stat-label">Richtige Antworten</span>
      </div>
      <div class="completion-stat">
        <span class="completion-stat-num" style="color:var(--color-accent)">+80 XP</span>
        <span class="completion-stat-label">Verdient</span>
      </div>
    </div>
    <div class="completion-actions">
      <a href="#/dashboard" class="btn btn-outline">← Zur Übersicht</a>
      <a href="#/lektion/vergangenheit" class="btn btn-primary">Nächste Lektion →</a>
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
    { q: 'Wie heißt "ich esse" (m.) auf Hebräisch?', opts: ['אוֹכֵל', 'אוֹכֶלֶת', 'אוֹכְלִים', 'אָכַל'], correct: 0 },
    { q: 'Was bedeutet "הִיא שׁוֹתָה"?', opts: ['Sie trinkt', 'Er trinkt', 'Wir trinken', 'Sie aß'], correct: 0 },
    { q: 'Welche Form ist die feminine Singularform von כתב (schreiben)?', opts: ['כּוֹתֶבֶת', 'כּוֹתֵב', 'כּוֹתְבִים', 'כָּתַב'], correct: 0 },
    { q: "Wie viele Präsensformen hat ein hebräisches Pa'al-Verb?", opts: ['4', '6', '7', '3'], correct: 0 },
    { q: 'Was bedeutet "אֲנַחְנוּ יוֹשְׁבִים"?', opts: ['Wir sitzen', 'Wir stehen', 'Sie sitzen', 'Ihr sitzt'], correct: 0 },
  ];

  let current = 0;
  let correct = 0;
  let answered = false;

  const qText    = document.getElementById('praesens-q-text');
  const optWrap  = document.getElementById('praesens-options');
  const counter  = document.getElementById('praesens-counter');
  const feedback = document.getElementById('praesens-feedback');
  const fbIcon   = document.getElementById('praesens-fb-icon');
  const fbTitle  = document.getElementById('praesens-fb-title');
  const fbDetail = document.getElementById('praesens-fb-detail');
  const nextWrap = document.getElementById('praesens-next-wrap');
  const nextBtn  = document.getElementById('praesens-next-btn');
  const quiz     = document.getElementById('praesens-quiz');
  const completion = document.getElementById('praesens-completion');
  const scoreDisplay = document.getElementById('praesens-score-display');

  function renderQuestion() {
    answered = false;
    feedback.style.display = 'none';
    nextWrap.style.display = 'none';

    const q = questions[current];
    counter.textContent = 'Frage ' + (current + 1) + ' / ' + questions.length;
    qText.textContent = q.q;

    // Shuffle options with original index tracking
    const opts = q.opts.map((text, i) => ({ text, i }));
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }

    optWrap.innerHTML = '';
    opts.forEach(({ text, i }) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      // Detect Hebrew text (contains Hebrew Unicode range)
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

    // Mark all buttons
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
      // Show correct answer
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
      // Quiz complete
      quiz.style.display = 'none';
      completion.style.display = 'block';
      scoreDisplay.textContent = correct + '/' + questions.length;

      saveModuleProgress('praesens', {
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
