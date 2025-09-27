
let input = prompt("Enter a number to generate its multiplication table:");


let number = Number(input);


if (isNaN(number)) {
  alert("That is not a valid number.");
} else {
  let table = `Multiplication Table for ${number}:\n\n`;


  for (let i = 1; i <= 10; i++) {
    table += `${number} x ${i} = ${number * i}\n`;
  }


  alert(table);
}
