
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
