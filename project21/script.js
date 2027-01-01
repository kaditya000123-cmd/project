const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");
const sendBtn = document.getElementById("sendBtn");

const newChatBtn = document.getElementById("newChatBtn");
const clearBtn = document.getElementById("clearBtn");
const historyList = document.getElementById("historyList");
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector(".sidebar");

let chats = [];
let activeChatId = null;
let nextChatId = 1;

// Nayi chat create karo
function createChat() {
  const chat = {
    id: nextChatId++,
    title: "New Chat",
    messages: [],
  };

  chats.unshift(chat);
  activeChatId = chat.id;

  renderHistory();
  renderMessages();
}

// Current chat find karo
function getActiveChat() {
  return chats.find(function (chat) {
    return chat.id === activeChatId;
  });
}

// Message ko screen par add karo
function addMessage(role, text) {
  const row = document.createElement("div");
  row.className = "message-row";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.innerText = role === "user" ? "U" : "✦";

  const content = document.createElement("div");
  content.className = "message-content";

  const name = document.createElement("div");
  name.className = "message-name";
  name.innerText = role === "user" ? "You" : "Nova AI";

  const body = document.createElement("div");
  body.innerText = text;

  content.appendChild(name);
  content.appendChild(body);

  row.appendChild(avatar);
  row.appendChild(content);

  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

// Messages dobara render karo
function renderMessages() {
  messages.innerHTML = "";

  const chat = getActiveChat();

  if (!chat || chat.messages.length === 0) {
    const welcome = document.createElement("div");
    welcome.className = "welcome";

    const heading = document.createElement("h1");
    heading.innerText = "How can I help you?";

    const description = document.createElement("p");
    description.innerText = "Ask a question to get started.";

    welcome.appendChild(heading);
    welcome.appendChild(description);
    messages.appendChild(welcome);
    return;
  }

  chat.messages.forEach(function (message) {
    addMessage(message.role, message.text);
  });
}

// Chat list render karo
function renderHistory() {
  historyList.innerHTML = "";

  chats.forEach(function (chat) {
    const button = document.createElement("button");
    button.className = "history-item";

    if (chat.id === activeChatId) {
      button.classList.add("active");
    }

    button.innerText = chat.title;
    button.dataset.chatId = chat.id;

    historyList.appendChild(button);
  });
}

// Demo AI response
function getDemoReply(text) {
  const lowerText = text.toLowerCase();

  if (lowerText.includes("javascript")) {
    return "JavaScript ek programming language hai jo websites ko interactive banati hai. Tum ise variables, functions aur events se seekhna shuru kar sakte ho.";
  }

  if (lowerText.includes("project")) {
    return "Ek achha project idea hai: Expense Tracker. Ismein arrays, objects, forms aur localStorage practice kar sakte ho.";
  }

  if (lowerText.includes("hello") || lowerText.includes("hi")) {
    return "Hello! 👋 Main Nova ka demo assistant hoon. Abhi main fixed demo replies deta hoon.";
  }

  return (
    "Tumne kaha: " +
    text +
    "\n\nYe demo response hai. Real AI response ke liye humein backend aur AI API connect karni hogi."
  );
}

// Message send karo
chatForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = userInput.value.trim();

  if (text === "") return;

  const chat = getActiveChat();

  if (!chat) return;

  chat.messages.push({
    role: "user",
    text: text,
  });

  if (chat.title === "New Chat") {
    chat.title = text.slice(0, 25);
  }

  const reply = getDemoReply(text);

  chat.messages.push({
    role: "assistant",
    text: reply,
  });

  userInput.value = "";

  renderHistory();
  renderMessages();
});

// New chat button
newChatBtn.addEventListener("click", function () {
  createChat();
  sidebar.classList.remove("open");
});

// Clear current chat
clearBtn.addEventListener("click", function () {
  const chat = getActiveChat();

  if (!chat) return;

  chat.messages = [];
  chat.title = "New Chat";

  renderHistory();
  renderMessages();
});

// Chat history click
historyList.addEventListener("click", function (event) {
  const button = event.target.closest("[data-chat-id]");

  if (!button) return;

  activeChatId = Number(button.dataset.chatId);

  renderHistory();
  renderMessages();
});

// Suggestion buttons
document.querySelectorAll(".suggestion").forEach(function (button) {
  button.addEventListener("click", function () {
    userInput.value = button.innerText;
    userInput.focus();
  });
});

// Mobile sidebar toggle
menuBtn.addEventListener("click", function () {
  sidebar.classList.toggle("open");
});

// Start with one empty chat
createChat();
