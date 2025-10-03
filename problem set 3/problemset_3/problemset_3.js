// Data & State
let books = []; // Array to store book objects
let ascending = true; // Sorting order flag
let tableView = true; // Toggle between table and card view

// DOM Elements
const titleInput = document.getElementById("title"); // Input field for book title
const authorInput = document.getElementById("author"); // Input field for book author
const stockInput = document.getElementById("stock"); // Input field for stock quantity
const list = document.getElementById("list"); // Container to display books
const summary = document.getElementById("summary"); // Element to show summary info
const searchInput = document.getElementById("search"); // Input field for searching books

// Add / Delete Books
function addBook() {
  const title = titleInput.value.trim(); // Get and trim title input
  const author = authorInput.value.trim(); // Get and trim author input
  const stock = parseInt(stockInput.value); // Parse stock input as number
  if (!title || !author || isNaN(stock)) { // Validate inputs
    alert("Please fill out all fields correctly."); return;
  }
  books.push({ title, author, stock }); // Add new book to array
  titleInput.value = ""; // Clear title input
  authorInput.value = ""; // Clear author input
  stockInput.value = ""; // Clear stock input
  renderList(); // Re-render the book list
}

function deleteBook(index) {
  if (confirm("Are you sure you want to delete this book?")) {
    books.splice(index, 1); // Remove book by index
    renderList(); // Re-render list after deletion
  }
}

// Render Functions
function renderList(filtered = books) {
  list.innerHTML = ""; // Clear current list
  tableView ? renderTable(filtered) : renderCards(filtered); // Render based on view mode
  updateSummary(filtered); // Update summary info
}

function renderTable(filtered) {
  const table = document.createElement("table"); // Create a table element
  table.innerHTML = `<tr><th>Title</th><th>Author</th><th>Stock</th><th>Action</th></tr>`;
  filtered.forEach((book, index) => {
    const row = document.createElement("tr");
    if (book.stock === 0) row.classList.add("highlight"); // Highlight if out of stock
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.stock}</td>
      <td><button onclick="deleteBook(${index})">Delete</button></td>
    `;
    table.appendChild(row); // Add row to table
  });
  list.appendChild(table); // Add table to list container
}

function renderCards(filtered) {
  filtered.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "card";
    if (book.stock === 0) card.classList.add("highlight"); // Highlight if out of stock
    card.innerHTML = `
      <strong>${book.title}</strong><br>
      Author: ${book.author}<br>
      Stock: ${book.stock}<br>
      <button onclick="deleteBook(${index})">Delete</button>
    `;
    list.appendChild(card); // Add card to list container
  });
}

function updateSummary(data) {
  const total = data.length; // Total number of books
  const zeroStock = data.filter(book => book.stock === 0).length; // Count out-of-stock
  summary.innerHTML = `<p>Total Books: ${total} | Out of Stock: ${zeroStock}</p>`;
}

// Utility / Controls
function filterBooks() {
  const filtered = books.filter(book => book.stock === 0); // Only books with 0 stock
  renderList(filtered); // Render filtered list
}

function sortBooks() {
  books.sort((a, b) => ascending
    ? a.stock - b.stock  // ascending by stock (least to most)
    : b.stock - a.stock  // descending by stock (most to least)
  );
  ascending = !ascending;  // Toggle the sorting order for next time
  renderList();            // Re-render the list after sorting
}

function resetView() {
  renderList(); // Reset to show all books
}

function searchBooks() {
  const keyword = searchInput.value.toLowerCase(); // Get search keyword
  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(keyword) ||
    book.author.toLowerCase().includes(keyword)
  );
  renderList(filtered); // Render matching results
}

function toggleView() {
  tableView = !tableView; // Toggle between table and card view
  renderList(); // Re-render list in new view mode
}
