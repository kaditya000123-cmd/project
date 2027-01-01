let input = document.getElementById("taskInput");

let addButton = document.getElementById("addBtn");

let taskList = document.getElementById("taskList");

addButton.addEventListener("click", function () {
  // Get input value
  let task = input.value;

  // Check if input is empty
  if (task === "") {
    alert("Please enter a task");
    return;
  }

  // Create li
  let li = document.createElement("li");

  // Add task text
  li.innerText = task;

  // Create delete button
  let deleteButton = document.createElement("button");

  deleteButton.innerText = "Delete";

  deleteButton.classList.add("delete-btn");

  // Delete task
  deleteButton.addEventListener("click", function () {
    li.remove();
  });

  // Add delete button to li
  li.appendChild(deleteButton);

  // Add li to ul
  taskList.appendChild(li);

  // Clear input
  input.value = "";
});
