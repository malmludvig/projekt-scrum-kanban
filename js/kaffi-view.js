// Visar Kåffi på sidan och kopplar knapparna. Reglerna ligger i kaffi-rules.js.

const KAFFI_STEP_MINUTES = 0.1;
const KAFFI_STEP_MS = 100;
const STEPS_PER_HOUR = 600;
const CHAPTER_WARMUP_STEPS = 150; // Varje steg i berättelsen börjar efter 15 minuter.
const LONG_QUEUE = 5;
const MAX_CARDS = 7; // Så många kort visas i en kolumn. Används även av sprintsimulatorn.
const MAX_LOG_ROWS = 8;

let kaffi;
let kaffiSettings;
let kaffiName = ''; // Namnet i tabellen Dina timmar.
let kaffiTimer = null;

/* ---------- Tavlan ---------- */

function drawKaffi() {
  const { wipLimit, method } = kaffiSettings;
  const hasLimit = method === 'pull';

  drawStaff();
  $('#kaffi-board').replaceChildren(
    createKaffiColumn('Kaffekö', kaffi.queue, {
      status: () => ['Väntar i kön'],
      isFull: kaffi.queue.length > LONG_QUEUE,
    }),
    createKaffiColumn('Kassa, 1–1,5 min', kaffi.till, {
      status: tillStatus,
      progress: tillProgress,
    }),
    createKaffiColumn(hasLimit ? `Göra kaffe, max ${wipLimit}` : 'Göra kaffe', kaffi.making, {
      status: makingStatus,
      progress: coffeeProgress,
      isFull: hasLimit && kaffi.making.length >= wipLimit,
    }),
    createKaffiColumn('Serverat', kaffi.served, {
      status: (order) => ['Gjord av ', createPerson(order.madeBy || 'Kajsa')],
      total: kaffi.servedCount,
    }),
  );
  drawKaffiStats();
}

function createKaffiColumn(title, orders, { status, progress, isFull, total = orders.length }) {
  const column = create('div', isFull ? 'is-full' : '');
  column.append(create('h3', '', title));

  const shown = orders.slice(0, MAX_CARDS);
  shown.forEach((order) => column.append(createKaffiCard(order, status, progress)));

  const hiddenCount = total - shown.length;
  if (hiddenCount > 0) column.append(create('b', '', `+ ${hiddenCount} till`));
  return column;
}

function createKaffiCard(order, status, progress) {
  const card = create('div', 'card', order.drink.name);
  card.style.background = `var(--${order.drink.color})`;

  const share = progress?.(order); // undefined betyder att kortet inte har någon stapel.
  if (progress && order.isStopped) {
    card.classList.add('is-stopped');
  } else if (share !== undefined) {
    const bar = create('i');
    bar.style.width = progressWidth(share);
    card.append(bar);
  }

  const statusLine = create('div', 'card-status');
  statusLine.append(...status(order));
  card.append(statusLine);
  return card;
}

const coffeeProgress = (order) => 1 - order.coffeeLeft / order.drink.minutes;

function tillProgress(order) {
  if (order !== kaffi.till[0]) return undefined;
  if (order.paymentLeft > 0) return 1 - order.paymentLeft / order.paymentTime;
  return gregerBrews(order, kaffiSettings) ? coffeeProgress(order) : 1;
}

function tillStatus(order) {
  if (order !== kaffi.till[0]) return ['Väntar i kassan'];
  const cashier = createPerson(kaffiSettings.greger === 'none' ? 'Kajsa' : 'Greger');

  if (order.paymentLeft > 0) return [cashier, order.isStopped ? ': kassan står still' : ' tar betalt'];
  if (gregerBrews(order, kaffiSettings)) return [cashier, order.isStopped ? ': kaffet står still' : ' brygger'];
  return [cashier, ' väntar på plats'];
}

function makingStatus(order) {
  const barista = order.madeBy === 'Lily' && kaffiSettings.hasLily ? 'Lily' : 'Kajsa';
  return [createPerson(barista), order.isStopped ? ': kaffet står still' : ' gör kaffet'];
}

/* ---------- Personal och siffror ---------- */

function drawStaff() {
  const { greger, hasLily } = kaffiSettings;
  const coffeeTask = greger === 'till-and-brew' ? 'gör allt kaffe utom brygg' : 'gör kaffe';

  const staff = [['Kajsa', greger === 'none' ? 'tar betalt och gör kaffe' : coffeeTask]];
  if (greger === 'till') staff.push(['Greger', 'tar betalt']);
  if (greger === 'till-and-brew') staff.push(['Greger', 'tar betalt och gör bryggkaffe']);
  if (hasLily) staff.push(['Lily', coffeeTask]);

  const elements = staff.map(([name, task]) => {
    const element = create('span');
    element.append(createPerson(name), ` ${task}`);
    return element;
  });
  $('#kaffi-staff').replaceChildren(...elements);
}

function averageWait() {
  return kaffi.servedCount ? formatDecimal(kaffi.totalWait / kaffi.servedCount) + ' min' : '–';
}

function drawKaffiStats() {
  $('#kaffi-stats').replaceChildren(
    createStat('Tid', Math.floor(kaffi.minutes) + ' min'),
    createStat('Serverade', kaffi.servedCount),
    createStat('Väntar', countWaiting(kaffi)),
    createStat('Väntetid i snitt', averageWait()),
  );
}

/* ---------- Köra och pausa ---------- */

function pauseKaffi() {
  clearInterval(kaffiTimer);
  kaffiTimer = null;
  $('#kaffi-run').textContent = 'Starta';
}

function runKaffi() {
  pauseKaffi();
  kaffiTimer = setInterval(() => {
    stepKaffi(kaffi, kaffiSettings, KAFFI_STEP_MINUTES);
    drawKaffi();
  }, KAFFI_STEP_MS);
  $('#kaffi-run').textContent = 'Pausa';
}

// Börjar om från en tom bar, och kan köra fram några steg direkt.
function restartKaffi(steps = 0) {
  pauseKaffi();
  kaffi = createKaffi();
  for (let i = 0; i < steps; i++) stepKaffi(kaffi, kaffiSettings, KAFFI_STEP_MINUTES);
  drawKaffi();
}

// Kör en hel timme direkt och lägger resultatet överst i tabellen.
function runKaffiHour() {
  restartKaffi(STEPS_PER_HOUR);

  const { method, wipLimit, hasLily } = kaffiSettings;
  const name = kaffiName + (method === 'pull' ? `, WIP ${wipLimit}` : ', push') + (hasLily ? ', Lily' : '');
  const row = create('tr');
  row.append(
    create('td', '', name),
    create('td', 'number', kaffi.servedCount),
    create('td', 'number', countWaiting(kaffi)),
    create('td', 'number', averageWait()),
  );

  const log = $('#kaffi-log');
  log.prepend(row);
  while (log.children.length > MAX_LOG_ROWS) log.lastChild.remove();
}

/* ---------- Inställningar ---------- */

const chapterButtons = KAFFI_CHAPTERS.map((chapter) => {
  const button = create('button', 'button-quiet', chapter.title);
  button.onclick = () => showChapter(chapter, button);
  return button;
});
$('#kaffi-chapters').append(...chapterButtons);

function showChapter({ title, settings, story }, button) {
  pressOnly(chapterButtons, button);
  $('#kaffi-story').textContent = story;
  kaffiSettings = { ...settings };
  kaffiName = title.slice(3); // Tar bort numret, till exempel "1. ".
  showKaffiSettings();
  restartKaffi(CHAPTER_WARMUP_STEPS);
}

function showKaffiSettings() {
  const { wipLimit, customerInterval, greger, method, hasLily } = kaffiSettings;
  $('#kaffi-wip').value = wipLimit;
  $('#kaffi-wip-value').textContent = method === 'pull' ? wipLimit : 'gäller inte vid push';
  $('#kaffi-customers').value = customerInterval;
  $('#kaffi-greger').value = greger;
  $('#kaffi-method').value = method;
  $('#kaffi-lily').checked = hasLily;
}

function readKaffiSettings() {
  kaffiSettings = {
    wipLimit: Number($('#kaffi-wip').value),
    customerInterval: Number($('#kaffi-customers').value),
    greger: $('#kaffi-greger').value,
    method: $('#kaffi-method').value,
    hasLily: $('#kaffi-lily').checked,
  };
  kaffiName = 'Egen';
  pressOnly(chapterButtons, null);
  showKaffiSettings();
  drawKaffi();
}

['wip', 'customers', 'greger', 'method', 'lily'].forEach((setting) => {
  $(`#kaffi-${setting}`).oninput = readKaffiSettings;
});

/* ---------- Knappar ---------- */

$('#kaffi-run').onclick = () => (kaffiTimer ? pauseKaffi() : runKaffi());
$('#kaffi-reset').onclick = () => restartKaffi();
$('#kaffi-hour').onclick = runKaffiHour;
$('#kaffi-add').onclick = () => {
  addExtraOrder(kaffi);
  drawKaffi();
};

/* ---------- Start ---------- */

// Fyller tabellen med push och pull, så att det finns något att jämföra med. Visar sedan steg 3.
const [, , pushChapter, pullChapter] = chapterButtons;
pushChapter.click();
runKaffiHour();
pullChapter.click();
runKaffiHour();
pushChapter.click();
