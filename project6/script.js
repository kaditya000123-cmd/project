let transactionForm = document.getElementById("transactionForm");

let titleInput = document.getElementById("title");
let amountInput = document.getElementById("amount");
let typeInput = document.getElementById("type");

let balanceDisplay = document.getElementById("balance");
let incomeDisplay = document.getElementById("income");
let expenseDisplay = document.getElementById("expense");

let transactionList = document.getElementById("transactionList");

let transactions = [];

transactionForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let title = titleInput.value.trim();
  let amount = Number(amountInput.value);
  let type = typeInput.value;

  if (title === "" || !Number.isFinite(amount) || amount <= 0) {
    alert("Please enter a valid name and amount.");
    return;
  }

  let transaction = {
    id: Date.now(),
    title: title,
    amount: amount,
    type: type,
  };

  transactions.push(transaction);

  updateDisplay();

  transactionForm.reset();
});

function updateDisplay() {
  let income = 0;
  let expense = 0;

  transactionList.innerHTML = "";

  transactions.forEach(function (transaction) {
    if (transaction.type === "income") {
      income += transaction.amount;
    } else {
      expense += transaction.amount;
    }

    let li = document.createElement("li");
    let details = document.createElement("span");
    let deleteButton = document.createElement("button");

    details.innerText =
      transaction.title + " - ₹" + transaction.amount.toFixed(2);

    deleteButton.innerText = "Delete";

    deleteButton.addEventListener("click", function () {
      transactions = transactions.filter(function (item) {
        return item.id !== transaction.id;
      });

      updateDisplay();
    });

    li.appendChild(details);
    li.appendChild(deleteButton);
    transactionList.appendChild(li);
  });

  balanceDisplay.innerText = "₹" + (income - expense).toFixed(2);
  incomeDisplay.innerText = "₹" + income.toFixed(2);
  expenseDisplay.innerText = "₹" + expense.toFixed(2);
}
