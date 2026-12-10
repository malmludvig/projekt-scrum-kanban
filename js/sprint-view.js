// Visar sprintsimulatorn på sidan och kopplar knapparna. Reglerna ligger i sprint-rules.js.

const BOARD_COLUMNS = [
  { id: 'product', title: 'Produktbacklog' },
  { id: 'sprint', title: 'Sprint backlog' },
  { id: 'building', title: 'Pågår' },
  { id: 'testing', title: 'Testas' },
  { id: 'done', title: 'Klart' },
];
const USER_COLORS = { kund: 'yellow', barista: 'blue', ägare: 'pink' };
const REQUEST_COLOR = 'orange';
const WEEKDAYS = ['Mån', 'Tis', 'Ons', 'Tors', 'Fre'];
const MOVE_ANIMATION = { duration: 450, easing: 'ease-out' };
const prefersLessMotion = matchMedia('(prefers-reduced-motion: reduce)');

let project;
let sprintTimer = null;
let runAfterRetro = false; // Fortsätt automatiskt efter retrospektivet om simulatorn var igång.
let shownPhase = '';
const cardElements = new Map(); // Korten sparas, så att de kan flyttas med animation.

function sprintSettings() {
  return {
    planningFactor: Number($('#sprint-planning').value),
    absencePerDay: Number($('#sprint-absence').value),
  };
}

// Simulatorn väntar på ett val efter varje sprint, och stannar efter den sista.
const isWaiting = () => project.phase === 'retro' || project.phase === 'finished';

// Byter text bara när den har ändrats.
function setText(element, text) {
  if (element.textContent !== text) element.textContent = text;
}

/* ---------- Byggs en gång ---------- */

const dayElements = Array.from({ length: DAYS_PER_SPRINT }, (_, index) => {
  let meeting = 'Daily';
  if (index === 0) meeting = 'Planning';
  if (index === DAYS_PER_SPRINT - 1) meeting = 'Review och Retro';

  const element = create('div');
  element.append(
    create('b', '', WEEKDAYS[index % WEEKDAYS.length]),
    create('span', '', `Dag ${index + 1}`),
    create('small', '', meeting),
  );
  return element;
});
$('#sprint-days').append(...dayElements);

const columnElements = BOARD_COLUMNS.map(({ id, title }) => {
  const element = create('div');
  const heading = create('h3', '', title);
  const list = create('div');
  const more = create('b');
  element.append(heading, list, more);
  $('#sprint-board').append(element);
  return { id, title, heading, list, more };
});

const personElements = {};
SCRUM_TEAM.forEach(({ name, role }) => {
  const button = create('button', 'sprint-person');
  const task = create('span');
  button.append(createPerson(name), task);
  button.onclick = () => toggleAbsence(name);
  roleGroup(role).append(button);
  personElements[name] = { button, task };
});

// Hittar gruppen för en roll, eller skapar den.
function roleGroup(role) {
  let group = $(`#sprint-people [data-role="${role}"]`);
  if (!group) {
    group = create('div');
    group.dataset.role = role;
    group.append(create('h3', '', role), create('div', 'sprint-role-people'));
    $('#sprint-people').append(group);
  }
  return group.lastChild;
}

/* ---------- Rita om ---------- */

function drawSprint() {
  drawBoard();
  drawDays();
  drawPeople();
  drawHeading();
  drawSprintStats();
  drawLog();

  // Det här ändras bara när en ny fas börjar.
  const phase = project.phase + project.sprint;
  if (phase !== shownPhase) {
    shownPhase = phase;
    drawExplanation();
    drawImprovements();
    drawResults();
  }

  ['run', 'next-day', 'finish'].forEach((name) => ($(`#sprint-${name}`).disabled = isWaiting()));
}

function drawDays() {
  let today = DAYS_PER_SPRINT - 1;
  if (project.phase === 'planning') today = 0;
  if (project.phase === 'days') today = project.day - 1;

  dayElements.forEach((element, index) => {
    element.className = '';
    element.removeAttribute('aria-current');
    if (index < today) element.className = 'is-past';
    if (index === today) {
      element.className = 'is-today';
      element.setAttribute('aria-current', 'step');
    }
  });
}

function drawHeading() {
  const phaseNames = {
    planning: 'Sprint Planning',
    days: `dag ${project.day} av ${DAYS_PER_SPRINT}`,
    review: 'Sprint Review',
    retro: 'Sprint Retrospective',
    finished: 'klart',
  };
  setText($('#sprint-heading'), `Sprint ${project.sprint} av ${SPRINT_COUNT}: ${phaseNames[project.phase]}`);
  setText($('#sprint-goal'), `Sprint Goal: ${SPRINT_GOALS[project.goal]}.`);

  const target = project.target ?? suggestTarget(project, sprintSettings());
  const isPlanning = project.phase === 'planning';
  setText($('#sprint-target'), isPlanning ? `Ungefär ${target} poäng.` : 'Gäller nästa sprint.');
}

function drawExplanation() {
  const explanations = {
    planning: () =>
      'Kajsa visar sprintmålet. Teamet väljer kort från toppen av produktbackloggen. ' +
      'Kort med stjärna behövs för målet.',
    days: () => 'Utvecklarna hämtar kort, bygger och testar. Ett kort är klart när någon annan har testat det.',
    review: () => {
      const { done, reachedGoal } = project.results.at(-1);
      const goal = reachedGoal ? 'är nått' : 'nåddes inte';
      return `Teamet visar appen för kunden. ${done} poäng blev klara. Sprintmålet ${goal}.`;
    },
    retro: () => 'Vad ska teamet förbättra till nästa sprint? Välj en sak.',
    finished: () => 'Alla tre sprintar är klara. Jämför dem i tabellen här under.',
  };
  $('#sprint-explanation').textContent = explanations[project.phase]();
}

function drawSprintStats() {
  $('#sprint-stats').replaceChildren(
    createStat('Planerade poäng', project.plannedPoints),
    createStat('Klara den här sprinten', pointsDone(project)),
    createStat('Borta just nu', `${absentNames(project).length} av ${SCRUM_TEAM.length}`),
  );
}

function drawLog() {
  $('#sprint-log').replaceChildren(...project.log.map((line) => create('li', '', line)));
}

function drawResults() {
  const rows = project.results.map(({ sprint, planned, done, absentDays, reachedGoal }) => {
    const row = create('tr');
    row.append(
      create('td', '', `Sprint ${sprint}`),
      create('td', 'number', `${planned} p`),
      create('td', 'number', `${done} p`),
      create('td', 'number', formatDecimal(absentDays)),
      create('td', '', reachedGoal ? 'Ja' : 'Nej'),
    );
    return row;
  });
  $('#sprint-results').replaceChildren(...rows);
  $('#sprint-no-results').hidden = rows.length > 0;
}

/* ---------- Personerna ---------- */

function drawPeople() {
  SCRUM_TEAM.forEach(({ name }) => {
    const { button, task } = personElements[name];
    setText(task, describePerson(name));
    button.classList.toggle('is-away', !isPresent(project, name));
  });
}

function describePerson(name) {
  if (!isPresent(project, name)) return describeAbsence(project.people[name]);
  if (name === PRODUCT_OWNER) return describeProductOwner();
  if (name === SCRUM_MASTER) return describeScrumMaster();
  return describeDeveloper(name);
}

function describeAbsence({ absence, ticksLeft }) {
  if (ticksLeft === Infinity) return absence;
  const days = Math.ceil(ticksLeft / TICKS_PER_DAY);
  return `${absence}, ${days} ${days === 1 ? 'dag' : 'dagar'} kvar`;
}

function describeProductOwner() {
  if (project.phase === 'planning') return 'visar målet';
  if (project.phase === 'review') return 'visar appen';
  return 'ordnar backloggen';
}

function describeScrumMaster() {
  if (project.phase === 'finished') return 'klar';
  if (project.phase !== 'days') return 'håller i mötet';
  return project.cards.some((card) => card.obstacleLeft > 0) ? 'röjer ett hinder' : 'stöttar teamet';
}

function describeDeveloper(name) {
  if (project.phase === 'finished') return 'klar';
  if (project.phase !== 'days') return 'på mötet';

  const ownCard = project.cards.find((card) => card.developer === name);
  if (ownCard) return describeWork(ownCard);
  const helpedCard = project.cards.find((card) => card.helpers.includes(name));
  return helpedCard ? `hjälper ${helpedCard.developer}` : 'ledig för nästa kort';
}

function describeWork(card) {
  if (card.obstacleLeft > 0) return 'har ett hinder';
  return card.column === 'testing' ? 'testar' : 'bygger';
}

// Klick på en person: på plats -> sjuk -> ledig -> på plats. Gäller tills man klickar igen.
function toggleAbsence(name) {
  const nextAbsence = { '': 'sjuk', sjuk: 'ledig', ledig: '' };
  const changes = { '': 'är tillbaka', sjuk: 'blev sjuk', ledig: 'är ledig' };
  const absence = nextAbsence[project.people[name].absence];

  project.people[name] = { absence, ticksLeft: absence ? Infinity : 0 };
  addToLog(project, `${name} ${changes[absence]}.`);
  drawSprint();
}

/* ---------- Tavlan ---------- */

function drawBoard() {
  const columns = columnElements.map((column) => {
    const cards = cardsIn(project, column.id);
    if (column.id === 'done') cards.sort((a, b) => b.doneOrder - a.doneOrder); // Nyast först.
    return { ...column, cards, shown: cards.slice(0, MAX_CARDS) };
  });

  const moves = columns.flatMap(updateColumnCards);
  columns.forEach(placeColumnCards);
  moves.forEach(animateMove);
}

// Uppdaterar texter och kort. Returnerar kort som ska byta kolumn och var de låg innan.
function updateColumnCards({ id, title, heading, more, cards, shown }) {
  const hiddenCount = cards.length - shown.length;
  setText(heading, cards.length ? `${title} (${sumPoints(cards)} p)` : title);
  setText(more, hiddenCount > 0 ? `+ ${hiddenCount} till` : '');

  const moves = [];
  shown.forEach((card) => {
    const element = updateCard(card);
    const hasMoved = element.dataset.column && element.dataset.column !== id;
    if (hasMoved && element.isConnected && !prefersLessMotion.matches) {
      moves.push({ element, from: element.getBoundingClientRect() });
    }
    element.dataset.column = id;
  });
  return moves;
}

// Lägger korten i kolumnen. Oförändrade kolumner lämnas i fred, annars avbryts pågående animationer.
function placeColumnCards({ list, shown }) {
  const cardIds = shown.map((card) => card.id).join();
  if (list.dataset.cards === cardIds) return;
  list.dataset.cards = cardIds;
  list.replaceChildren(...shown.map((card) => cardElements.get(card.id)));
}

function animateMove({ element, from }) {
  const to = element.getBoundingClientRect();
  if (!to.width || !from.width) return;
  const start = `translate(${from.x - to.x}px, ${from.y - to.y}px)`;
  element.animate([{ transform: start }, { transform: 'none' }], MOVE_ANIMATION);
}

/* ---------- Korten ---------- */

function createCardElement(card) {
  const isRequest = card.id >= USER_STORIES.length;
  const element = create('div', 'card story-card');
  element.style.background = `var(--${isRequest ? REQUEST_COLOR : USER_COLORS[card.user]})`;
  element.append(
    create('span', 'story-points'),
    create('b', '', `Som ${card.user} vill jag ${card.want}`),
    create('div', 'story-reason', `så att ${card.reason}.`),
    create('i'),
    create('div', 'card-status'),
  );
  return element;
}

function updateCard(card) {
  if (!cardElements.has(card.id)) cardElements.set(card.id, createCardElement(card));
  const element = cardElements.get(card.id);
  const [points, , , bar, statusLine] = element.children;
  const isActive = card.column === 'building' || card.column === 'testing';
  const developerIsAway = Boolean(card.developer) && !isPresent(project, card.developer);

  setText(points, `${needsStar(card) ? '★ ' : ''}${card.points} p`);
  bar.hidden = !isActive;
  if (isActive) bar.style.width = progressWidth(cardProgress(card));
  element.classList.toggle('is-stopped', isActive && (developerIsAway || card.obstacleLeft > 0));

  const status = cardStatus(card);
  statusLine.replaceChildren(...status);
  statusLine.hidden = !status.length;
  return element;
}

// Stjärnan visar vilka kort som behövs för sprintmålet.
function needsStar(card) {
  if (!isGoalCard(project, card) || card.column === 'done') return false;
  return card.column !== 'product' || project.phase === 'planning';
}

function cardProgress(card) {
  if (card.column === 'building') return 1 - card.buildLeft / card.buildTime;
  return 1 - card.testLeft / card.testTime;
}

// Texten längst ner på ett kort, som en lista av text och namnbrickor.
function cardStatus(card) {
  if (card.column === 'done') return ['Byggt och testat'];
  if (card.column === 'product') return isStarted(card) ? ['Påbörjat, inte klart'] : [];
  if (card.column === 'sprint') return [];
  if (!card.developer) return [card.column === 'testing' ? 'Väntar på test' : 'Väntar på någon ledig'];

  const developer = createPerson(card.developer);
  if (!isPresent(project, card.developer)) return [developer, ' är borta, kortet väntar'];
  const helpers = card.helpers.flatMap((name) => [' ', createPerson(name)]);
  return [developer, ...helpers, ` ${describeWork(card)}`];
}

/* ---------- Retrospective ---------- */

function drawImprovements() {
  const box = $('#sprint-improvements');
  box.replaceChildren();
  if (project.phase !== 'retro') return;

  const choices = Object.keys(IMPROVEMENTS).filter((name) => !hasImprovement(project, name));
  choices.slice(0, 2).forEach((name) => {
    const { title, effect } = IMPROVEMENTS[name];
    const button = create('button', 'button-quiet sprint-improvement');
    button.append(create('b', '', title), create('span', '', effect));
    button.onclick = () => chooseImprovement(name);
    box.append(button);
  });
}

function chooseImprovement(name) {
  startNextSprint(project, name);
  addToLog(project, `Teamets förbättring: ${IMPROVEMENTS[name].title.toLowerCase()}.`);
  drawSprint();
  $('#sprint-run').focus({ preventScroll: true });
  if (runAfterRetro) runSprint();
}

/* ---------- Köra och pausa ---------- */

function pauseSprint() {
  clearInterval(sprintTimer);
  sprintTimer = null;
  $('#sprint-run').textContent = 'Starta';
}

function runSprint() {
  pauseSprint();
  sprintTimer = setInterval(() => {
    tickProject(project, sprintSettings());
    if (isWaiting()) {
      pauseSprint();
      runAfterRetro = true;
    }
    drawSprint();
  }, Number($('#sprint-speed').value));
  $('#sprint-run').textContent = 'Pausa';
}

// Hoppar framåt direkt så länge villkoret gäller.
function skipWhile(condition) {
  pauseSprint();
  runAfterRetro = false;
  let isMoving = true;
  while (isMoving && condition()) isMoving = tickProject(project, sprintSettings());
  drawSprint();
}

function skipDay() {
  const { phase, day } = project;
  skipWhile(() => project.phase === phase && project.day === day);
}

function skipSprint() {
  skipWhile(() => !isWaiting());
}

function restartSprint() {
  pauseSprint();
  runAfterRetro = false;
  shownPhase = '';
  cardElements.clear();
  columnElements.forEach(({ list }) => delete list.dataset.cards);
  project = createProject();
  drawSprint();
}

/* ---------- Knappar ---------- */

$('#sprint-run').onclick = () => (sprintTimer ? pauseSprint() : runSprint());
$('#sprint-next-day').onclick = skipDay;
$('#sprint-finish').onclick = skipSprint;
$('#sprint-reset').onclick = restartSprint;
$('#sprint-planning').oninput = drawSprint;
$('#sprint-speed').oninput = () => {
  if (sprintTimer) runSprint();
};

restartSprint();
