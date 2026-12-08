const myLibrary = [];

const table = document.querySelector("#books-table");
const newBook = document.querySelector(".new-book");
const dialog = document.querySelector("#dialog");
const submitForm = document.querySelector("#submit");

function Book(id, title, author, pages, read) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;

    this.info = function () {
        return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not read yet"}`;
    }
}

function addBookToLibrary(title, author, pages, read) {
    let id = crypto.randomUUID();

    let newBook = new Book(id, title, author, pages, read);

    myLibrary.push(newBook);
}

function removeBookFromLibrary(id) {
    const bookIndex = myLibrary.findIndex(book => book.id === id);

    if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
    }

    displayBooks();
}

function displayBooks() {
    table.innerHTML = "";
    
    for (const book of myLibrary) {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = book.title;

        const authorCell = document.createElement("td");
        authorCell.textContent = book.author;

        const pagesCell = document.createElement("td");
        pagesCell.textContent = book.pages;

        const statusCell = document.createElement("td");
        statusCell.textContent = book.read ? "Read" : "Not Read Yet";

        const actionsCell = document.createElement("td");

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.classList.add("remove-book");

        removeButton.dataset.id = book.id;

        actionsCell.appendChild(removeButton);

        row.appendChild(titleCell);
        row.appendChild(authorCell);
        row.appendChild(pagesCell);
        row.appendChild(statusCell);
        row.appendChild(actionsCell);

        table.appendChild(row);
    }
}

newBook.addEventListener("click", () => {
    dialog.showModal();
});

submitForm.addEventListener("click", (event) => {
    event.preventDefault();

    const author = document.querySelector("#author").value;
    const title = document.querySelector("#title").value;
    const pages = Number(document.querySelector("#pages").value);
    const read = document.querySelector("#status").checked;

    addBookToLibrary(title, author, pages, read);

    displayBooks();

    dialog.close();
});

table.addEventListener("click", (event) => {
    if(!event.target.classList.contains("remove-book")) {
        return;
    }

    removeBookFromLibrary(event.target.dataset.id);
});