// Övningar: sortering, projekttriangeln, Scrumtavlan och sprintens ordning.

/* ---------- Sortering ---------- */

function createSortItem({ text, answer, explanation }, choices) {
  const item = create('div', 'sort-item');
  const row = create('div', 'row');
  row.style.marginBottom = 0;
  const feedback = create('span');
  feedback.setAttribute('aria-live', 'polite');

  choices.forEach((choice, index) => {
    const button = create('button', 'button-quiet', choice);
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => {
      pressOnly($$('button', row), button);
      feedback.textContent = '';
      if (index === answer) feedback.append(create('span', 'correct', 'Ja. '), explanation);
      else feedback.append(create('span', 'wrong', 'Tänk en gång till. '));
    };
    row.append(button);
  });

  row.append(feedback);
  item.append(create('p', '', text), row);
  return item;
}

$$('[data-sort]').forEach((box) => {
  const { choices, items } = SORTING_EXERCISES[box.dataset.sort];
  items.forEach((item) => box.append(createSortItem(item, choices)));
});

/* ---------- Projekttriangeln ---------- */

// Gör det valda hörnet i triangeln större och rosa.
function highlightCorner(selected) {
  $$('[data-corner]').forEach((corner) => {
    const isSelected = Number(corner.dataset.corner) === selected;
    corner.setAttribute('r', isSelected ? 17 : 12);
    corner.setAttribute('fill', isSelected ? '#e0326e' : 'currentColor');
  });
}

TRIANGLE_CHANGES.forEach((change, index) => {
  const button = create('button', 'button-quiet', change.button);
  button.setAttribute('aria-pressed', 'false');
  button.onclick = () => {
    pressOnly($$('#triangle-buttons button'), button);
    $('#triangle-effect').textContent = change.effect;
    highlightCorner(index);
  };
  $('#triangle-buttons').append(button);
});
$('#triangle-buttons button').click();

/* ---------- Scrumtavlan 3-5-3-5-3 ---------- */

function createScrumNote({ name, description }, { title, color }) {
  const note = create('button', '', name);
  note.dataset.name = name;
  note.style.setProperty('--note-color', `var(--${color})`);
  note.setAttribute('aria-pressed', 'false');
  note.onclick = () => {
    pressOnly($$('#scrum-map-notes button'), note);
    note.textContent = name;
    note.removeAttribute('aria-label');
    $('#scrum-map-details').replaceChildren(
      create('h2', '', name),
      create('p', 'hint', title),
      create('p', '', description),
    );
  };
  return note;
}

SCRUM_MAP.forEach((group) => {
  const row = create('div', 'scrum-map-row');
  const notes = create('div');
  notes.append(...group.notes.map((note) => createScrumNote(note, group)));
  row.append(create('h3', '', group.title), notes);
  $('#scrum-map-notes').append(row);
});
$('#scrum-map-notes button').click();

// Förhör mig: döljer eller visar orden på alla lappar.
$('#scrum-map-hide').onclick = () => {
  const button = $('#scrum-map-hide');
  const hide = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', hide);

  $$('#scrum-map-notes button').forEach((note) => {
    note.textContent = hide ? '?' : note.dataset.name;
    note.setAttribute('aria-pressed', 'false');
    if (hide) note.setAttribute('aria-label', 'Dold lapp, klicka för att visa');
    else note.removeAttribute('aria-label');
  });

  const heading = hide ? 'Vad står på lapparna?' : 'Klicka på en lapp';
  const text = hide
    ? 'Säg svaret högt och klicka sedan på lappen för att se om du hade rätt.'
    : 'Då visas förklaringen här.';
  $('#scrum-map-details').replaceChildren(create('h2', '', heading), create('p', '', text));
};

/* ---------- Lägg sprinten i rätt ordning ---------- */

function startEventOrder() {
  const box = $('#event-order');
  const feedback = $('#event-order-feedback');
  let placed = 0;

  box.textContent = '';
  feedback.textContent = 'Klicka på mötena i den ordning de sker.';

  shuffle(SPRINT_EVENTS).forEach((meeting) => {
    const button = create('button', 'button-quiet', meeting);
    button.onclick = () => {
      if (meeting !== SPRINT_EVENTS[placed]) {
        feedback.textContent = `Inte riktigt. Vilket möte kommer på plats ${placed + 1}?`;
        return;
      }
      placed++;
      button.textContent = `${placed}. ${meeting}`;
      button.disabled = true;
      button.setAttribute('aria-pressed', 'true');
      feedback.textContent =
        placed < SPRINT_EVENTS.length
          ? 'Rätt. Vad kommer sedan?'
          : 'Klart! Alla fyra mötena ryms inuti det femte begreppet: Sprint.';
    };
    box.append(button);
  });

  const restart = create('button', '', 'Börja om');
  restart.onclick = startEventOrder;
  box.append(restart);
}
startEventOrder();
