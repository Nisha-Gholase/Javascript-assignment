function calculateDiscount(totalAmount) {
  let discount = 0;

  if (totalAmount >= 500) {
    discount = 0.2; // 20% discount
  } else if (totalAmount >= 200) {
    discount = 0.1; // 10% discount
  } else if (totalAmount >= 100) {
    discount = 0.05; // 5% discount
  } else {
    discount = 0; // no discount
  }

  let discountAmount = totalAmount * discount;
  let finalPrice = totalAmount - discountAmount;

  console.log("Original Price: $" + totalAmount.toFixed(2));
  console.log("Discount: $" + discountAmount.toFixed(2));
  console.log("Final Price: $" + finalPrice.toFixed(2));
}


calculateDiscount(600);  // 20% discount
calculateDiscount(250);  // 10% discount
calculateDiscount(80);   // No discount
