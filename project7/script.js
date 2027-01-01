// 1. HTML elements ko select karna
let titleInput = document.getElementById("noteTitle");
let contentInput = document.getElementById("noteContent");
let searchInput = document.getElementById("searchInput");

let saveBtn = document.getElementById("saveBtn");
let cancelBtn = document.getElementById("cancelBtn");

let notesContainer = document.getElementById("notesContainer");
let emptyMessage = document.getElementById("emptyMessage");

// 2. Purane notes load karna
let notes = JSON.parse(localStorage.getItem("myNotes")) || [];

// 3. Edit mode ke liye variable
let editingId = null;

// 4. Notes ko browser mein save karna
function saveToStorage() {
  localStorage.setItem("myNotes", JSON.stringify(notes));
}

// 5. Note add ya update karna
saveBtn.addEventListener("click", function () {
  let title = titleInput.value.trim();
  let content = contentInput.value.trim();

  if (title === "" || content === "") {
    alert("Please enter both title and note!");
    return;
  }

  if (editingId !== null) {
    notes = notes.map(function (note) {
      if (note.id === editingId) {
        return {
          ...note,
          title: title,
          content: content,
        };
      }

      return note;
    });
  } else {
    let newNote = {
      id: Date.now(),
      title: title,
      content: content,
      date: new Date().toLocaleString(),
    };

    notes.unshift(newNote);
  }

  saveToStorage();
  renderNotes();
  clearForm();
});

// 6. Form ko clear karna
function clearForm() {
  titleInput.value = "";
  contentInput.value = "";

  editingId = null;

  saveBtn.innerText = "Add Note";
  cancelBtn.hidden = true;
}

// 7. Notes ko screen par dikhana
function renderNotes() {
  notesContainer.innerHTML = "";

  let searchText = searchInput.value.trim().toLowerCase();

  let filteredNotes = notes.filter(function (note) {
    return (
      note.title.toLowerCase().includes(searchText) ||
      note.content.toLowerCase().includes(searchText)
    );
  });

  emptyMessage.innerText = searchText
    ? "No matching notes found."
    : "No notes yet. Add your first note!";

  emptyMessage.hidden = filteredNotes.length !== 0;

  filteredNotes.forEach(function (note) {
    let card = document.createElement("div");
    card.className = "note-card";

    let heading = document.createElement("h3");
    heading.innerText = note.title;

    let paragraph = document.createElement("p");
    paragraph.innerText = note.content;

    let date = document.createElement("small");
    date.className = "note-date";
    date.innerText = note.date;

    let actions = document.createElement("div");
    actions.className = "note-actions";

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "edit-btn";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    // Edit button ka kaam
    editBtn.addEventListener("click", function () {
      titleInput.value = note.title;
      contentInput.value = note.content;

      editingId = note.id;

      saveBtn.innerText = "Update Note";
      cancelBtn.hidden = false;

      titleInput.focus();
    });

    // Delete button ka kaam
    deleteBtn.addEventListener("click", function () {
      let confirmDelete = confirm("Delete this note?");

      if (!confirmDelete) {
        return;
      }

      notes = notes.filter(function (item) {
        return item.id !== note.id;
      });

      saveToStorage();
      renderNotes();

      if (editingId === note.id) {
        clearForm();
      }
    });

    // Elements ko jodna
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    card.appendChild(heading);
    card.appendChild(paragraph);
    card.appendChild(date);
    card.appendChild(actions);

    notesContainer.appendChild(card);
  });
}

// 8. Search karte hi notes filter karna
searchInput.addEventListener("input", function () {
  renderNotes();
});

// 9. Cancel Edit button
cancelBtn.addEventListener("click", function () {
  clearForm();
});

// 10. Page khulte hi saved notes dikhana
renderNotes();
