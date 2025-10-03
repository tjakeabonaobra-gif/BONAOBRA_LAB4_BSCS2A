 let books = [];

  function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const stock = parseInt(document.getElementById("stock").value);

    if (!title || !author || isNaN(stock)) {
      alert("Please fill out all fields.");
      return;
    }

    books.push({ title, author, stock });
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("stock").value = "";

    showBooks();
  }

  function showBooks(filteredBooks = books) {
    const list = document.getElementById("bookList");
    list.innerHTML = "";

    filteredBooks.forEach((book, index) => {
      const div = document.createElement("div");
      div.className = "book";
      if (book.stock === 0) div.classList.add("highlight");

      div.innerHTML = `
        <strong>${book.title}</strong> by ${book.author}<br>
        Stock: ${book.stock}<br>
        <button onclick="deleteBook(${index})">Delete</button>
      `;
      list.appendChild(div);
    });
  }

  function deleteBook(index) {
    if (confirm("Delete this book?")) {
      books.splice(index, 1);
      showBooks();
    }
  }

  function searchBooks() {
    const keyword = document.getElementById("search").value.toLowerCase();
    const filtered = books.filter(book =>
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword)
    );
    showBooks(filtered);
  }
