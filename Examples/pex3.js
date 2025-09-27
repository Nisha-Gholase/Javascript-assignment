//find the maximum element of array
const numbers = [10, 5, 8, 20, 3];

let max = numbers[0]; // Assume the first element is the max

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
}

console.log("Maximum element:", max);