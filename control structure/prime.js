function isPrime(num) {
    if (num <= 1) {
        return false; // 0 and 1 are not prime numbers
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false; // Found a divisor, so not prime
        }
    }

    return true; // No divisors found, so it is prime
}

// Example usage:
const number = parseInt(prompt("Enter a number to check if it's prime:"));

if (isNaN(number)) {
    console.log("Please enter a valid number.");
} else if (isPrime(number)) {
    console.log(number + " is a prime number.");
} else {
    console.log(number + " is not a prime number.");
}
