# Projekt, Scrum och Kanban

En kurssajt på svenska om projekt, projektledning, Scrum och Kanban. Den innehåller teori, läsuppgifter, övningar, quiz och två simulatorer.

**Se sidan:** https://malmludvig.github.io/projekt-scrum-kanban/

Sidan är byggd med vanlig HTML, CSS och JavaScript. Inget behöver installeras. Öppna `index.html` i en webbläsare för att köra den.

## Var finns vad?

| Jag vill ändra | Fil |
| --- | --- |
| Texter, länkar och uppgifter | `index.html` |
| Quizfrågor | `js/data/quiz-questions.js` |
| Ordlista, övningar, jämförelsetabell och betygskriterier | `js/data/course-content.js` |
| Drycker och berättelsen om Kåffi | `js/data/kaffi-data.js` |
| User stories, sprintmål och teamet | `js/data/sprint-data.js` |
| Färger och typsnitt | `css/base.css` |

## Så är koden uppdelad

```
index.html                  Allt innehåll, en <article> per sida
css/
  base.css                  Färger, typsnitt, knappar och sidlayout
  content.css               Quiz, tabeller, diagram och Scrumtavlan
  kanban-simulator.css      Kåffi, och kort som båda simulatorerna använder
  tasks.css                 Uppgiftsrutor, checklistor och tidslinjer
  sprint-simulator.css      Sprintsimulatorn
js/
  data/                     Frågor, texter och siffror, utan logik
  helpers.js                Små funktioner som alla filer använder
  storage.js                Sparar svar och kryss i webbläsaren
  quiz.js                   Quiz
  exercises.js              Övningarna
  reference.js              Jämförelsetabell, betygskriterier och ordlista
  kaffi-rules.js            Kåffi: reglerna
  kaffi-view.js             Kåffi: det som syns
  sprint-rules.js           Sprintsimulatorn: reglerna
  sprint-view.js            Sprintsimulatorn: det som syns
  navigation.js             Menyn
```

Koden laddas som vanliga skript, inte moduler, så att sidan även går att öppna direkt från en mapp. Därför spelar ordningen i slutet av `index.html` roll.

## Bra att veta

- Studentens svar och kryss sparas bara i den egna webbläsaren. Byt inte `id` på kryssrutor och textfält, för då försvinner det som är sparat.
- Kåffi använder samma slumptal varje gång, så att olika inställningar går att jämföra. Sprintsimulatorn blir olika varje gång.
