// Quizfrågor per sida. Rätt svar står alltid först i options och blandas när frågan visas.
const QUIZ_QUESTIONS = {
  projekt: [
    {
      question: 'Vilket av detta är ett projekt?',
      options: ['Byta affärssystem före 1 juni', 'Svara i kundsupporten', 'Göra månadens löner'],
      explanation: 'Det har ett mål, ett slut och kräver en tillfällig grupp. De andra återkommer hela tiden.',
    },
    {
      question: 'Vad menas med tillfällig organisation?',
      options: [
        'Gruppen upplöses när målet är nått',
        'Företaget hyr sina lokaler',
        'Alla är timanställda',
      ],
      explanation: 'Gruppen finns bara för projektets skull.',
    },
    {
      question: 'Kunden vill ha fler funktioner men samma slutdatum. Vad händer enligt projekttriangeln?',
      options: [
        'Kostnaden ökar eller kvaliteten sjunker',
        'Ingenting, om teamet är bra',
        'Tiden blir kortare',
      ],
      explanation: 'Ökar omfattningen och tiden är låst måste något annat ge efter.',
    },
    {
      question: 'Vad är en beslutspunkt?',
      options: [
        'Ett tillfälle att avgöra om projektet ska fortsätta',
        'Projektets sista dag',
        'Ett möte där teamet väljer ledare',
      ],
      explanation: 'Mellan faserna beslutar man om man ska gå vidare.',
    },
    {
      question: 'Vilken fas kommer direkt efter förstudien?',
      options: ['Planering', 'Genomförande', 'Avslut'],
      explanation: 'Idé, förstudie, planering, genomförande, avslut, effekt.',
    },
    {
      question: 'Vilket mål går att mäta?',
      options: [
        'Sänka svarstiden till två timmar före mars',
        'Bli mycket bättre på kundservice',
        'Göra kunderna gladare än i dag',
      ],
      explanation: 'Det finns en siffra och ett datum, så ni vet om ni har lyckats.',
    },
    {
      question: 'När passar projekt dåligt som arbetsform?',
      options: [
        'När arbetet aldrig tar slut',
        'När det finns ett slutdatum',
        'När flera kompetenser behövs',
      ],
      explanation: 'Löpande arbete har inget slut och ingen tillfällig grupp.',
    },
    {
      question: 'Budgeten minskar, men allt ska fortfarande göras. Vad händer troligast?',
      options: ['Det tar längre tid', 'Det går snabbare', 'Kvaliteten ökar'],
      explanation: 'Mindre pengar ger ofta färre personer, och då räcker inte tiden.',
    },
  ],
  projektledning: [
    {
      question: 'Vem ansvarar för att driva projektet från start till mål?',
      options: ['Projektledaren', 'Beställaren', 'Kunden'],
      explanation: 'Projektledaren driver arbetet. Beställaren vill ha resultatet.',
    },
    {
      question: 'Vad är en projektmetodik?',
      options: [
        'En samling metoder, tekniker och system',
        'Ett datorprogram för tidsplaner',
        'Ett avtal med kunden',
      ],
      explanation: 'En metod är ett sätt att leda. Metodiken är samlingen.',
    },
    {
      question: 'Vad är ett beroende (dependency)?',
      options: [
        'När en uppgift kräver att en annan är klar',
        'När teamet litar på ledaren',
        'När budgeten är låst',
      ],
      explanation: 'Projektledaren måste hitta dem tidigt, annars får man vänta.',
    },
    {
      question: 'Vem fattar normalt beslut om projektet ska starta?',
      options: ['Beställaren', 'Utvecklaren', 'Scrum Mastern'],
      explanation: 'Beställaren äger målet och pengarna.',
    },
    {
      question: 'Varför använder man en metodik?',
      options: [
        'Så att alla vet hur arbetet ska gå till',
        'För att slippa planera',
        'För att projektet ska bli billigast',
      ],
      explanation: 'Struktur, tydlig arbetsgång och bättre kommunikation.',
    },
    {
      question: 'Vad är projektteamets uppgift?',
      options: [
        'Göra arbetet och bedöma hur lång tid det tar',
        'Bestämma hur stor budgeten ska vara',
        'Ta emot och betala för leveransen',
      ],
      explanation: 'Teamet kan arbetet bäst och vet vad som är rimligt.',
    },
    {
      question: 'Tidsplanen är på väg att spricka. Vad bör projektledaren göra?',
      options: [
        'Berätta det tidigt för beställaren',
        'Vänta och hoppas att det löser sig',
        'Säga det när projektet är klart',
      ],
      explanation: 'Ju tidigare problemet är känt, desto fler lösningar finns.',
    },
    {
      question: 'Vilka tre ord sammanfattar projektledarens arbete?',
      options: ['Planera, organisera och leda', 'Köpa, bygga och sälja', 'Testa, mäta och betala'],
      explanation: 'Det är de tre delarna på sidan.',
    },
  ],
  metoder: [
    {
      question: 'Vad är typiskt för vattenfall?',
      options: [
        'Ett steg avslutas innan nästa börjar',
        'Kunden ser resultat varje vecka',
        'Kraven ändras ofta',
      ],
      explanation: 'Vattenfall är sekventiellt.',
    },
    {
      question: 'Vad betyder iteration?',
      options: ['Upprepning', 'Leverans', 'Förändring'],
      explanation: 'Man arbetar i varv.',
    },
    {
      question: 'Vad är agila manifestet?',
      options: [
        'Ett förhållningssätt med fyra värderingar',
        'En steg för steg-metod',
        'En certifiering',
      ],
      explanation: 'Det är ett tankesätt. Scrum är ett sätt att omsätta det.',
    },
    {
      question: 'Vad säger manifestet om dokumentation?',
      options: [
        'Den har värde, men fungerande mjukvara väger tyngre',
        'Den är förbjuden',
        'Den ska skrivas först',
      ],
      explanation: 'Det högra har värde, det vänstra värderas mer.',
    },
    {
      question: 'Var har agila metoder sina rötter?',
      options: ['I Lean från Toyota', 'I Gantt-schemat', 'I vattenfallsmodellen'],
      explanation: 'Lean handlar om rätt saker vid rätt tillfälle.',
    },
    {
      question: 'Vad visar ett Gantt-schema?',
      options: [
        'Vilka aktiviteter som görs när',
        'Vem som bestämmer i projektet',
        'Hur nöjd kunden är',
      ],
      explanation: 'Varje aktivitet är en stapel på en tidslinje.',
    },
    {
      question: 'Vad betyder inkrementellt?',
      options: ['Att bygga på i små steg', 'Att göra allt på en gång', 'Att börja om från början'],
      explanation: 'Varje steg lägger till något som går att använda.',
    },
    {
      question: 'Vad räknas som slöseri i Lean?',
      options: [
        'Allt som inte ger kunden värde',
        'Alla kostnader i företaget',
        'All tid som går åt till test',
      ],
      explanation: 'Till exempel väntan, dubbelarbete och funktioner som ingen använder.',
    },
  ],
  scrum: [
    {
      question: 'Vem rangordnar Product Backlog?',
      options: ['Product Owner', 'Scrum Master', 'Chefen'],
      explanation: 'Product Owner ansvarar för att maximera produktens värde.',
    },
    {
      question: 'Hur lång får en sprint vara?',
      options: ['Högst en månad', 'Alltid två veckor', 'Så länge som behövs'],
      explanation: 'Två veckor är vanligt, men gränsen är en månad.',
    },
    {
      question: 'Vilket möte handlar om hur teamet arbetar ihop?',
      options: ['Sprint Retrospective', 'Sprint Review', 'Daily Scrum'],
      explanation: 'Review granskar produkten. Retrospective granskar arbetssättet.',
    },
    {
      question: 'Vad krävs för att något ska räknas som ett increment?',
      options: [
        'Att det uppfyller Definition of Done',
        'Att kunden har betalat',
        'Att sprinten är slut',
      ],
      explanation: 'Utan Definition of Done är det inte klart.',
    },
    {
      question: 'Vilka tar fram Sprint Goal?',
      options: ['Hela Scrumteamet', 'Bara Scrum Mastern', 'Intressenterna'],
      explanation: 'Det görs tillsammans under Sprint Planning.',
    },
    {
      question: 'Vilka är Scrums tre grundpelare?',
      options: [
        'Transparens, inspektion och anpassning',
        'Tid, kostnad och omfattning',
        'Fokus, mod och respekt',
      ],
      explanation: 'Tid, kostnad och omfattning är projekttriangeln. Fokus, mod och respekt hör till värderingarna.',
    },
    {
      question: 'Hur långt är ett Daily Scrum?',
      options: ['15 minuter', 'En timme', 'Så långt som behövs'],
      explanation: 'Det är kort för att hålla fokus på Sprint Goal.',
    },
    {
      question: 'Vem ser till att hinder för teamet röjs bort?',
      options: ['Scrum Master', 'Product Owner', 'Intressenterna'],
      explanation: 'Scrum Master ansvarar för att teamet blir effektivt.',
    },
  ],
  kanban: [
    {
      question: 'Vad gör en WIP-gräns?',
      options: [
        'Begränsar hur mycket som pågår samtidigt',
        'Sätter en deadline',
        'Bestämmer vem som gör vad',
      ],
      explanation: 'WIP betyder Work In Progress.',
    },
    {
      question: 'Vad innebär pull?',
      options: [
        'Steget efter hämtar arbete när det har plats',
        'Chefen delar ut arbete',
        'Man skickar vidare så fort man kan',
      ],
      explanation: 'Det var därför Kajsa blev arg på Greger: han körde push.',
    },
    {
      question: 'Kolumnen Göra kaffe svämmar över. Vad är den?',
      options: ['En flaskhals', 'En sprint', 'En buffert'],
      explanation: 'Där fastnar flödet, så där ska ni förbättra.',
    },
    {
      question: 'Vad är kaizen?',
      options: ['Ständig förbättring', 'En tavla', 'Ett startmöte'],
      explanation: 'Bättre över tid, inte bäst från början.',
    },
    {
      question: 'Hur inför man Kanban?',
      options: [
        'Utgå från hur ni jobbar i dag',
        'Byt alla roller första dagen',
        'Börja med en sprint',
      ],
      explanation: 'Första principen: börja där ni är.',
    },
    {
      question: 'Vad menas med att visualisera flödet?',
      options: [
        'Att varje uppgift blir ett kort på en tavla',
        'Att man filmar hur teamet arbetar',
        'Att man ritar den färdiga produkten',
      ],
      explanation: 'Då ser alla vad som pågår och var det tar stopp.',
    },
    {
      question: 'Vad händer ofta när alla har många saker på gång samtidigt?',
      options: ['Varje sak tar längre tid', 'Allt blir klart snabbare', 'Kön försvinner'],
      explanation: 'Den som växlar mellan många uppgifter tappar fart, precis som Kajsa.',
    },
    {
      question: 'Vad händer med rollerna när man inför Kanban?',
      options: ['De som finns behålls', 'Alla får nya roller', 'Man utser en Scrum Master'],
      explanation: 'Tredje principen: respektera roller som redan finns.',
    },
  ],
  valj: [
    {
      question: 'Varför är Kanban ingen projektmetod?',
      options: ['Den saknar start, slut och budget', 'Den är för gammal', 'Den kräver en tavla'],
      explanation: 'Däremot passar den bra inuti ett projekt.',
    },
    {
      question: 'Vem är projektledare i Scrum?',
      options: ['Rollen finns inte, ansvaret delas', 'Scrum Master', 'Product Owner'],
      explanation: 'Product Owner, Scrum Master och Developers delar på det.',
    },
    {
      question: 'Supporten får ärenden hela tiden, i oförutsägbar ordning. Vad passar?',
      options: ['Kanban', 'Vattenfall', 'Scrum'],
      explanation: 'Ett ständigt flöde utan slut passar Kanban.',
    },
    {
      question: 'Vad är en nackdel med Scrumban?',
      options: [
        'Det kan bli rörigt utan fasta roller',
        'Det saknar tavla',
        'Det tillåter inga möten',
      ],
      explanation: 'Ingen har ett uttalat ledaransvar.',
    },
    {
      question: 'När passar vattenfall bäst?',
      options: [
        'När kraven är kända och låsta från början',
        'När kunden ofta ändrar sig',
        'När arbetet aldrig tar slut',
      ],
      explanation: 'Med fasta krav går det att planera alla steg i förväg.',
    },
    {
      question: 'Vilken är den största risken med vattenfall?',
      options: [
        'Att fel upptäcks sent',
        'Att det blir för många möten',
        'Att inga krav skrivs ner',
      ],
      explanation: 'Kunden får se resultatet först i slutet.',
    },
    {
      question: 'Vad begränsar hur mycket man gör samtidigt i Kanban?',
      options: ['WIP-gränsen', 'Sprint Goal', 'Budgeten'],
      explanation: 'I Scrum är det i stället sprinten som sätter gränsen.',
    },
    {
      question: 'Vad lånar Scrumban från Kanban?',
      options: ['WIP-gränser', 'Rollen Product Owner', 'Fasta sprintar'],
      explanation: 'Dagliga möten och retrospectives kommer från Scrum.',
    },
  ],
};

// Startsidan lånar frågor från de andra sidorna.
QUIZ_QUESTIONS.start = [
  QUIZ_QUESTIONS.projekt[0],
  QUIZ_QUESTIONS.projektledning[0],
  QUIZ_QUESTIONS.metoder[0],
  QUIZ_QUESTIONS.scrum[2],
  QUIZ_QUESTIONS.kanban[0],
  QUIZ_QUESTIONS.projekt[2],
  QUIZ_QUESTIONS.scrum[0],
  QUIZ_QUESTIONS.kanban[1],
];
