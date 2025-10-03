let records = []; // Array to store item records

// Handle form submission
document.getElementById("recordForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent page reload
  const itemName = document.getElementById("itemName").value; // Get item name
  const stock = parseInt(document.getElementById("stock").value); // Get stock as number
  const category = document.getElementById("category").value; // Get category

  records.push({ itemName, stock, category }); // Add record to array
  displayRecords(); // Refresh displayed list
  this.reset(); // Reset form fields
});

// Render the records in the table
function displayRecords(data = records) {
  console.clear(); // Clear console output
  console.table(data); // Log records in table format (dev use)

  const list = document.getElementById("recordList"); // Get table body
  list.innerHTML = ""; // Clear existing rows

  data.forEach((r, index) => {
    const row = document.createElement("tr"); // Create table row
    row.innerHTML = `
      <td>${r.itemName}</td>
      <td>${r.stock}</td>
      <td>${r.category}</td>
      <td>
        <button onclick="updateRecord('${r.itemName}')">Update</button>
        <button onclick="deleteRecord('${r.itemName}')">Delete</button>
      </td>
    `;
    list.appendChild(row); // Add row to table
  });
}

// Update stock of a record by item name
function updateRecord(itemName) {
  const newStock = prompt(`Enter new stock for ${itemName}:`); // Ask for new stock
  const record = records.find(r => r.itemName === itemName); // Find record by name
  if (record && newStock !== null) {
    record.stock = parseInt(newStock); // Update stock
    displayRecords(); // Refresh list
  }
}

// Delete a record by item name
function deleteRecord(itemName) {
  if (confirm(`Delete ${itemName}?`)) {
    records = records.filter(r => r.itemName !== itemName); // Remove from array
    displayRecords(); // Refresh list
  }
}

// Search records by item name
function searchRecords() {
  const keyword = document.getElementById("searchInput").value.toLowerCase(); // Get search input
  const results = records.filter(r => r.itemName.toLowerCase().includes(keyword)); // Match items
  displayRecords(results); // Show results
}

// Filter records with stock below threshold
function filterLowStock(threshold = 10) {
  const filtered = records.filter(r => r.stock < threshold); // Filter low stock
  displayRecords(filtered); // Show filtered list
}

// Sort records by stock then by name
function sortRecords() {
  records.sort((a, b) => a.stock - b.stock); // Sort by stock (ascending)
  records.sort((a, b) => a.itemName.localeCompare(b.itemName)); // Then by name
  displayRecords(); // Refresh list
}
