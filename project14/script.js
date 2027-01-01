let timerDisplay = document.getElementById("timer");
let statusText = document.getElementById("status");

let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let resetBtn = document.getElementById("resetBtn");

let focusBtn = document.getElementById("focusBtn");
let breakBtn = document.getElementById("breakBtn");

let focusTime = 25 * 60;
let breakTime = 5 * 60;

let timeLeft = focusTime;
let timerId = null;
let currentMode = "focus";

// Seconds ko MM:SS format mein dikhana
function updateDisplay() {
  let minutes = Math.floor(timeLeft / 60);
  let seconds = timeLeft % 60;

  let formattedMinutes = String(minutes).padStart(2, "0");
  let formattedSeconds = String(seconds).padStart(2, "0");

  timerDisplay.innerText = formattedMinutes + ":" + formattedSeconds;
}

// Timer start karna
function startTimer() {
  if (timerId !== null) {
    return;
  }

  if (timeLeft === 0) {
    statusText.innerText = "Time is up! Reset to start again.";
    return;
  }

  statusText.innerText = "Timer is running...";
  startBtn.disabled = true;
  pauseBtn.disabled = false;

  timerId = setInterval(function () {
    timeLeft--;
    updateDisplay();

    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;

      startBtn.disabled = false;
      pauseBtn.disabled = true;
      statusText.innerText =
        currentMode === "focus"
          ? "Focus session complete! Take a break."
          : "Break complete! Ready to focus?";

      return;
    }
  }, 1000);
}

// Timer pause karna
function pauseTimer() {
  clearInterval(timerId);
  timerId = null;

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  statusText.innerText = "Timer paused.";
}

// Timer reset karna
function resetTimer() {
  clearInterval(timerId);
  timerId = null;

  timeLeft = currentMode === "focus" ? focusTime : breakTime;

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  statusText.innerText = "Ready to start?";

  updateDisplay();
}

// Focus ya break mode select karna
function selectMode(mode) {
  clearInterval(timerId);
  timerId = null;

  currentMode = mode;
  timeLeft = mode === "focus" ? focusTime : breakTime;

  focusBtn.classList.toggle("active", mode === "focus");
  breakBtn.classList.toggle("active", mode === "break");

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  statusText.innerText =
    mode === "focus" ? "Ready to focus?" : "Time to relax!";

  updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

focusBtn.addEventListener("click", function () {
  selectMode("focus");
});

breakBtn.addEventListener("click", function () {
  selectMode("break");
});

// Page load hote hi time dikhao
updateDisplay();
