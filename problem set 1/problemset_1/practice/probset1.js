let records = []; // Step 1: Empty array

function addRecords() {
  // Step 2: Get values from form
  let itemName = document.getElementById("itemName").value;
  let stock = document.getElementById("stock").value;
  let category = document.getElementById("category").value;

  // Step 3: Add to array
  let newRecords = {
    itemName: itemName,
    stock: parseInt(stock),
    category: category
  };
  records.push(newRecords);
  // Steo 4: 
  // Step 5: Show in console and on page
  console.log(records);
  showRecords();
}

function showRecords() {
  let list = document.getElementById("records");
  list.innerHTML = ""; // Clear old list

  for (let i = 0; i < records.length; i++) {
    let item = document.createElement("li");
    item.textContent = records[i].itemName + " " + records[i].category + " (" + records[i].stock + ")";
    list.appendChild(item);
  }
}
