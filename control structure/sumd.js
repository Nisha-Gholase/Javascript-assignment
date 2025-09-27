
let input = prompt("Enter a number to calculate the sum of its digits:");


let number = Number(input);


if (isNaN(number) || number < 0) {
  alert("Please enter a valid positive number.");
} else {
  let sum = 0;

  
  while (number > 0) {
    let digit = number % 10;      
    sum += digit;                 
    number = Math.floor(number / 10); 
  }

  
  alert("The sum of the digits is: " + sum);
}
