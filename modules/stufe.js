const STUFEN = {
  a1: {
    title: 'Stufe A1 — Das Aleph-Bet',
    description: 'Absolute Anfänger starten hier. Du lernst das hebräische Alphabet, das Vokalsystem und erste grundlegende Wörter.',
    color: '#4caf50',
    lektionen: [
      { title: 'Das Aleph-Bet', route: '#/lektion/alphabet', desc: '22+5 Buchstaben' },
      { title: 'Nikud — Vokalzeichen', route: '#/lektion/nikud', desc: '10 Vokalzeichen' },
      { title: 'Zahlen 1–10', route: '#/lektion/zahlen-1-10', desc: 'Eins bis Zehn' },
      { title: 'Begrüßungen', route: '#/lektion/begruessung', desc: 'Shalom und mehr' },
    ]
  },
  a2: {
    title: 'Stufe A2 — Grundwortschatz',
    description: 'Du kennst das Alphabet und lernst jetzt 500 häufige Wörter, die Gegenwartsform der Verben und einfache Sätze.',
    color: '#2196f3',
    lektionen: [
      { title: 'Vokabeln A2', route: '#/lektion/vokabeln-a2', desc: '300 Grundwörter' },
      { title: 'Präsens Pa\'al', route: '#/lektion/praesens', desc: 'Verben Gegenwart' },
    ]
  },
  b1: {
    title: 'Stufe B1 — Grundgrammatik',
    description: 'Alle Zeitformen, Pronomen, Fragen und eine Einführung in die Verbalmuster (Binyanim).',
    color: '#ff9800',
    lektionen: [
      { title: 'Vergangenheit Pa\'al', route: '#/lektion/vergangenheit', desc: 'Vergangene Aktionen' },
      { title: 'Zukunft', route: '#/lektion/zukunft', desc: 'Zukünftige Aktionen' },
    ]
  },
  b2: {
    title: 'Stufe B2 — Fortgeschrittene Grammatik',
    description: 'Alle 7 Verbalmuster, Konstruktstatus (Smichut), Partizipien und das Lesen kurzer Texte.',
    color: '#9c27b0',
    lektionen: [
      { title: 'Die 7 Binyanim', route: '#/lektion/binyanim', desc: 'Alle Verbalmuster' },
    ]
  },
  c1: {
    title: 'Stufe C1/C2 — Fortgeschritten',
    description: 'Idiome, Slang, authentische Medientexte und die Unterschiede zwischen Biblischem und Modernem Hebräisch.',
    color: '#f44336',
    lektionen: [
      { title: 'Zeitungslektüre', route: '#/lektion/lektuere', desc: 'Echte Texte' },
    ]
  }
};

export async function stufePage(level) {
  const stufe = STUFEN[level] || STUFEN.a1;
  const cards = stufe.lektionen.map(l => `
    <a href="${l.route}" class="lesson-card">
      <div class="lesson-num" style="background:${stufe.color}20;color:${stufe.color}">→</div>
      <div class="lesson-info">
        <div class="lesson-title">${l.title}</div>
        <div class="lesson-desc">${l.desc}</div>
      </div>
      <span class="lesson-arrow">›</span>
    </a>`).join('');

  return `
<div class="lesson-wrapper" data-page-title="${stufe.title}">
  <div class="lesson-header">
    <div class="lesson-title-area">
      <div>
        <h1 class="lesson-title" style="color:${stufe.color}">${stufe.title}</h1>
        <p class="lesson-subtitle">${stufe.description}</p>
      </div>
    </div>
  </div>
  <div class="lesson-list">${cards}</div>
  <div style="margin-top:2rem">
    <a href="#/dashboard" class="btn btn-outline">← Zur Übersicht</a>
  </div>
</div>`;
}
