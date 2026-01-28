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

const container = document.querySelector("#library");

function renderLibrary() {
    container.textContent = "";

    for (const book of myLibrary) {
        console.log(book); // first verify loop works

        const card = document.createElement("div");
        card.classList.add("book-card");
        card.dataset.id = book.id;
        card.textContent = `${book.title} by ${book.author}`;

        container.appendChild(card);
  }
}

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
addBookToLibrary("Atomic Habits", "James Clear", 320, true);

renderLibrary();