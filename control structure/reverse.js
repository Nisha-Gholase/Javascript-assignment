// Take input from user
let num = parseInt(prompt("Enter a number to reverse:"));
let originalNum = num; // Keep a copy for display

let reversed = 0;

// Reverse the number using a while loop
while (num !== 0) {
    let digit = num % 10;           // Get last digit
    reversed = reversed * 10 + digit; // Append digit to reversed
    num = Math.floor(num / 10);       // Remove last digit
}

// Output the result
console.log(`Reversed number of ${originalNum} is ${reversed}`);
