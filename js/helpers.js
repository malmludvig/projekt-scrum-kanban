// Små hjälpfunktioner som används i alla andra filer.

// Hittar det första elementet som matchar.
const $ = (selector, parent = document) => parent.querySelector(selector);

// Hittar alla element som matchar.
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

// Skapar ett element med klass och text.
function create(tag, className = '', text = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

// Returnerar en blandad kopia av en lista.
function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Markerar en knapp som vald och avmarkerar de andra.
function pressOnly(buttons, pressed) {
  buttons.forEach((button) => button.setAttribute('aria-pressed', button === pressed));
}

// Håller ett värde mellan min och max.
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

// Skriver ett tal med en decimal och kommatecken, till exempel 3,5.
function formatDecimal(number) {
  return number.toFixed(1).replace('.', ',');
}

// Färgad bricka med en persons namn.
function createPerson(name) {
  return create('b', `person ${name}`, name);
}

// En siffra med en förklarande text under.
function createStat(label, value) {
  const stat = create('div', '', label);
  stat.prepend(create('b', '', value));
  return stat;
}

// Bredden på en förloppsstapel. Den visas alltid lite, även när arbetet precis har börjat.
function progressWidth(share) {
  return clamp(100 * share, 4, 100) + '%';
}
