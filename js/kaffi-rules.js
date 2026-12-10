// Reglerna för kaffebaren Kåffi. Här finns ingen kod för utseendet, den ligger i kaffi-view.js.
//
// En beställning går genom fyra kolumner: queue -> till -> making -> served.

const PAYMENT_MINUTES = 1; // Betalningen tar 1 till 1,5 gånger så lång tid.
const STOP_CHANCE = 0.05; // Hur ofta kassan eller ett kaffe står still.
const STOP_FACTOR = 2; // Stoppet tar dubbelt så lång tid som arbetet, alltså tre gånger totalt.
const MAX_SERVED_SHOWN = 7;
const BREWED_COFFEE = KAFFI_DRINKS[0]; // Det enda kaffet som Greger kan göra.

// Slumpen har fasta startvärden, så att alla inställningar får samma kunder och går att jämföra.
function createKaffi() {
  return {
    minutes: 0,
    nextCustomerIn: 0.2,
    random: {
      customers: { seed: 4711 },
      payments: { seed: 90210 },
      tillStops: { seed: 6526 },
      coffeeStops: { seed: 6667 },
    },
    queue: [],
    till: [],
    making: [],
    served: [],
    servedCount: 0,
    totalWait: 0,
  };
}

// Ger nästa slumptal mellan 0 och 1 från en viss följd.
function nextRandom(source) {
  source.seed = (source.seed * 16807) % 2147483647;
  return source.seed / 2147483647;
}

function createOrder({ drink, arrivedAt, paymentMinutes, tillStops, coffeeStops }) {
  return {
    drink,
    arrivedAt,
    paymentTime: paymentMinutes,
    paymentLeft: paymentMinutes,
    tillStopLeft: tillStops ? STOP_FACTOR * paymentMinutes : 0,
    coffeeLeft: drink.minutes,
    coffeeStopLeft: coffeeStops ? STOP_FACTOR * drink.minutes : 0,
    isStopped: false,
    madeBy: '',
  };
}

// Flyttar simuleringen framåt ett litet tidssteg.
function stepKaffi(bar, settings, minutes) {
  bar.minutes += minutes;
  receiveCustomer(bar, settings, minutes);
  if (!bar.till.length && bar.queue.length) bar.till.push(bar.queue.shift());

  const firstInTill = bar.till[0];
  const kajsaIsAtTill = workAtTill(bar, settings, minutes);
  assignBaristas(bar, settings, kajsaIsAtTill);
  makeCoffee(bar, settings, minutes, kajsaIsAtTill ? firstInTill : null);
}

function receiveCustomer(bar, settings, minutes) {
  bar.nextCustomerIn -= minutes;
  if (bar.nextCustomerIn > 0) return;

  const { customers, payments, tillStops, coffeeStops } = bar.random;
  bar.nextCustomerIn += settings.customerInterval * (0.6 + 0.8 * nextRandom(customers));
  bar.queue.push(
    createOrder({
      drink: pickDrink(nextRandom(customers)),
      arrivedAt: bar.minutes,
      paymentMinutes: PAYMENT_MINUTES * (1 + 0.5 * nextRandom(payments)),
      tillStops: nextRandom(tillStops) < STOP_CHANCE,
      coffeeStops: nextRandom(coffeeStops) < STOP_CHANCE,
    }),
  );
}

function pickDrink(random) {
  for (const drink of KAFFI_DRINKS) {
    if (random < drink.share) return drink;
    random -= drink.share;
  }
  return KAFFI_DRINKS[0];
}

// En extra beställning direkt i kassan, från knappen på sidan.
function addExtraOrder(bar) {
  bar.till.push(
    createOrder({
      drink: KAFFI_DRINKS[Math.floor(Math.random() * KAFFI_DRINKS.length)],
      arrivedAt: bar.minutes,
      paymentMinutes: PAYMENT_MINUTES * (1 + 0.5 * Math.random()),
      tillStops: Math.random() < STOP_CHANCE,
      coffeeStops: false,
    }),
  );
}

// Stoppet kommer när halva arbetet är gjort.
const tillIsStopped = (order) => order.tillStopLeft > 0 && order.paymentLeft <= order.paymentTime / 2;
const coffeeIsStopped = (order) => order.coffeeStopLeft > 0 && order.coffeeLeft <= order.drink.minutes / 2;

const gregerBrews = (order, settings) => settings.greger === 'till-and-brew' && order.drink === BREWED_COFFEE;
const hasRoom = (bar, settings) => settings.method === 'push' || bar.making.length < settings.wipLimit;

// Sköter den första kunden i kassan. Svarar ja om Kajsa måste ta betalt själv.
function workAtTill(bar, settings, minutes) {
  const order = bar.till[0];
  if (!order) return false;
  order.isStopped = false;

  if (order.paymentLeft > 0) {
    if (tillIsStopped(order)) {
      order.tillStopLeft -= minutes;
      order.isStopped = true;
      return false;
    }
    if (settings.greger === 'none') return true;
    order.paymentLeft -= minutes;
  } else if (gregerBrews(order, settings)) {
    brewAtTill(bar, order, minutes);
  } else if (hasRoom(bar, settings)) {
    bar.till.shift();
    order.madeBy = '';
    bar.making.push(order);
  }
  return false;
}

function brewAtTill(bar, order, minutes) {
  order.madeBy = 'Greger';
  if (coffeeIsStopped(order)) {
    order.coffeeStopLeft -= minutes;
    order.isStopped = true;
  } else {
    order.coffeeLeft -= minutes;
  }
  if (order.coffeeLeft <= 0) {
    bar.till.shift();
    serve(bar, order);
  }
}

// Delar upp kaffet mellan Kajsa och Lily, så jämnt som möjligt.
function assignBaristas(bar, { hasLily }, kajsaIsAtTill) {
  const ordersOf = (name) => bar.making.filter((order) => order.madeBy === name);
  const kajsaLoad = () => ordersOf('Kajsa').length + (kajsaIsAtTill ? 1 : 0);

  bar.making.forEach((order) => {
    const needsBarista = !order.madeBy || (order.madeBy === 'Lily' && !hasLily);
    if (needsBarista) order.madeBy = hasLily && ordersOf('Lily').length < kajsaLoad() ? 'Lily' : 'Kajsa';
  });
  if (!hasLily) return;

  // Har någon minst två fler än den andra lämnas den senaste över.
  const kajsa = ordersOf('Kajsa');
  const lily = ordersOf('Lily');
  const difference = kajsaLoad() - lily.length;
  if (difference > 1 && kajsa.length) kajsa.at(-1).madeBy = 'Lily';
  else if (difference < -1) lily.at(-1).madeBy = 'Kajsa';
}

// Baristorna delar sin tid lika på allt de har på gång, även betalningen om Kajsa står i kassan.
function makeCoffee(bar, { hasLily }, minutes, paymentByKajsa) {
  bar.making.forEach((order) => {
    order.isStopped = coffeeIsStopped(order);
    if (order.isStopped) order.coffeeStopLeft -= minutes;
  });

  const active = bar.making.filter((order) => !order.isStopped);
  const jobs = active.length + (paymentByKajsa ? 1 : 0);
  if (!jobs) return;

  const baristas = hasLily ? 2 : 1;
  const workPerJob = (teamSpeed(jobs, baristas) * minutes) / jobs;
  if (paymentByKajsa) paymentByKajsa.paymentLeft -= workPerJob;
  active.forEach((order) => (order.coffeeLeft -= workPerJob));

  const finished = bar.making.filter((order) => order.coffeeLeft <= 0);
  bar.making = bar.making.filter((order) => order.coffeeLeft > 0);
  finished.forEach((order) => serve(bar, order));
}

// Den som växlar mellan många saker tappar fart.
function teamSpeed(jobs, baristas) {
  const extraJobsEach = clamp(jobs / baristas - 1, 0, 6);
  return Math.min(jobs, baristas) / (1 + 0.2 * extraJobsEach);
}

function serve(bar, order) {
  bar.servedCount++;
  bar.totalWait += bar.minutes - order.arrivedAt;
  bar.served.push(order);
  if (bar.served.length > MAX_SERVED_SHOWN) bar.served.shift();
}

const countWaiting = (bar) => bar.queue.length + bar.till.length + bar.making.length;
