
const questions = [
  {
    text: "What does DIY mean?",
    options: [
      "Death In Yogurt",
      "Do It Yourself",
      "Dig It Yourself",
      "Dip It Yourself"
    ],
    correctIndex: 1
  },
  {
    text: "What does ASAP stand for?",
    options: [
      "As Short As Possible",
      "Always Start A Project",
      "As Soon As Possible",
      "As Simple As Possible"
    ],
    correctIndex: 2
  },
  {
    text: "What does FAQ stand for?",
    options: [
      "Frequently Asked Questions",
      "Fast Answer Query",
      "Formal Assistance Queue",
      "File Access Questions"
    ],
    correctIndex: 0
  },
  {
    text: "What does GPS stand for?",
    options: [
      "General Position Signal",
      "Global Path Sequence",
      "Geographic Position Service",
      "Global Positioning System"
    ],
    correctIndex: 3
  },
  {
    text: "What does USB stand for?",
    options: [
      "Universal Signal Board",
      "Universal Serial Bus",
      "Unified System Backup",
      "United Storage Bridge"
    ],
    correctIndex: 1
  },
  {
    text: "What does RIP stand for?",
    options: [
      "Rest in Place",
      "Roth In Pieces",
      "Reveal In Playground",
      "Rest In Peace"
    ],
    correctIndex: 3
  },
  {
    text: "What does LOL stand for?",
    options: [
      "Living Out Lightly",
      "Laughing Out Loud",
      "Lurking On Lonely",
      "Loving Oreos Lemon"
    ],
    correctIndex: 1
  }
];

const questionElement = document.getElementById("question");

const answersContainer = document.getElementById("answers");

const feedback = document.getElementById("feedback");

const scoreElement = document.getElementById("score");

const progressElement = document.getElementById("progress");

const progressFill = document.getElementById("progress-fill");


const nextButton = document.getElementById("next-btn");

const tryAgain = document.getElementById("try-again");

// Application state
let currentQuestionIndex = 0;
let correctAnswers = 0;
let hasAnswered = false;

function showQuestion() {
const progressPercentage =
  ((currentQuestionIndex + 1) / questions.length) * 100;

progressFill.style.width = progressPercentage + "%";


  const currentQuestion = questions[currentQuestionIndex];

  questionElement.textContent = currentQuestion.text;

  progressElement.textContent =
    "Question " + (currentQuestionIndex + 1) +
    " of " + questions.length;

  answersContainer.replaceChildren();

  feedback.textContent = "";
  hasAnswered = false;
  nextButton.hidden = true;

  currentQuestion.options.forEach(function(option, index) {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer";
    button.textContent = option;

    button.addEventListener("click", function() {
      checkAnswer(index);
    });

    answersContainer.appendChild(button);

  });

}

function checkAnswer(selectedIndex) {

  if (hasAnswered) {
    return;
  }

  hasAnswered = true;

  const currentQuestion = questions[currentQuestionIndex];

  const answerButtons =
    answersContainer.querySelectorAll(".answer");

  const isCorrect =
    selectedIndex === currentQuestion.correctIndex;

if (isCorrect) {
  correctAnswers++;

  feedback.textContent =
    "Amazing! You're right on the spot! Congrats!";
} else {
  feedback.textContent =
    "Almost there! The correct answer is highlighted in light blue.";
}



  scoreElement.textContent =
    "Score: " + correctAnswers + " / " + questions.length;

  answerButtons.forEach(function(button, index) {

    if (index === currentQuestion.correctIndex) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("incorrect");
    }

    button.disabled = true;

  });

  if (currentQuestionIndex === questions.length - 1) {
    nextButton.textContent = "See Results";
  } else {
    nextButton.textContent = "Next Question";
  }

  nextButton.hidden = false;

}

nextButton.addEventListener("click", function() {

  if (currentQuestionIndex < questions.length - 1) {

    currentQuestionIndex++;

    showQuestion();

  } else {

    showResults();

  }

});

function showResults() {

  progressElement.textContent = "Quiz Complete!";

  questionElement.textContent =
    "You scored " + correctAnswers +
    " out of " + questions.length + "!";

  answersContainer.replaceChildren();


if (correctAnswers >= 5) {
  feedback.textContent =
    "Great! You're an abbreviation wizard!";
} else {
  feedback.textContent =
    "Getting closer! Keep practicing and try again!";
}


  nextButton.hidden = true;
  tryAgain.hidden = false;

}

tryAgain.addEventListener("click", function() {

  currentQuestionIndex = 0;

  correctAnswers = 0;

  hasAnswered = false;

  scoreElement.textContent =
    "Score: 0 / " + questions.length;

  tryAgain.hidden = true;

  showQuestion();

});
showQuestion();

