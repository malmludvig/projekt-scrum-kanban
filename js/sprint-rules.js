// Reglerna för sprintsimulatorn. Här finns ingen kod för utseendet, den ligger i sprint-view.js.
//
// En sprint går genom faserna: planning -> days -> review -> retro. Efter den sista: finished.
// Ett kort går genom kolumnerna: product -> sprint -> building -> testing -> done.

const SPRINT_COUNT = 3;
const DAYS_PER_SPRINT = 10;
const TICKS_PER_DAY = 12; // Ett tick är det minsta steget i simuleringen.
const TICKS_PER_PLANNED_CARD = 4;
const REVIEW_TICKS = 30;
const LAST_DAY_TO_ADD_CARDS = 8;

const BUILD_TICKS_PER_POINT = 14;
const TEST_TICKS_PER_POINT = 6;
const HELPER_SPEED = 0.5;
const SMART_TEST_SPEED = 1.6;

const FIRST_TARGET = 19; // Så många poäng siktar teamet på i första sprinten.
const MIN_TARGET = 15;
const MAX_BASE_TARGET = 26;

const MAX_RANDOM_ABSENT = 2;
const SICK_SHARE = 0.7; // Resten av frånvaron är ledighet.
const OBSTACLE_CHANCE = 0.004;
const OBSTACLE_TICKS = 10;
const MAX_LOG_LINES = 5;

const PRODUCT_OWNER = 'Kajsa';
const SCRUM_MASTER = 'Greger';
const DEVELOPERS = SCRUM_TEAM.filter(({ role }) => role === 'Utvecklare').map(({ name }) => name);

/* ---------- Skapa ---------- */

function createProject() {
  const project = {
    sprint: 1,
    phase: 'planning',
    day: 1,
    tickOfDay: 0,
    ticksInPhase: 0,
    cards: USER_STORIES.map(createCard),
    people: Object.fromEntries(SCRUM_TEAM.map(({ name }) => [name, { absence: '', ticksLeft: 0 }])),
    improvements: [],
    log: [],
    results: [],
    doneCounter: 0,
  };
  prepareSprint(project);
  return project;
}

function createCard(story, id) {
  // Det är svårt att uppskatta rätt. Därför tar bygget 80 till 130 procent av den tid man trodde.
  const buildTime = story.points * BUILD_TICKS_PER_POINT * (0.8 + 0.5 * Math.random());
  const testTime = story.points * TEST_TICKS_PER_POINT;
  return {
    ...story,
    id,
    column: 'product',
    buildTime,
    buildLeft: buildTime,
    testTime,
    testLeft: testTime,
    developer: '',
    helpers: [],
    builtBy: '',
    obstacleLeft: 0,
    ticksWithoutDeveloper: 0,
    doneInSprint: 0,
    doneOrder: 0,
  };
}

/* ---------- Frågor om läget ---------- */

const cardsIn = (project, ...columns) => project.cards.filter((card) => columns.includes(card.column));
const sumPoints = (cards) => cards.reduce((sum, card) => sum + card.points, 0);
const isPresent = (project, name) => !project.people[name].absence;
const absentNames = (project) => SCRUM_TEAM.map(({ name }) => name).filter((name) => !isPresent(project, name));
const hasImprovement = (project, name) => project.improvements.includes(name);
const isGoalCard = (project, card) => project.goal > 0 && card.goal === project.goal;
const isStarted = (card) => card.buildLeft < card.buildTime;
const isBuilt = (card) => card.buildLeft <= 0;
const workLeft = (card) => Math.max(0, card.buildLeft) + card.testLeft;

function pointsDone(project) {
  return sumPoints(cardsIn(project, 'done').filter((card) => card.doneInSprint === project.sprint));
}

function addToLog(project, text) {
  project.log = [text, ...project.log].slice(0, MAX_LOG_LINES);
}

/* ---------- Ett steg framåt ---------- */

// Flyttar simuleringen ett tick. Svarar nej när den väntar på studenten eller är slut.
function tickProject(project, settings) {
  project.ticksInPhase++;
  switch (project.phase) {
    case 'planning':
      if (project.ticksInPhase % TICKS_PER_PLANNED_CARD === 0) planNextCard(project, settings);
      return true;
    case 'days':
      work(project, settings);
      advanceClock(project);
      return true;
    case 'review':
      if (project.ticksInPhase >= REVIEW_TICKS) finishReview(project);
      return true;
    default:
      return false;
  }
}

function advanceClock(project) {
  project.tickOfDay++;
  if (project.tickOfDay < TICKS_PER_DAY) return;

  project.tickOfDay = 0;
  if (project.day >= DAYS_PER_SPRINT) {
    startReview(project);
  } else {
    project.day++;
    holdDailyScrum(project);
  }
}

/* ---------- Sprint Planning ---------- */

function prepareSprint(project) {
  Object.assign(project, {
    phase: 'planning',
    day: 1,
    tickOfDay: 0,
    ticksInPhase: 0,
    plannedPoints: 0,
    absentTicks: 0,
    target: null,
  });

  const goalsLeft = project.cards.filter((card) => card.goal && card.column !== 'done').map((card) => card.goal);
  project.goal = goalsLeft.length ? Math.min(...goalsLeft) : 0;

  // Product Owner ordnar backloggen: först sprintmålet, sedan påbörjade kort, sist resten.
  const rank = (card) => {
    if (isGoalCard(project, card)) return 0;
    return isStarted(card) ? 1 : 2;
  };
  project.cards.sort((a, b) => rank(a) - rank(b));
}

// Hur många poäng teamet siktar på. Utgår från förra sprintens resultat.
function suggestTarget(project, { planningFactor }) {
  const lastResult = project.results.at(-1);
  const base = lastResult ? clamp(lastResult.done, MIN_TARGET, MAX_BASE_TARGET) : FIRST_TARGET;
  return Math.max(MIN_TARGET, Math.round(base * planningFactor));
}

// Flyttar ett kort till Sprint backlog, eller startar sprinten när det är fullt.
function planNextCard(project, settings) {
  project.target ??= suggestTarget(project, settings);

  const [card] = cardsIn(project, 'product');
  if (card && project.plannedPoints + card.points <= project.target) {
    card.column = 'sprint';
    project.plannedPoints += card.points;
    return;
  }

  // Kort som byggdes klart i en tidigare sprint behöver bara testas.
  cardsIn(project, 'sprint')
    .filter(isBuilt)
    .forEach((builtCard) => (builtCard.column = 'testing'));
  project.phase = 'days';
  addToLog(project, `Sprint ${project.sprint} startar. Teamet tror att det hinner ${project.plannedPoints} poäng.`);
}

/* ---------- Arbetsdagarna ---------- */

function holdDailyScrum(project) {
  const absences = absentNames(project).map((name) => `${name} är ${project.people[name].absence}`);
  const attendance = absences.length ? absences.join(', ') : 'Alla är på plats';
  const progress = `${pointsDone(project)} av ${project.plannedPoints} poäng klara`;
  addToLog(project, `Dag ${project.day}, Daily Scrum: ${attendance}. ${progress}.`);
}

function work(project, settings) {
  updateAbsence(project, settings);
  releaseCardsFromAbsent(project);

  const idle = assignCards(project);
  const activeCards = cardsIn(project, 'building', 'testing').filter(
    (card) => card.developer && isPresent(project, card.developer),
  );
  assignHelpers(idle, activeCards);
  if (idle.length) addCardIfAllDone(project);
  activeCards.forEach((card) => workOnCard(project, card));
}

function updateAbsence(project, { absencePerDay }) {
  SCRUM_TEAM.forEach(({ name }) => {
    const person = project.people[name];
    if (person.absence) {
      if (DEVELOPERS.includes(name)) project.absentTicks++;
      person.ticksLeft--;
      if (person.ticksLeft <= 0) endAbsence(project, name);
    } else if (Math.random() < absencePerDay / TICKS_PER_DAY && absentNames(project).length < MAX_RANDOM_ABSENT) {
      startAbsence(project, name);
    }
  });
}

function startAbsence(project, name) {
  const isSick = Math.random() < SICK_SHARE;
  const days = isSick ? 1 + Math.floor(Math.random() * 3) : 1;
  project.people[name] = { absence: isSick ? 'sjuk' : 'ledig', ticksLeft: days * TICKS_PER_DAY };

  const change = isSick ? 'blev sjuk' : 'är ledig';
  const length = days === 1 ? 'en dag' : `${days} dagar`;
  addToLog(project, `Dag ${project.day}: ${name} ${change}, ${length}.`);
}

function endAbsence(project, name) {
  project.people[name].absence = '';
  addToLog(project, `Dag ${project.day}: ${name} är tillbaka.`);
}

// Ett kort vars utvecklare är borta blir ledigt för andra efter en dag, eller direkt om teamet hjälps åt.
function releaseCardsFromAbsent(project) {
  const patience = hasImprovement(project, 'helpEachOther') ? 1 : TICKS_PER_DAY;

  cardsIn(project, 'building', 'testing').forEach((card) => {
    card.helpers = [];
    if (!card.developer || isPresent(project, card.developer)) {
      card.ticksWithoutDeveloper = 0;
      return;
    }
    card.ticksWithoutDeveloper++;
    if (card.ticksWithoutDeveloper >= patience) {
      card.developer = '';
      card.ticksWithoutDeveloper = 0;
    }
  });
}

// Ger lediga utvecklare varsitt kort. Returnerar dem som blev utan.
function assignCards(project) {
  const present = DEVELOPERS.filter((name) => isPresent(project, name));
  const busy = cardsIn(project, 'building', 'testing').map((card) => card.developer);
  const free = present.filter((name) => !busy.includes(name));
  const isAlone = present.length === 1;

  return free.filter((name) => {
    const card = findCardFor(project, name, isAlone);
    if (!card) return true;
    if (card.column === 'sprint') card.column = 'building';
    card.developer = name;
    card.ticksWithoutDeveloper = 0;
    return false;
  });
}

// Testa först, ta sedan över övergivna kort och börja sist på något nytt.
// Den som har byggt ett kort testar det inte själv, om det finns någon annan.
function findCardFor(project, name, isAlone) {
  const mayTest = (card) => !card.developer && (card.builtBy !== name || isAlone);
  return (
    cardsIn(project, 'testing').find(mayTest) ||
    cardsIn(project, 'building').find((card) => !card.developer) ||
    cardsIn(project, 'sprint')[0]
  );
}

// Den som saknar kort hjälper till där det är mest kvar.
function assignHelpers(idle, activeCards) {
  idle.forEach((name) => {
    const [card] = activeCards
      .filter((candidate) => !candidate.obstacleLeft && !candidate.helpers.length)
      .sort((a, b) => workLeft(b) - workLeft(a));
    card?.helpers.push(name);
  });
}

// Är allt klart i god tid kan teamet hämta ett kort till, om Product Owner är på plats.
function addCardIfAllDone(project) {
  const hasCardsLeft = cardsIn(project, 'sprint', 'building', 'testing').length > 0;
  if (hasCardsLeft || project.day > LAST_DAY_TO_ADD_CARDS || !isPresent(project, PRODUCT_OWNER)) return;

  const [card] = cardsIn(project, 'product');
  if (!card) return;
  card.column = isBuilt(card) ? 'testing' : 'sprint';
  addToLog(project, `Dag ${project.day}: Allt är klart, så teamet hämtar ett kort till.`);
}

function workOnCard(project, card) {
  const speed = 1 + HELPER_SPEED * card.helpers.length;
  if (card.obstacleLeft > 0) removeObstacle(project, card);
  else if (card.column === 'building') buildCard(project, card, speed);
  else testCard(project, card, speed);
}

// Scrum Master röjer hinder. Utan Scrum Master går det långsammare.
function removeObstacle(project, card) {
  const masterSpeed = isPresent(project, SCRUM_MASTER) ? 1 : 0.33;
  const reportSpeed = hasImprovement(project, 'reportObstacles') ? 2 : 1;
  card.obstacleLeft = Math.max(0, card.obstacleLeft - masterSpeed * reportSpeed);
}

function buildCard(project, card, speed) {
  card.buildLeft -= speed;
  if (isBuilt(card)) {
    card.column = 'testing';
    card.builtBy = card.developer;
    leaveCard(card);
  } else if (Math.random() < OBSTACLE_CHANCE) {
    hitObstacle(project, card);
  }
}

function hitObstacle(project, card) {
  card.obstacleLeft = OBSTACLE_TICKS;
  const help = isPresent(project, SCRUM_MASTER) ? 'hjälper till' : 'är borta, så det tar längre tid';
  addToLog(project, `Dag ${project.day}: ${card.developer} har fått ett hinder. ${SCRUM_MASTER} ${help}.`);
}

function testCard(project, card, speed) {
  card.testLeft -= speed * (hasImprovement(project, 'testSmarter') ? SMART_TEST_SPEED : 1);
  if (card.testLeft > 0) return;

  project.doneCounter++;
  card.column = 'done';
  card.doneInSprint = project.sprint;
  card.doneOrder = project.doneCounter;
  leaveCard(card);
}

function leaveCard(card) {
  card.developer = '';
  card.helpers = [];
}

/* ---------- Sprint Review och Retrospective ---------- */

function startReview(project) {
  const done = pointsDone(project);

  project.phase = 'review';
  project.ticksInPhase = 0;
  project.results.push({
    sprint: project.sprint,
    planned: project.plannedPoints,
    done,
    absentDays: project.absentTicks / TICKS_PER_DAY,
    reachedGoal: hasReachedGoal(project),
  });
  addToLog(project, `Sprint ${project.sprint} är slut: ${done} av ${project.plannedPoints} planerade poäng blev klara.`);
}

function hasReachedGoal(project) {
  if (!project.goal) return cardsIn(project, 'sprint', 'building', 'testing').length === 0;
  return project.cards.filter((card) => isGoalCard(project, card)).every((card) => card.column === 'done');
}

// Oklara kort går tillbaka till produktbackloggen och kunden får komma med ett önskemål.
function finishReview(project) {
  cardsIn(project, 'sprint', 'building', 'testing').forEach((card) => {
    card.column = 'product';
    card.obstacleLeft = 0;
    card.ticksWithoutDeveloper = 0;
    leaveCard(card);
  });

  if (isPresent(project, PRODUCT_OWNER)) {
    addCustomerRequest(project);
  } else {
    addToLog(project, `${PRODUCT_OWNER} var borta, så kundens önskemål kom aldrig med.`);
  }
  project.phase = project.sprint < SPRINT_COUNT ? 'retro' : 'finished';
}

function addCustomerRequest(project) {
  const index = project.sprint - 1;
  project.cards.unshift(createCard(CUSTOMER_REQUESTS[index], USER_STORIES.length + index));
  addToLog(project, `Kunden kom med ett önskemål. ${PRODUCT_OWNER} lägger det i produktbackloggen.`);
}

function startNextSprint(project, improvement) {
  project.improvements.push(improvement);
  project.sprint++;
  prepareSprint(project);
}
