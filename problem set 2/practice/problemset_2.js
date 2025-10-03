// Item constructor function
function Item(name, stock, price) {
  this.name = name;     // Set item name
  this.stock = stock;   // Set item stock
  this.price = price;   // Set item price
}

// Cart object
let cart = {
  items: [], // Array to hold items added to the cart

  // Add an item to the cart
  addItem: function(item, quantity) {
    if (quantity > item.stock) {
      return "Sorry, not enough stock for " + item.name; // Check stock availability
    }

    item.stock = item.stock - quantity; // Reduce item stock

    let cartItem = {
      name: item.name,       // Item name
      quantity: quantity,    // Quantity added
      price: item.price      // Item price
    };

    this.items.push(cartItem); // Add item to cart

    return quantity + " " + item.name + "(s) added to cart."; // Confirmation message
  },

  // Checkout and generate summary
  checkout: function() {
    let total = 0; // Total cost
    let report = "Checkout Summary:\n"; // Start report

    for (let i = 0; i < this.items.length; i++) {
      let item = this.items[i]; // Get item
      let itemTotal = item.quantity * item.price; // Calculate item total
      report += "- " + item.name + ": " + item.quantity + " x ₱" + item.price + " = ₱" + itemTotal + "\n"; // Add to report
      total += itemTotal; // Add to total
    }

    let tax = total * 0.12; // Calculate tax
    let finalTotal = total + tax; // Add tax to total

    if (finalTotal > 5000) {
      let discount = finalTotal * 0.10; // Calculate discount
      finalTotal = finalTotal - discount; // Apply discount
      report += "Discount applied: ₱" + discount.toFixed(2) + "\n"; // Add discount to report
    }

    report += "Tax (12%): ₱" + tax.toFixed(2) + "\n"; // Add tax to report
    report += "Total: ₱" + finalTotal.toFixed(2); // Add final total to report

    return report; // Return report
  }
}

// Create items
let laptop = new Item("Laptop", 5, 30000); // Laptop item
let mouse = new Item("Mouse", 10, 500);    // Mouse item

// Add items to cart
console.log(cart.addItem(laptop, 1)); // Add 1 laptop
console.log(cart.addItem(mouse, 2));  // Add 2 mice
console.log(cart.addItem(mouse, 20)); // Try to add 20 mice (should fail)

// Checkout and print summary
console.log(cart.checkout()); // Print checkout report
