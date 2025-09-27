
let input = prompt("Enter a number:");


let number = Number(input);


if (isNaN(number)) {
  alert("That is not a valid number.");
} else {
  
  if (number > 0) {
    alert("The number is positive.");
  } else if (number < 0) {
    alert("The number is negative.");
  } else {
    alert("The number is zero.");
  }
}
