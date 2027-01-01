let noteForm = document.getElementById("noteForm");
let titleInput = document.getElementById("title");
let contentInput = document.getElementById("content");
let searchInput = document.getElementById("search");
let notesList = document.getElementById("notesList");
let message = document.getElementById("message");

let notes = [];

try {
  notes = JSON.parse(localStorage.getItem("myNotes")) || [];
} catch (error) {
  notes = [];
}

// Add a new note
noteForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let title = titleInput.value.trim();
  let content = contentInput.value.trim();

  if (title === "" || content === "") {
    message.innerText = "Please fill in both fields.";
    return;
  }

  let note = {
    id: Date.now(),
    title: title,
    content: content,
    date: new Date().toLocaleDateString(),
  };

  notes.push(note);

  saveNotes();
  displayNotes(searchInput.value);

  noteForm.reset();
  message.innerText = "Note saved successfully!";
});

// Save notes in browser
function saveNotes() {
  localStorage.setItem("myNotes", JSON.stringify(notes));
}

// Display notes and search results
function displayNotes(searchText = "") {
  notesList.innerHTML = "";

  let filteredNotes = notes.filter(function (note) {
    return (
      note.title.toLowerCase().includes(searchText.toLowerCase()) ||
      note.content.toLowerCase().includes(searchText.toLowerCase())
    );
  });

  if (filteredNotes.length === 0) {
    let emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-message";
    emptyMessage.innerText = searchText
      ? "No matching notes found."
      : "No notes yet. Create your first note!";
    notesList.appendChild(emptyMessage);
    return;
  }

  filteredNotes.forEach(function (note) {
    let card = document.createElement("article");
    card.className = "note";

    let heading = document.createElement("h3");
    heading.innerText = note.title;

    let date = document.createElement("small");
    date.innerText = note.date;

    let paragraph = document.createElement("p");
    paragraph.innerText = note.content;

    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function () {
      deleteNote(note.id);
    });

    card.appendChild(heading);
    card.appendChild(date);
    card.appendChild(paragraph);
    card.appendChild(deleteButton);

    notesList.appendChild(card);
  });
}

// Delete a note
function deleteNote(id) {
  notes = notes.filter(function (note) {
    return note.id !== id;
  });

  saveNotes();
  displayNotes(searchInput.value);
  message.innerText = "Note deleted.";
}

// Search while typing
searchInput.addEventListener("input", function () {
  displayNotes(searchInput.value);
});

// Show saved notes when page opens
displayNotes();
