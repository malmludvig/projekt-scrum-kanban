// Dryckerna. minutes är tiden att göra kaffet, share är hur stor andel av kunderna som väljer drycken.
const KAFFI_DRINKS = [
  { name: 'Brygg S', minutes: 1, share: 0.35, color: 'yellow' },
  { name: 'Cappuccino M', minutes: 2, share: 0.25, color: 'pink' },
  { name: 'Latte M', minutes: 2, share: 0.2, color: 'blue' },
  { name: 'Pumpkin Spice L', minutes: 3, share: 0.13, color: 'orange' },
  { name: 'Dubbelmocka XL', minutes: 5, share: 0.07, color: 'lilac' },
];

// Berättelsens steg med färdiga inställningar.
const KAFFI_CHAPTERS = [
  {
    title: '1. Kajsa ensam',
    settings: {
      wipLimit: 2,
      customerInterval: 4.5,
      greger: 'none',
      method: 'pull',
      hasLily: false,
    },
    story: 'Kaffe-Kajsa är Kåffis enda anställd. Det är lugnt, så hon hinner med både kassan och kaffet.',
  },
  {
    title: '2. Succé!',
    settings: {
      wipLimit: 2,
      customerInterval: 1.5,
      greger: 'none',
      method: 'pull',
      hasLily: false,
    },
    story: 'Alla vill ha Kåffis kaffe. Kön växer fort. Hur skulle du lösa det?',
  },
  {
    title: '3. Greger anställs',
    settings: {
      wipLimit: 8,
      customerInterval: 1.5,
      greger: 'till',
      method: 'push',
      hasLily: false,
    },
    story: 'Greger tar kassan och skickar beställningarna rakt till Kajsa. Det kallas push. Se vad som händer med Göra kaffe.',
  },
  {
    title: '4. Pull',
    settings: {
      wipLimit: 2,
      customerInterval: 1.5,
      greger: 'till',
      method: 'pull',
      hasLily: false,
    },
    story: 'Nu hämtar Kajsa nästa beställning först när hon har plats. Kön finns kvar, men hon får jobba i fred. Jämför antal serverade med steg 3.',
  },
  {
    title: '5. Greger brygger',
    settings: {
      wipLimit: 2,
      customerInterval: 1.5,
      greger: 'till-and-brew',
      method: 'pull',
      hasLily: false,
    },
    story: 'Greger tar bryggkaffet själv och Kajsa gör resten. Arbetet fördelas om, utan ny personal.',
  },
  {
    title: '6. Lily',
    settings: {
      wipLimit: 3,
      customerInterval: 1.5,
      greger: 'till-and-brew',
      method: 'pull',
      hasLily: true,
    },
    story: 'Ninja coffee maker Lily börjar. Prova WIP-gräns 1: då står en av dem utan arbete. Gränsen kan alltså bli för låg också. Prova sedan att låta Greger bara sköta kassan. Vad händer med flaskhalsen?',
  },
];
