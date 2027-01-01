let display = document.getElementById("display");
function addValue(value) {
  display.value += value;
}
function clearDisplay() {
  display.value = "";
}
function deleteLast() {
  display.value = display.value.slice(0, -1);
}
function calculate() {
  try {
    if (display.value.trim() === "") {
      return;
    }
    let result = Function('"use strict"; return (' + display.value + ")")();
    if (typeof result !== "number" || !Number.isFinite(result)) {
      display.value = "Error";
      return;
    }
    display.value = result;
  } catch {
    display.value = "Error";
  }
}
