/**
 * Letter Tracing Engine — SVG guide + Canvas drawing
 */

export function initTracing(container, letterData, onComplete) {
  const letter = letterData?.letter || 'א';
  const name   = letterData?.name   || 'Aleph';

  container.innerHTML = `
    <div style="text-align:center;margin-bottom:0.75rem">
      <p style="font-size:0.9rem;color:var(--color-text-2)">Zeichne <strong>${name}</strong> nach</p>
    </div>
    <div style="position:relative;width:200px;height:200px;margin:0 auto;border:2px dashed var(--color-border);border-radius:16px;overflow:hidden;touch-action:none">
      <svg width="200" height="200" style="position:absolute;inset:0;pointer-events:none">
        <text x="50%" y="68%" dominant-baseline="middle" text-anchor="middle"
          font-family="Noto Sans Hebrew, Frank Ruhl Libre, serif"
          font-size="130" fill="var(--color-primary)" opacity="0.10"
          direction="rtl">${letter}</text>
      </svg>
      <canvas id="tracingCanvas" width="200" height="200"
        style="position:absolute;inset:0;width:100%;height:100%"></canvas>
    </div>
    <div style="display:flex;gap:0.5rem;margin-top:1rem;justify-content:center;flex-wrap:wrap">
      <button class="btn btn-outline btn-sm" id="tracingClear">🗑 Löschen</button>
      <button class="btn btn-ghost btn-sm" id="tracingGuide">👁 Zeig mir</button>
      <button class="btn btn-primary btn-sm" id="tracingNext">Weiter →</button>
    </div>
    <p style="text-align:center;font-size:0.75rem;color:var(--color-text-3);margin-top:0.5rem">
      Klicke/Tippe im Rahmen und zeichne den Buchstaben nach
    </p>`;

  const canvas = container.querySelector('#tracingCanvas');
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = '#1a56c4';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let drawing = false, hasDrawn = false;

  function getXY(e) {
    const rect = canvas.getBoundingClientRect();
    const sx = canvas.width / rect.width;
    const sy = canvas.height / rect.height;
    const src = e.touches ? e.touches[0] : e;
    return [(src.clientX - rect.left) * sx, (src.clientY - rect.top) * sy];
  }

  canvas.addEventListener('mousedown', e => {
    drawing = true; hasDrawn = true;
    const [x, y] = getXY(e);
    ctx.beginPath(); ctx.moveTo(x, y);
  });
  canvas.addEventListener('mousemove', e => {
    if (!drawing) return;
    const [x, y] = getXY(e);
    ctx.lineTo(x, y); ctx.stroke();
  });
  canvas.addEventListener('mouseup', () => { drawing = false; });
  canvas.addEventListener('mouseleave', () => { drawing = false; });

  canvas.addEventListener('touchstart', e => {
    e.preventDefault(); drawing = true; hasDrawn = true;
    const [x, y] = getXY(e);
    ctx.beginPath(); ctx.moveTo(x, y);
  }, { passive: false });
  canvas.addEventListener('touchmove', e => {
    e.preventDefault();
    if (!drawing) return;
    const [x, y] = getXY(e);
    ctx.lineTo(x, y); ctx.stroke();
  }, { passive: false });
  canvas.addEventListener('touchend', () => { drawing = false; });

  container.querySelector('#tracingClear').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasDrawn = false;
  });

  container.querySelector('#tracingGuide').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.font = '130px "Noto Sans Hebrew", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1a56c4';
    ctx.fillText(letter, 100, 110);
    ctx.restore();
    hasDrawn = true;
  });

  container.querySelector('#tracingNext').addEventListener('click', () => {
    onComplete?.({ letter, name, drawn: hasDrawn });
  });
}

/**
 * Tracing lesson — cycle through multiple letters
 * @param {HTMLElement} container
 * @param {Array} letterList - array of {letter, name, ...}
 * @param {Function} onAllDone
 */
export function createTracingLesson(container, letterList, onAllDone) {
  let idx = 0;

  function next(result) {
    idx++;
    if (idx >= letterList.length) {
      container.innerHTML = `
        <div class="completion-screen">
          <div class="completion-trophy">✍️</div>
          <h2 class="completion-title">Buchstaben gezeichnet!</h2>
          <p style="color:var(--color-text-2)">Du hast alle ${letterList.length} Buchstaben nachgezeichnet.</p>
          <button class="btn btn-primary" id="tracingDone" style="margin-top:1rem">Fertig</button>
        </div>`;
      container.querySelector('#tracingDone').addEventListener('click', () => onAllDone?.());
      return;
    }
    showLetter();
  }

  function showLetter() {
    container.innerHTML = `
      <div class="exercise-header">
        <span class="exercise-type-label">Buchstaben schreiben</span>
        <span class="exercise-counter">${idx + 1} / ${letterList.length}</span>
      </div>
      <div class="progress-bar-wrap" style="margin-bottom:1.5rem">
        <div class="progress-bar" style="width:${idx / letterList.length * 100}%"></div>
      </div>
      <div id="tracingMount"></div>`;
    initTracing(container.querySelector('#tracingMount'), letterList[idx], next);
  }

  showLetter();
}
