const myLibrary = [];

function Book(title, author, pages, read) {
  if (!new.target) throw Error("Use new");
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.toggleRead = function () {
  this.read = !this.read;
  return this.read;
};


function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  return book; 
}

function removeBook(id) {
    const indexToRemove = myLibrary.findIndex(book => book.id === id);
    if (indexToRemove === -1) return; // not found, do nothing
    myLibrary.splice(indexToRemove, 1);
    renderLibrary()
}


const container = document.querySelector("#library");

function renderLibrary() {
  container.textContent = "";

  for (const book of myLibrary) {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.dataset.id = book.id;

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;

    const pages = document.createElement("p");
    pages.textContent = `Pages: ${book.pages}`;

    const status = document.createElement("p");
    status.textContent = book.read ? "Status: Read ✅" : "Status: Not read yet ⏳";

    const actions = document.createElement("div");
    actions.classList.add("actions");

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.classList.add("toggle-read");
    toggleBtn.textContent = "Toggle Read";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.classList.add("remove-book");
    removeBtn.textContent = "Remove";

    actions.append(toggleBtn, removeBtn);
    card.append(title, author, pages, status, actions);
    container.appendChild(card);
  }
}

container.addEventListener("click", (e) => {
  const removeBtn = e.target.closest(".remove-book");
  if (!removeBtn) return;

  const card = removeBtn.closest(".book-card");
  if (!card) return;

  const id = card.dataset.id;
  removeBook(id);
});

container.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest(".toggle-read");
    if (!toggleBtn) return;

    const card = toggleBtn.closest(".book-card");
    if (!card) return;

    const id = card.dataset.id;              
    const book = myLibrary.find(b => b.id === id);
    if (!book) return;

    book.toggleRead();
    renderLibrary();
});

const newBookBtn = document.querySelector("#new-book-btn");
const bookDialog = document.querySelector("#book-dialog");
const bookForm = document.querySelector("#book-form");
const cancelBtn = document.querySelector("#cancel-btn");

newBookBtn.addEventListener("click", () => {
  bookForm.reset();        
  bookDialog.showModal();  
});

cancelBtn.addEventListener("click", () => {
  bookDialog.close();      
});

bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(bookForm);

  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const pages = Number(formData.get("pages"));
  const read = formData.get("read") === "on";

  // basic validation
  if (!title || !author || !Number.isFinite(pages) || pages <= 0) {
    alert("Please enter a valid title, author, and pages.");
    return;
  }

  addBookToLibrary(title, author, pages, read);
  renderLibrary();

  bookDialog.close();
  bookForm.reset();
});

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
addBookToLibrary("Atomic Habits", "James Clear", 320, true);

renderLibrary();
