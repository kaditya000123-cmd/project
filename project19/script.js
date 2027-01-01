const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");

const columns = {
  todo: document.getElementById("todo"),
  progress: document.getElementById("progress"),
  done: document.getElementById("done"),
};

const countElements = {
  todo: document.getElementById("todoCount"),
  progress: document.getElementById("progressCount"),
  done: document.getElementById("doneCount"),
};

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem("kanbanTasks"));

    if (!Array.isArray(saved)) return [];

    return saved.filter(function (task) {
      return (
        task &&
        Number.isInteger(task.id) &&
        typeof task.title === "string" &&
        ["Low", "Medium", "High"].includes(task.priority) &&
        ["todo", "progress", "done"].includes(task.status)
      );
    });
  } catch (error) {
    return [];
  }
}

let tasks = loadTasks();

function saveTasks() {
  localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
}

function addTask(title, priority) {
  const task = {
    id: Date.now(),
    title: title,
    priority: priority,
    status: "todo",
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });

  saveTasks();
  renderTasks();
}

function moveTask(id, newStatus) {
  const task = tasks.find(function (task) {
    return task.id === id;
  });

  if (!task) return;

  task.status = newStatus;

  saveTasks();
  renderTasks();
}

function renderTasks() {
  Object.values(columns).forEach(function (column) {
    column.innerHTML = "";
  });

  const searchText = searchInput.value.toLowerCase().trim();

  const visibleTasks = tasks.filter(function (task) {
    return task.title.toLowerCase().includes(searchText);
  });

  Object.keys(columns).forEach(function (status) {
    const statusTasks = visibleTasks.filter(function (task) {
      return task.status === status;
    });

    countElements[status].innerText = statusTasks.length;

    if (statusTasks.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.innerText = "No tasks here";
      columns[status].appendChild(empty);
    }

    statusTasks.forEach(function (task) {
      const card = document.createElement("article");
      card.className = "task-card";
      card.draggable = true;
      card.dataset.id = task.id;

      const title = document.createElement("h4");
      title.innerText = task.title;

      const priority = document.createElement("span");
      priority.className = "priority " + task.priority;
      priority.innerText = task.priority + " Priority";

      const actions = document.createElement("div");
      actions.className = "task-actions";

      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-btn";
      deleteButton.dataset.delete = task.id;
      deleteButton.innerText = "Delete";

      actions.appendChild(deleteButton);
      card.appendChild(title);
      card.appendChild(priority);
      card.appendChild(actions);

      columns[status].appendChild(card);
    });
  });
}

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = taskInput.value.trim();

  if (title === "") {
    message.innerText = "Please enter a task.";
    return;
  }

  addTask(title, priorityInput.value);

  taskInput.value = "";
  message.innerText = "Task added successfully!";
  taskInput.focus();
});

searchInput.addEventListener("input", renderTasks);

// Event delegation for delete buttons
document.addEventListener("click", function (event) {
  const button = event.target.closest("[data-delete]");

  if (!button) return;

  deleteTask(Number(button.dataset.delete));
});

// Drag starts
document.addEventListener("dragstart", function (event) {
  const card = event.target.closest(".task-card");

  if (!card) return;

  event.dataTransfer.setData("text/plain", card.dataset.id);
});

// Allow cards to be dropped into a column
Object.values(columns).forEach(function (column) {
  column.addEventListener("dragover", function (event) {
    event.preventDefault();
    column.classList.add("drag-over");
  });

  column.addEventListener("dragleave", function () {
    column.classList.remove("drag-over");
  });

  column.addEventListener("drop", function (event) {
    event.preventDefault();
    column.classList.remove("drag-over");

    const id = Number(event.dataTransfer.getData("text/plain"));
    const newStatus = column.dataset.status;

    moveTask(id, newStatus);
  });
});

renderTasks();
