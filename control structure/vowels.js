let input = prompt("Enter a string:");

// Convert to lowercase for consistent comparison
let str = input.toLowerCase();

// Initialize counters
let vowels = 0;
let consonants = 0;

// Loop through each character in the string
for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    
    if (/[a-z]/.test(ch)) { // Only consider alphabetic characters
        if ("aeiou".includes(ch)) {
            vowels++;
        } else {
            consonants++;
        }
    }
}