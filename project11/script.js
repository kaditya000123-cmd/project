let choices = document.querySelectorAll(".choice");

let result = document.getElementById("result");
let details = document.getElementById("details");

let userScoreText = document.getElementById("userScore");
let computerScoreText = document.getElementById("computerScore");

let resetBtn = document.getElementById("resetBtn");

let userScore = 0;
let computerScore = 0;

let options = ["rock", "paper", "scissors"];

choices.forEach(function (button) {
  button.addEventListener("click", function () {
    let userChoice = button.dataset.choice;

    let randomIndex = Math.floor(Math.random() * 3);
    let computerChoice = options[randomIndex];

    if (userChoice === computerChoice) {
      result.innerText = "It's a Draw!";
    } else if (
      (userChoice === "rock" && computerChoice === "scissors") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissors" && computerChoice === "paper")
    ) {
      result.innerText = "You Win!";
      userScore++;
    } else {
      result.innerText = "You Lose!";
      computerScore++;
    }

    details.innerText =
      "You chose " + userChoice + " | Computer chose " + computerChoice;

    userScoreText.innerText = userScore;
    computerScoreText.innerText = computerScore;
  });
});

resetBtn.addEventListener("click", function () {
  userScore = 0;
  computerScore = 0;

  userScoreText.innerText = 0;
  computerScoreText.innerText = 0;

  result.innerText = "Let's play!";
  details.innerText = "Choose Rock, Paper, or Scissors.";
});
