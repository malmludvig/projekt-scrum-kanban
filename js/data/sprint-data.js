// Sprintmålen. Platsen i listan är målets nummer. 0 används när alla andra mål är nådda.
const SPRINT_GOALS = [
  'Göra appen ännu bättre',
  'Kunden kan beställa en kaffe i appen',
  'Kunden kan betala i appen',
  'Kunden får en anledning att komma tillbaka',
];

// Produktbackloggen. goal är numret på det sprintmål som kortet hör till, 0 betyder inget.
const USER_STORIES = [
  { user: 'kund', want: 'se menyn', reason: 'jag vet vad som finns', points: 2, goal: 1 },
  { user: 'kund', want: 'välja storlek', reason: 'jag får lagom mycket kaffe', points: 1, goal: 1 },
  {
    user: 'kund',
    want: 'se vad allt kostar',
    reason: 'jag inte blir överraskad',
    points: 1,
    goal: 1,
  },
  {
    user: 'kund',
    want: 'skicka min beställning',
    reason: 'jag slipper stå i kö',
    points: 3,
    goal: 1,
  },
  {
    user: 'barista',
    want: 'se nya beställningar',
    reason: 'jag kan börja direkt',
    points: 3,
    goal: 1,
  },
  {
    user: 'barista',
    want: 'markera en kaffe som klar',
    reason: 'kunden vet när den kan hämtas',
    points: 2,
    goal: 1,
  },
  {
    user: 'kund',
    want: 'få en notis när kaffet är klart',
    reason: 'det inte hinner kallna',
    points: 3,
    goal: 1,
  },
  { user: 'ägare', want: 'ändra menyn själv', reason: 'den alltid stämmer', points: 3, goal: 0 },
  { user: 'kund', want: 'betala med kort', reason: 'jag slipper stå i kassan', points: 5, goal: 2 },
  { user: 'kund', want: 'betala med Swish', reason: 'det går snabbt', points: 3, goal: 2 },
  { user: 'kund', want: 'få ett kvitto', reason: 'jag kan visa vad jag köpt', points: 2, goal: 2 },
  {
    user: 'kund',
    want: 'spara min favorit',
    reason: 'jag kan beställa med ett tryck',
    points: 2,
    goal: 0,
  },
  {
    user: 'ägare',
    want: 'se dagens försäljning',
    reason: 'jag vet hur det går',
    points: 3,
    goal: 2,
  },
  { user: 'barista', want: 'pausa beställningar', reason: 'vi hinner ikapp', points: 2, goal: 2 },
  {
    user: 'kund',
    want: 'samla stämplar',
    reason: 'var tionde kaffe blir gratis',
    points: 5,
    goal: 3,
  },
  {
    user: 'kund',
    want: 'hämta ut min gratiskaffe',
    reason: 'jag får min belöning',
    points: 3,
    goal: 3,
  },
  {
    user: 'ägare',
    want: 'skicka ett erbjudande',
    reason: 'fler kommer tillbaka',
    points: 2,
    goal: 3,
  },
  { user: 'kund', want: 'välja havremjölk', reason: 'jag kan dricka kaffet', points: 1, goal: 0 },
  {
    user: 'kund',
    want: 'förbeställa till en viss tid',
    reason: 'kaffet är klart när jag kommer',
    points: 5,
    goal: 3,
  },
  { user: 'kund', want: 'betygsätta kaffet', reason: 'Kåffi kan bli bättre', points: 2, goal: 0 },
  {
    user: 'barista',
    want: 'se vad som säljer bäst',
    reason: 'jag kan förbereda mig',
    points: 3,
    goal: 0,
  },
  { user: 'kund', want: 'beställa på engelska', reason: 'alla kan handla', points: 3, goal: 0 },
];

// Kundens önskemål, ett efter varje Sprint Review.
const CUSTOMER_REQUESTS = [
  {
    user: 'kund',
    want: 'ändra min beställning',
    reason: 'jag kan rätta ett fel',
    points: 2,
    goal: 0,
  },
  {
    user: 'kund',
    want: 'dela en beställning med en vän',
    reason: 'vi kan hämta tillsammans',
    points: 3,
    goal: 0,
  },
  { user: 'kund', want: 'se hur lång kön är', reason: 'jag vet när jag ska gå', points: 2, goal: 0 },
];

// Scrumteamet.
const SCRUM_TEAM = [
  { name: 'Kajsa', role: 'Product Owner' },
  { name: 'Greger', role: 'Scrum Master' },
  { name: 'Lily', role: 'Utvecklare' },
  { name: 'Amir', role: 'Utvecklare' },
  { name: 'Sara', role: 'Utvecklare' },
  { name: 'Olle', role: 'Utvecklare' },
];

// Förbättringar att välja på under Sprint Retrospective.
const IMPROVEMENTS = {
  helpEachOther: {
    title: 'Hjälp varandra',
    effect: 'När någon är borta tar en annan över kortet direkt.',
  },
  testSmarter: { title: 'Testa smartare', effect: 'Testerna går fortare.' },
  reportObstacles: { title: 'Säg till om hinder direkt', effect: 'Hinder löses dubbelt så fort.' },
};
