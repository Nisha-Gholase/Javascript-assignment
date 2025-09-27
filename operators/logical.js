let age = 25;
let hasID = true;

// AND operator
if (age >= 18 && hasID) {
  console.log("You can enter the club.");
} else {
  console.log("Access denied.");
}

// OR operator
let isMember = false;
let hasCoupon = true;

if (isMember || hasCoupon) {
  console.log("You get a discount!");
} else {
  console.log("No discount for you.");
}

// NOT operator
let isLoggedIn = false;

if (!isLoggedIn) {
  console.log("Please log in first.");
}
