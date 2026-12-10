// Uppslag: jämförelsetabellen, betygskriterierna och ordlistan.

/* ---------- Jämförelsetabellen ---------- */

COMPARISON.rows.forEach((cells) => {
  const row = create('tr');
  cells.forEach((text, column) => {
    const cell = create('td', '', text);
    if (column === 0) cell.style.fontWeight = 700;
    cell.dataset.l = COMPARISON.headings[column]; // Rubriken visas framför cellen i mobilen.
    row.append(cell);
  });
  $('#comparison-rows').append(row);
});

/* ---------- Betygskriterier ---------- */

$$('[data-chk]').forEach((box) => {
  const grade = box.dataset.chk;
  CHECKLISTS[grade].forEach((criterion, index) => {
    const key = grade + index;
    const checkbox = create('input');
    checkbox.type = 'checkbox';
    checkbox.id = `c-${key}`;
    rememberCheckbox(checkbox, key);

    const label = create('label');
    label.append(checkbox, create('span', '', criterion));
    box.append(label);
  });
});

/* ---------- Ordlista ---------- */

function showGlossary() {
  const search = $('#glossary-search').value.trim().toLowerCase();
  const matches = GLOSSARY.filter(({ term, meaning }) => `${term} ${meaning}`.toLowerCase().includes(search));

  const entries = matches.map(({ term, meaning }) => {
    const entry = create('div');
    entry.append(create('dt', '', term), create('dd', '', meaning));
    return entry;
  });
  if (!entries.length) entries.push(create('div', '', 'Inget begrepp matchar sökningen.'));

  $('#glossary').replaceChildren(...entries);
}

$('#glossary-search').oninput = showGlossary;
showGlossary();
