
const secretNumber = Math.floor(Math.random() * 10) + 1;



let guess = 0;


while (guess !== secretNumber) {
 
  let input = prompt("Guess a number between 1 and 10:");


  guess = Number(input);

 
  if (isNaN(guess) || guess < 1 || guess > 10) {
    alert("Please enter a valid number between 1 and 10.");
  } else if (guess < secretNumber) {
    alert("Too low! Try again.");
  } else if (guess > secretNumber) {
    alert("Too high! Try again.");
  } else {
    alert("🎉 Correct! You guessed the number!");
  }
}
