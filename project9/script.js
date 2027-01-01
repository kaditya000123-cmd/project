let questions = [
  {
    question: "Which language is used to structure a web page?",
    options: ["CSS", "HTML", "JavaScript", "Java"],
    answer: "HTML",
  },
  {
    question: "Which language is used to style a web page?",
    options: ["HTML", "Python", "CSS", "C++"],
    answer: "CSS",
  },
  {
    question: "Which language adds interactivity to a web page?",
    options: ["JavaScript", "HTML", "SQL", "CSS"],
    answer: "JavaScript",
  },
  {
    question: "Which keyword is used to declare a variable?",
    options: ["print", "style", "let", "page"],
    answer: "let",
  },
  {
    question: "Which HTML tag is used to link a JavaScript file?",
    options: ["<css>", "<script>", "<style>", "<body>"],
    answer: "<script>",
  },
];

let currentQuestion = 0;
let score = 0;
let answered = false;

let questionNumber = document.getElementById("questionNumber");
let scoreText = document.getElementById("scoreText");
let questionElement = document.getElementById("question");
let optionsContainer = document.getElementById("optionsContainer");
let feedback = document.getElementById("feedback");
let nextButton = document.getElementById("nextButton");
let progressBar = document.getElementById("progressBar");
let quizBox = document.getElementById("quizBox");
let resultBox = document.getElementById("resultBox");
let finalScore = document.getElementById("finalScore");
let restartButton = document.getElementById("restartButton");

function showQuestion() {
  answered = false;

  let current = questions[currentQuestion];

  questionNumber.innerText =
    "Question " + (currentQuestion + 1) + " of " + questions.length;

  scoreText.innerText = "Score: " + score;
  questionElement.innerText = current.question;
  optionsContainer.innerHTML = "";
  feedback.innerText = "";
  nextButton.disabled = true;

  progressBar.style.width = (currentQuestion / questions.length) * 100 + "%";

  for (let i = 0; i < current.options.length; i++) {
    let button = document.createElement("button");

    button.innerText = current.options[i];
    button.classList.add("option-btn");

    button.addEventListener("click", function () {
      checkAnswer(button, current.options[i]);
    });

    optionsContainer.appendChild(button);
  }
}

function checkAnswer(button, selectedAnswer) {
  if (answered) {
    return;
  }

  answered = true;

  let correctAnswer = questions[currentQuestion].answer;

  if (selectedAnswer === correctAnswer) {
    score++;
    button.classList.add("correct");
    feedback.innerText = "Correct answer! 🎉";
    feedback.style.color = "green";
  } else {
    button.classList.add("wrong");
    feedback.innerText = "Wrong answer! Correct answer: " + correctAnswer;
    feedback.style.color = "red";
  }

  let allButtons = optionsContainer.querySelectorAll("button");

  for (let i = 0; i < allButtons.length; i++) {
    allButtons[i].disabled = true;

    if (allButtons[i].innerText === correctAnswer) {
      allButtons[i].classList.add("correct");
    }
  }

  scoreText.innerText = "Score: " + score;
  nextButton.disabled = false;
}

function showResult() {
  quizBox.hidden = true;
  resultBox.hidden = false;

  finalScore.innerText =
    "You scored " + score + " out of " + questions.length + "!";

  progressBar.style.width = "100%";
}

nextButton.addEventListener("click", function () {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

restartButton.addEventListener("click", function () {
  currentQuestion = 0;
  score = 0;
  answered = false;

  resultBox.hidden = true;
  quizBox.hidden = false;

  showQuestion();
});

showQuestion();
