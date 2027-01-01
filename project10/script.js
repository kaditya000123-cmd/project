let passwordInput = document.getElementById("password");
let generateBtn = document.getElementById("generateBtn");
let copyBtn = document.getElementById("copyBtn");
let message = document.getElementById("message");

let lengthInput = document.getElementById("length");
let lengthValue = document.getElementById("lengthValue");

let uppercase = document.getElementById("uppercase");
let lowercase = document.getElementById("lowercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");

lengthInput.addEventListener("input", function () {
  lengthValue.innerText = lengthInput.value;
});

generateBtn.addEventListener("click", function () {
  let characters = "";

  if (uppercase.checked) {
    characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  }

  if (lowercase.checked) {
    characters += "abcdefghijklmnopqrstuvwxyz";
  }

  if (numbers.checked) {
    characters += "0123456789";
  }

  if (symbols.checked) {
    characters += "!@#$%^&*()_+-=";
  }

  if (characters === "") {
    passwordInput.value = "";
    message.innerText = "Please select at least one option.";
    return;
  }

  let password = "";
  let passwordLength = Number(lengthInput.value);

  for (let i = 0; i < passwordLength; i++) {
    let randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  passwordInput.value = password;
  message.innerText = "Password generated successfully!";
});

copyBtn.addEventListener("click", async function () {
  let password = passwordInput.value;

  if (password === "") {
    message.innerText = "First generate a password.";
    return;
  }

  try {
    await navigator.clipboard.writeText(password);
    message.innerText = "Password copied successfully!";
  } catch (error) {
    message.innerText = "Copy failed. Please copy the password manually.";
  }
});
