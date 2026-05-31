// 1. Define the shopping cart with sample products (Price and Quantity)
const shoppingCart = [
    { name: "Wireless Mouse", price: 25, quantity: 2 },
    { name: "Mechanical Keyboard", price: 80, quantity: 1 },
    { name: "Gaming Headset", price: 60, quantity: 2 },
    { name: "USB-C Cable", price: 15, quantity: 3 }
];

// 2. Function to calculate the total cart value, apply discounts, and print the bill
function generateFinalBill(cart) {
    let totalCartValue = 0;

    console.log("=== SHOPPING CART SUMMARY ===");
    
    // Calculate total cost for each item and sum them up
    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];
        let itemTotal = item.price * item.quantity;
        totalCartValue += itemTotal;
        console.log(`${item.name} | Qty: ${item.quantity} | Price: $${item.price} | Total: $${itemTotal}`);
    }

    // 3. Determine discount rate based on total purchase amount
    let discountRate = 0;
    
    if (totalCartValue >= 300) {
        discountRate = 0.15; // 15% discount for purchases of $300 or more
    } else if (totalCartValue >= 150) {
        discountRate = 0.10; // 10% discount for purchases of $150 or more
    } else if (totalCartValue >= 50) {
        discountRate = 0.05; // 5% discount for purchases of $50 or more
    } else {
        discountRate = 0; // No discount for purchases under $50
    }

    // 4. Calculate final values
    let discountAmount = totalCartValue * discountRate;
    let finalPayableAmount = totalCartValue - discountAmount;

    // 5. Display the final bill clearly
    console.log("\n==============================");
    console.log(`Subtotal: $${totalCartValue.toFixed(2)}`);
    console.log(`Discount Applied: ${discountRate * 100}% (-$${discountAmount.toFixed(2)})`);
    console.log("------------------------------");
    console.log(`Total Payable Amount: $${finalPayableAmount.toFixed(2)}`);
    console.log("==============================");
}

// 6. Execute the function to display the output