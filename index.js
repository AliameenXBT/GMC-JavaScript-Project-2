//STRING MANIPULATION AND FUNCTIONS


// 1️⃣ Reverse a String

function reverseString(text) {
  let reversed = "";

  // Loop from the last character to the first
  for (let i = text.length - 1; i >= 0; i--) {
    reversed = reversed + text[i];
  }

  return reversed;
}


// 2️. Count Characters in a String

function countCharacters(text) {
  // Length of the string = number of characters
  return text.length;
}


// 3️. Capitalize the First Letter of Each Word

function capitalizeWords(sentence) {
  // Split the sentence into an array of words
  let words = sentence.split(" ");

  // Loop through each word
  for (let i = 0; i < words.length; i++) {
    let word = words[i];

    // Avoid empty strings (e.g., multiple spaces)
    if (word.length > 0) {
      let firstLetter = word[0].toUpperCase();      // Capitalize first character
      let restOfWord = word.slice(1).toLowerCase(); // Lowercase the rest
      words[i] = firstLetter + restOfWord;          // Rebuild the word
    }
  }

  // Join the words back into a sentence
  return words.join(" ");
}


console.log("Reverse String:", reverseString("hello"));
// Output: "olleh"

console.log("Count Characters:", countCharacters("JavaScript"));
// Output: 10

console.log("Capitalize Words:", capitalizeWords("welcome to solana city"));
// Output: "Welcome To Solana City"



//ARRAY FUNCTIONS

// Our Example Array (you can change the numbers)
let numbers = [3, 10, 7, 2, 8, 1];


// 1️. Find Maximum Value

function findMax(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}


// 2️. Find Minimum Value

function findMin(arr) {
  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }

  return min;
}


// 3️. Sum of Array

function sumArray(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total = total + arr[i];
  }

  return total;
}


// 4️. Filter Array (keep numbers > 5)

function filterArray(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 5) { 
      result.push(arr[i]);
    }
  }

  return result;
}


console.log("Numbers:", numbers);    
// [3, 10, 7, 2, 8, 1]

console.log("Maximum:", findMax(numbers));      
// 10

console.log("Minimum:", findMin(numbers));      
// 1

console.log("Sum:", sumArray(numbers));         
// 31  (3+10+7+2+8+1)

console.log("Filtered (>5):", filterArray(numbers));  
// [10, 7, 8]



// Mathematical Functions:

// 1️. Factorial

function factorial(n) {
  if (n < 0) {
    return undefined;
  }
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}



// 2️. Prime Number Check

function isPrime(n) {
  if (n <= 1) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}



// 3. Fibonacci Sequence Generator

function fibonacciSequence(count) {
  let result = [];
  if (count <= 0) {
    return result;
  }

  result.push(0);
  if (count === 1) {
    return result;
  }
  
  result.push(1);
  for (let i = 2; i < count; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  
  return result;
}



console.log("Factorial of 5:", factorial(5));       // 120
console.log("Factorial of 8:", factorial(8));       // 40320

console.log("Is 17 prime?:", isPrime(17));         // true
console.log("Is 18 prime?:", isPrime(18));         // false

console.log("Fibonacci (6 terms):", fibonacciSequence(6));  // [0,1,1,2,3,5]
console.log("Fibonacci (10 terms):", fibonacciSequence(10));// [0,1,1,2,3,5,8,13,21,34]
