// 1. Product Calculator - Calculate item totals with discounts

function calculateProductTotal(price, quantity, discount = 0) {
    if (price <= 0 || quantity <= 0) {
        return "Invalid price or quantity!";
    }

    let subtotal = price * quantity;
    let discountAmount = subtotal * (discount / 100);
    let total = subtotal - discountAmount;

    return total;
}

// 2. Tax Calculator - Apply different tax rates based on location
function calculateTax(amount, location) {
    if (amount < 0) return "Invalid amount!";

    let taxRate;
    if (location === "Ogun") {
        taxRate = 0.08;
    } else if (location === "Lagos") {
        taxRate = 0.075;
    } else {
        taxRate = 0.05; // default tax
    }

    return amount * taxRate;
}

// 3. Shipping Calculator - based on weight and distance
function calculateShipping(weight, distance) {
    if (weight <= 0 || distance <= 0) {
        return "Invalid weight or distance!";
    }

    let costPerKg = 2;
    let costPerKm = 0.05;

    let total = weight * costPerKg + distance * costPerKm;
    return total;
}

// 4. Membership Discounts - Apply member benefits
function applyMembershipDiscount(amount, membershipType) {
    if (amount < 0) return "Invalid amount!";

    let discountRate = 0;

    if (membershipType === "Excellent") {
        discountRate = 0.2;
    } else if (membershipType === "Good") {
        discountRate = 0.1;
    } else {
        discountRate = 0; 
    }

    return amount - amount * discountRate;
}

// 5. Final Receipt Generator - Put it all together
function generateReceipt(
    price,
    quantity,
    discount,
    location,
    weight,
    distance,
    membershipType
) {
    let productTotal = calculateProductTotal(price, quantity, discount);
    if (typeof productTotal === "string") return productTotal;

    let afterMembership = applyMembershipDiscount(productTotal, membershipType);
    let tax = calculateTax(afterMembership, location);
    let shipping = calculateShipping(weight, distance);

    if (typeof tax === "string" || typeof shipping === "string") {
        return "Error calculating tax or shipping!";
    }

    let finalTotal = afterMembership + tax + shipping;

    return `
  Final Receipt
  Product Total: N${productTotal.toFixed(2)}
  After Membership: N${afterMembership.toFixed(2)}
  Tax (${location}): N${tax.toFixed(2)}
  Shipping: N${shipping.toFixed(2)}
  
  Final Total: N${finalTotal.toFixed(2)}
  
  `;
}

// Test Cases
console.log(generateReceipt(100, 2, 10, "Ogun", 5, 100, "Excellent"));

console.log(generateReceipt(50, 3, 0, "Lagos", 2, 50, "gOOD"));

console.log(generateReceipt(200, 1, 5, "Abeokuta", 10, 200, "Fair"));
