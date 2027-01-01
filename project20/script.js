const form = document.getElementById("transactionForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expensesDisplay = document.getElementById("expenses");
const transactionList = document.getElementById("transactionList");
const filterType = document.getElementById("filterType");
const message = document.getElementById("message");

// Aaj ki date default set karo
dateInput.value = new Date().toLocaleDateString("en-CA");

// Browser se saved transactions load karo
function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem("financeData"));

    if (!Array.isArray(saved)) return [];

    return saved.filter(function (item) {
      return (
        item &&
        typeof item.title === "string" &&
        item.title.trim() !== "" &&
        Number.isFinite(item.amount) &&
        item.amount > 0 &&
        ["income", "expense"].includes(item.type) &&
        typeof item.category === "string" &&
        typeof item.date === "string"
      );
    });
  } catch (error) {
    return [];
  }
}

let transactions = loadTransactions();

// Rupees format karne ka function
function formatMoney(amount) {
  return (
    "₹" +
    amount.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })
  );
}

// Transactions browser mein save karo
function saveTransactions() {
  localStorage.setItem("financeData", JSON.stringify(transactions));
}

// Naya transaction add karo
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;

  if (!title || !Number.isFinite(amount) || amount <= 0 || !date) {
    message.innerText = "Please enter valid transaction details.";
    return;
  }

  const transaction = {
    id: Date.now(),
    title: title,
    amount: amount,
    type: typeInput.value,
    category: categoryInput.value,
    date: date,
  };

  transactions.push(transaction);

  saveTransactions();
  renderDashboard();

  form.reset();
  dateInput.value = new Date().toLocaleDateString("en-CA");
  message.innerText = "Transaction added successfully!";
});

// Summary aur transaction list update karo
function renderDashboard() {
  const totalIncome = transactions
    .filter(function (item) {
      return item.type === "income";
    })
    .reduce(function (total, item) {
      return total + item.amount;
    }, 0);

  const totalExpenses = transactions
    .filter(function (item) {
      return item.type === "expense";
    })
    .reduce(function (total, item) {
      return total + item.amount;
    }, 0);

  const balance = totalIncome - totalExpenses;

  balanceDisplay.innerText = formatMoney(balance);
  incomeDisplay.innerText = formatMoney(totalIncome);
  expensesDisplay.innerText = formatMoney(totalExpenses);

  renderTransactions();
}

// Filter ke according list show karo
function renderTransactions() {
  const selectedType = filterType.value;

  const filtered = transactions
    .filter(function (item) {
      return selectedType === "all" || item.type === selectedType;
    })
    .slice()
    .sort(function (a, b) {
      return b.date.localeCompare(a.date);
    });

  transactionList.innerHTML = "";

  if (filtered.length === 0) {
    transactionList.innerHTML = '<p class="empty">No transactions to show.</p>';
    return;
  }

  filtered.forEach(function (item) {
    const row = document.createElement("article");
    row.className = "transaction";

    const details = document.createElement("div");

    const title = document.createElement("h3");
    title.innerText = item.title;

    const description = document.createElement("p");
    description.innerText = item.category + " • " + item.date;

    details.appendChild(title);
    details.appendChild(description);

    const right = document.createElement("div");
    right.className = "transaction-right";

    const amount = document.createElement("span");
    amount.className = "money " + item.type;

    amount.innerText =
      (item.type === "income" ? "+ " : "- ") + formatMoney(item.amount);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.innerText = "Delete";
    deleteButton.dataset.id = item.id;

    right.appendChild(amount);
    right.appendChild(deleteButton);

    row.appendChild(details);
    row.appendChild(right);

    transactionList.appendChild(row);
  });
}

// Delete button ke clicks handle karo
transactionList.addEventListener("click", function (event) {
  const button = event.target.closest("[data-id]");

  if (!button) return;

  const id = Number(button.dataset.id);

  transactions = transactions.filter(function (item) {
    return item.id !== id;
  });

  saveTransactions();
  renderDashboard();

  message.innerText = "Transaction deleted.";
});

filterType.addEventListener("change", renderTransactions);

// Page open hote hi dashboard render karo
renderDashboard();
