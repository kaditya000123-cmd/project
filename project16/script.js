let textToType = document.getElementById("textToType");
let typingInput = document.getElementById("typingInput");

let timeDisplay = document.getElementById("time");
let wpmDisplay = document.getElementById("wpm");
let accuracyDisplay = document.getElementById("accuracy");

let message = document.getElementById("message");
let startBtn = document.getElementById("startBtn");
let resetBtn = document.getElementById("resetBtn");

let sampleText =
  "Learning JavaScript every day will help you become a better programmer.";

let timeLeft = 60;
let timerId = null;
let testStarted = false;

// Starting text aur values dikhana
function resetTest() {
  clearInterval(timerId);
  timerId = null;

  timeLeft = 60;
  testStarted = false;

  timeDisplay.innerText = timeLeft;
  wpmDisplay.innerText = 0;
  accuracyDisplay.innerText = "100%";

  textToType.innerText = sampleText;
  typingInput.value = "";
  typingInput.disabled = true;

  startBtn.disabled = false;
  message.innerText = "Press Start to begin.";
}

// Test start karna
function startTest() {
  if (testStarted) {
    return;
  }

  testStarted = true;
  typingInput.disabled = false;
  typingInput.focus();

  startBtn.disabled = true;
  message.innerText = "Start typing the text above!";

  timerId = setInterval(function () {
    timeLeft--;
    timeDisplay.innerText = timeLeft;

    if (timeLeft <= 0) {
      finishTest();
    }

    updateStats();
  }, 1000);
}

// WPM aur accuracy calculate karna
function updateStats() {
  let typedText = typingInput.value;
  let correctCharacters = 0;

  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === sampleText[i]) {
      correctCharacters++;
    }
  }

  let elapsedTime = 60 - timeLeft;
  let minutes = elapsedTime / 60;

  let wpm =
    minutes > 0
      ? Math.round(
          (typedText.trim() === "" ? 0 : typedText.trim().split(/\s+/).length) /
            minutes,
        )
      : 0;

  let accuracy =
    typedText.length > 0
      ? Math.round((correctCharacters / typedText.length) * 100)
      : 100;

  wpmDisplay.innerText = wpm;
  accuracyDisplay.innerText = accuracy + "%";
}

// Timer khatam karna
function finishTest() {
  clearInterval(timerId);
  timerId = null;

  testStarted = false;
  typingInput.disabled = true;
  startBtn.disabled = false;

  message.innerText = "Test complete! Click Restart to try again.";
}

// Har typing par stats update karna
typingInput.addEventListener("input", function () {
  updateStats();

  if (typingInput.value.length >= sampleText.length) {
    finishTest();
  }
});

startBtn.addEventListener("click", startTest);
resetBtn.addEventListener("click", resetTest);

// Page load par test ready karo
resetTest();
