// Sidorna i menyn. id används i adressen, till exempel #scrum.
const PAGES = [
  { id: 'start', title: 'Start' },
  { id: 'projekt', title: 'Projekt' },
  { id: 'projektledning', title: 'Projektledning' },
  { id: 'metoder', title: 'Metoder' },
  { id: 'scrum', title: 'Scrum' },
  { id: 'kanban', title: 'Kanban' },
  { id: 'valj', title: 'Välj rätt' },
  { id: 'ordlista', title: 'Repetition' },
];

// Sorteringsövningar. answer är platsen i choices, räknat från 0.
const SORTING_EXERCISES = {
  projekt: {
    choices: ['Projekt', 'Inte projekt'],
    items: [
      {
        text: 'Lansera en ny webbutik före Black Friday',
        answer: 0,
        explanation: 'Tydligt mål och slutdatum.',
      },
      { text: 'Ringa tio kunder varje dag', answer: 1, explanation: 'Löpande arbete utan slut.' },
      {
        text: 'Flytta företagets servrar till molnet',
        answer: 0,
        explanation: 'En engångssatsning med mål och slut.',
      },
      { text: 'Svara på supportmejl', answer: 1, explanation: 'Det tar aldrig slut.' },
      {
        text: 'Arrangera företagets jubileumsfest',
        answer: 0,
        explanation: 'Mål, budget, datum och tillfällig grupp.',
      },
    ],
  },
  metoder: {
    choices: ['Vattenfall', 'Agilt'],
    items: [
      {
        text: 'Bygga en bro efter godkända ritningar',
        answer: 0,
        explanation: 'Kraven är fasta och ändringar mitt i är mycket dyra.',
      },
      {
        text: 'Ta fram en app där ingen vet vad användarna vill ha',
        answer: 1,
        explanation: 'Ni behöver testa och ändra er.',
      },
      {
        text: 'Byta alla datorer på ett kontor, med fast lista',
        answer: 0,
        explanation: 'Allt är känt från början.',
      },
      {
        text: 'Webbutik där kunden vill se nytt varje månad',
        answer: 1,
        explanation: 'Täta leveranser och återkoppling.',
      },
    ],
  },
  valj: {
    choices: ['Scrum', 'Kanban', 'Scrumban', 'Vattenfall'],
    items: [
      {
        text: 'Ett team på sju ska utveckla en ny produkt med täta kundvisningar',
        answer: 0,
        explanation: 'Fast team, komplext problem och återkoppling varje sprint.',
      },
      {
        text: 'IT-supporten vill korta sina kötider',
        answer: 1,
        explanation: 'Ständigt flöde där WIP-gränser hjälper.',
      },
      {
        text: 'Teamet kör Scrum, men akuta buggar spräcker varje sprint',
        answer: 2,
        explanation: 'Behåll mötena men låt arbetet flöda med WIP-gränser.',
      },
      {
        text: 'En myndighet har en komplett kravspec och fast pris',
        answer: 3,
        explanation: 'Låsta krav gör en sekventiell plan rimlig.',
      },
    ],
  },
};

// Knapparna till projekttriangeln, i samma ordning som hörnen (data-corner).
const TRIANGLE_CHANGES = [
  {
    button: 'Kortare tid',
    effect: 'Vill kunden ha det snabbare? Då behövs fler personer (högre kostnad) eller färre funktioner (mindre omfattning).',
  },
  {
    button: 'Mindre pengar',
    effect: 'Minskar budgeten? Då tar det längre tid med färre personer, eller så måste ni stryka funktioner.',
  },
  {
    button: 'Fler funktioner',
    effect: 'Ökar omfattningen? Då behövs mer tid, mer pengar eller båda.',
  },
];

// Lapparna på Scrumtavlan 3-5-3-5-3.
const SCRUM_MAP = [
  {
    title: '3 roller',
    color: 'yellow',
    notes: [
      {
        name: 'Product Owner',
        description: 'Maximerar produktens värde. Äger Product Backlog: skapar, förklarar och rangordnar posterna. Får delegera men har ansvaret.',
      },
      {
        name: 'Scrum Master',
        description: 'Ser till att Scrum fungerar och att teamet blir effektivt. Coachar, tar bort hinder och ser till att mötena blir av.',
      },
      {
        name: 'Developers',
        description: 'Gör arbetet och skapar ett increment varje sprint. Planerar i Sprint Backlog, håller kvaliteten och anpassar planen dagligen.',
      },
    ],
  },
  {
    title: '5 värderingar',
    color: 'pink',
    notes: [
      { name: 'Commitment', description: 'Åtagande: vi vill nå målen och stöttar varandra.' },
      { name: 'Focus', description: 'Fokus: sprintens arbete kommer först.' },
      { name: 'Openness', description: 'Öppenhet: vi berättar om arbetet och om det som är svårt.' },
      { name: 'Respect', description: 'Respekt: vi ser varandra som kunniga människor.' },
      { name: 'Courage', description: 'Mod: vi gör det rätta och vågar ta tag i svåra problem.' },
    ],
  },
  {
    title: '3 artefakter',
    color: 'blue',
    notes: [
      {
        name: 'Product Backlog',
        description: 'Rangordnad lista över allt som produkten behöver. Product Owner ansvarar. Hör ihop med Product Goal.',
      },
      {
        name: 'Sprint Backlog',
        description: 'Utvecklarnas plan för sprinten: Sprint Goal, valda poster och hur de ska göras. Uppdateras under sprinten. Hör ihop med Sprint Goal.',
      },
      {
        name: 'Increment',
        description: 'Ett användbart steg mot Product Goal. Räknas bara om det uppfyller Definition of Done.',
      },
    ],
  },
  {
    title: '5 aktiviteter',
    color: 'orange',
    notes: [
      {
        name: 'Sprint',
        description: 'Ramen för allt arbete. Högst en månad, ofta två veckor. Inget får ändras så att Sprint Goal hotas.',
      },
      {
        name: 'Sprint Planning',
        description: 'Upp till 4 timmar för två veckor. Varför är sprinten värdefull, vad kan bli klart och hur gör vi? Teamet sätter Sprint Goal.',
      },
      {
        name: 'Daily Scrum',
        description: '15 minuter varje dag för Developers. Fokus på Sprint Goal. Ett vanligt upplägg: vad gjorde jag i går, vad gör jag i dag, vad hindrar mig? De frågorna är ett tips och inte längre en regel.',
      },
      {
        name: 'Sprint Review',
        description: 'Upp till 2 timmar för två veckor. Teamet visar resultatet för intressenterna och ni bestämmer vad som är viktigast härnäst.',
      },
      {
        name: 'Sprint Retrospective',
        description: 'Upp till 1,5 timmar för två veckor. Hur gick det, vilka problem hade vi och hur löste vi dem? Välj en förbättring.',
      },
    ],
  },
  {
    title: '3 åtaganden',
    color: 'lilac',
    notes: [
      {
        name: 'Product Goal',
        description: 'Det långsiktiga målet för produkten. Hör till Product Backlog.',
      },
      {
        name: 'Sprint Goal',
        description: 'Sprintens enda mål. Hela Scrumteamet tar fram det under Sprint Planning. Ändras inte under sprinten.',
      },
      {
        name: 'Definition of Done',
        description: 'Gemensam beskrivning av vad som krävs för att något ska vara klart. Gäller hela produkten och sätts av teamet eller organisationen.',
      },
    ],
  },
];

// Mötena i en sprint, i rätt ordning.
const SPRINT_EVENTS = ['Sprint Planning', 'Daily Scrum', 'Sprint Review', 'Sprint Retrospective'];

// Jämförelsetabellen på sidan Välj rätt.
const COMPARISON = {
  headings: ['Fråga', 'Vattenfall', 'Scrum', 'Kanban', 'Scrumban'],
  rows: [
    [
      'Arbetstakt',
      'Faser efter varandra',
      'Sprintar, högst en månad',
      'Ständigt flöde',
      'Flöde, planering vid behov',
    ],
    [
      'Roller',
      'Projektledare och team',
      'Tre fasta roller',
      'Behåll de roller ni har',
      'Inga fasta',
    ],
    [
      'Ändringar',
      'Svårt och dyrt',
      'Mellan sprintar, backloggen när som helst',
      'När som helst',
      'När som helst',
    ],
    ['Begränsar arbetet', 'Planen', 'Sprint Goal och Sprint Backlog', 'WIP-gräns', 'WIP-gräns'],
    [
      'Passar när',
      'Kraven är kända och låsta',
      'Problemet är komplext',
      'Arbetet strömmar in',
      'Scrum känns för stelt',
    ],
    [
      'Risk',
      'Fel upptäcks sent',
      'Många möten, kräver engagemang',
      'Inget tydligt mål eller slut',
      'Kan bli rörigt',
    ],
  ],
};

// Betygskriterierna på sidan Repetition. Byt inte namn på nycklarna, sparade kryss använder dem.
const CHECKLISTS = {
  g: [
    'Redogöra för vad ett IT-projekt är och när projekt är en lämplig arbetsform',
    'Beskriva projektmodellerna i kursen',
    'Redogöra för projektledarens, beställarens och teamets roller',
    'Grundläggande redogöra för grupputveckling och fallgropar',
    'Identifiera styrkor och svagheter med projekt',
    'Grundläggande analysera risker och omvärldsberoende',
    'Välja strategier utifrån analysen',
    'Producera en projektplan med tydlig rapportstruktur',
  ],
  vg: [
    'Förstå i vilka situationer de olika projektmodellerna är lämpliga',
    'Förklara hur rollerna samverkar för att projektet ska lyckas',
    'Visa fördjupad förståelse för grupputveckling och fallgropar',
    'Göra en fördjupad analys av risker och omvärld',
    'Välja välanpassade strategier och argumentera för dem',
    'Producera en projektplan som visar fördjupad förståelse',
  ],
};

// Ordlistan.
const GLOSSARY = [
  { term: 'Agil', meaning: 'Lättrörlig. Ett flexibelt arbetssätt i små steg.' },
  { term: 'Agila manifestet', meaning: 'Fyra värderingar och tolv principer från 2001.' },
  { term: 'Avgränsning', meaning: 'Det projektet inte ska leverera.' },
  { term: 'Beroende', meaning: 'När en uppgift måste vänta på en annan. Dependency på engelska.' },
  { term: 'Beställare', meaning: 'Den som vill ha resultatet och betalar.' },
  { term: 'Daily Scrum', meaning: 'Dagligt möte på 15 minuter. Kallas även daily standup.' },
  { term: 'Definition of Done', meaning: 'Vad som krävs för att något ska räknas som klart.' },
  { term: 'Developers', meaning: 'De som bygger produkten i ett Scrumteam.' },
  { term: 'Empiri', meaning: 'Kunskap som bygger på erfarenhet.' },
  { term: 'Flaskhals', meaning: 'Steget där arbetet fastnar.' },
  { term: 'Gantt-schema', meaning: 'Tidsplan med en stapel per aktivitet.' },
  { term: 'Increment', meaning: 'Ett användbart och klart steg mot produktmålet.' },
  { term: 'Inkrementellt', meaning: 'Att bygga på lite i taget.' },
  { term: 'Intressent', meaning: 'Någon som påverkar eller påverkas. Stakeholder på engelska.' },
  { term: 'Iteration', meaning: 'Upprepning, ett varv i arbetet.' },
  { term: 'Kaizen', meaning: 'Ständig förbättring.' },
  { term: 'Kanban', meaning: 'Metod för att förbättra ett flöde med en tavla och WIP-gränser.' },
  { term: 'Lean', meaning: 'Att göra rätt saker till rätt pris vid rätt tillfälle.' },
  { term: 'Product Backlog', meaning: 'Rangordnad lista över vad produkten behöver.' },
  { term: 'Product Goal', meaning: 'Produktens långsiktiga mål.' },
  { term: 'Product Owner', meaning: 'Ansvarar för produktens värde och backloggen.' },
  { term: 'Projekt', meaning: 'Målstyrt, tidsbegränsat, egen budget, tillfällig organisation.' },
  { term: 'Projektmetodik', meaning: 'Samling metoder, tekniker och system.' },
  { term: 'Projekttriangeln', meaning: 'Tid, kostnad och omfattning påverkar varandra.' },
  { term: 'Pull', meaning: 'Nästa steg hämtar arbete när det har plats.' },
  { term: 'Push', meaning: 'Arbete skickas vidare även om det är fullt.' },
  { term: 'Scrum', meaning: 'Ramverk för komplexa problem, med sprintar.' },
  { term: 'Scrum Master', meaning: 'Hjälper teamet att använda Scrum och tar bort hinder.' },
  { term: 'Scrumban', meaning: 'Blandning av Scrum och Kanban.' },
  { term: 'Sprint', meaning: 'Arbetsperiod på högst en månad.' },
  { term: 'Sprint Backlog', meaning: 'Planen för sprinten.' },
  { term: 'Sprint Goal', meaning: 'Sprintens mål.' },
  { term: 'Sprint Planning', meaning: 'Mötet som startar sprinten.' },
  { term: 'Sprint Retrospective', meaning: 'Mötet om hur teamet arbetar.' },
  { term: 'Sprint Review', meaning: 'Mötet där resultatet visas.' },
  { term: 'Transparens', meaning: 'Alla kan se läget.' },
  { term: 'User story', meaning: 'Som [roll] vill jag [mål] så jag kan [behov].' },
  { term: 'Vattenfall', meaning: 'Sekventiell metod, ett steg i taget.' },
  { term: 'WIP-gräns', meaning: 'Max antal uppgifter som får pågå samtidigt.' },
];
