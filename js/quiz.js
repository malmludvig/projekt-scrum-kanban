// Quiz på varje sida och slutquizet under Repetition.

const PASS_SHARE = 0.8;
const FINAL_QUIZ_LENGTH = 15;

// Visar ett quiz. onDone anropas med antal rätt när alla frågor är besvarade.
function showQuiz(box, questions, onDone) {
  box.textContent = '';
  let answered = 0;
  let correct = 0;

  const result = create('p');
  result.setAttribute('aria-live', 'polite');

  function handleAnswer(isCorrect) {
    answered++;
    if (isCorrect) correct++;
    if (answered < questions.length) return;

    const retry = create('button', 'button-quiet', 'Gör om');
    retry.onclick = () => showQuiz(box, questions, onDone);
    result.append(create('b', '', `${correct} av ${questions.length} rätt. `), retry);
    onDone?.(correct);
  }

  questions.forEach((question, index) => {
    box.append(createQuestion(question, index + 1, handleAnswer));
  });
  box.append(result);
}

function createQuestion({ question, options, explanation }, number, onAnswer) {
  const correctOption = options[0];
  const element = create('div', 'quiz-question');
  const buttons = create('div', 'quiz-options');
  const feedback = create('p');
  feedback.setAttribute('aria-live', 'polite');
  feedback.style.marginTop = '8px';

  shuffle(options).forEach((option) => {
    const button = create('button', 'button-quiet', option);
    button.onclick = () => {
      const isCorrect = option === correctOption;
      $$('button', buttons).forEach((other) => {
        other.disabled = true;
        if (other.textContent === correctOption) other.classList.add('is-answer');
      });
      if (!isCorrect) button.classList.add('is-mistake');

      const verdict = isCorrect ? create('span', 'correct', 'Rätt. ') : create('span', 'wrong', 'Inte riktigt. ');
      feedback.append(verdict, explanation);
      onAnswer(isCorrect);
    };
    buttons.append(button);
  });

  element.append(create('b', '', `${number}. ${question}`), buttons, feedback);
  return element;
}

// Quizen på sidorna. Startsidans quiz är bara ett test, så där visas ingen kommentar.
$$('[data-quiz]').forEach((box) => {
  const page = box.dataset.quiz;
  const questions = QUIZ_QUESTIONS[page];

  const showComment = (correct) => {
    const passed = correct / questions.length >= PASS_SHARE;
    box.append(
      passed
        ? create('p', 'correct', 'Bra jobbat! Du kan gå vidare till nästa sida.')
        : create('p', '', 'Läs igenom sidan igen och gör om quizet.'),
    );
  };

  showQuiz(box, questions, page === 'start' ? null : showComment);
});

// Slutquizet blandar frågor från alla sidor.
function showFinalQuiz() {
  const questions = Object.entries(QUIZ_QUESTIONS)
    .filter(([page]) => page !== 'start')
    .flatMap(([, pageQuestions]) => pageQuestions);
  showQuiz($('#final-quiz'), shuffle(questions).slice(0, FINAL_QUIZ_LENGTH));
}

$('#final-quiz-new').onclick = showFinalQuiz;
showFinalQuiz();
