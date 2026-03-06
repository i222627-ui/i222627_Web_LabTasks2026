/**
 * Smart Message Analyzer
 * Analyzes student messages on the portal.
 */

// Urgent keywords to check for
const URGENT_KEYWORDS = ['urgent', 'asap', 'immediately', 'important'];

/**
 * Counts the number of words in a message using split().
 * @param {string} message - The message to analyze
 * @returns {number} - Number of words
 */
function countWords(message) {
  // Use split() to split by whitespace and filter out empty strings
  const words = message.split(/\s+/).filter(word => word.length > 0);
  return words.length;
}

/**
 * Counts the total number of characters in a message.
 * @param {string} message - The message to analyze
 * @returns {number} - Number of characters (including spaces and punctuation)
 */
function countCharacters(message) {
  return message.length;
}

/**
 * Checks if the message contains urgent keywords using includes().
 * @param {string} message - The message to analyze
 * @returns {boolean} - True if contains urgent keyword, false otherwise
 */
function containsUrgent(message) {
  // Convert message to lowercase for case-insensitive comparison
  const lowerMessage = message.toLowerCase();
  
  // Check if message includes any urgent keyword using includes()
  for (let keyword of URGENT_KEYWORDS) {
    if (lowerMessage.includes(keyword)) {
      return true;
    }
  }
  
  return false;
}

/**
 * Checks if the message is shouting (more than 70% uppercase letters).
 * Uses toUpperCase() and toLowerCase() to determine case.
 * @param {string} message - The message to analyze
 * @returns {boolean} - True if shouting, false otherwise
 */
function isShouting(message) {
  let totalLetters = 0;
  let uppercaseLetters = 0;
  
  // Count letters and uppercase letters
  for (let i = 0; i < message.length; i++) {
    const char = message.charAt(i);
    
    // Check if character is a letter using toUpperCase() and toLowerCase()
    // If both uppercase and lowercase versions are different, it's a letter
    if (char.toUpperCase() !== char.toLowerCase()) {
      totalLetters++;
      
      // Check if it's uppercase by comparing with toUpperCase()
      if (char === char.toUpperCase() && char !== char.toLowerCase()) {
        uppercaseLetters++;
      }
    }
  }
  
  // If no letters, return false (can't be shouting)
  if (totalLetters === 0) {
    return false;
  }
  
  // Check if more than 70% are uppercase
  const uppercasePercentage = (uppercaseLetters / totalLetters) * 100;
  return uppercasePercentage > 70;
}

/**
 * Analyzes a message and returns all statistics.
 * @param {string} message - The message to analyze
 */
function analyzeMessage(message) {
  const words = countWords(message);
  const characters = countCharacters(message);
  const hasUrgent = containsUrgent(message);
  const shouting = isShouting(message);
  
  console.log(`Message: "${message}"`);
  console.log(`Words: ${words}`);
  console.log(`Characters: ${characters}`);
  console.log(`Contains Urgent Word: ${hasUrgent ? 'Yes' : 'No'}`);
  console.log(`Shouting: ${shouting ? 'Yes' : 'No'}`);
  console.log("");
}

// --- Demo / Test ---
console.log("Smart Message Analyzer");
console.log("=====================\n");

// Example from task
console.log("=== Example from Task ===");
analyzeMessage("Sir I submitted the Assignment today!!!");

// Additional test cases
console.log("=== Additional Test Cases ===\n");

const testMessages = [
  "Sir I submitted the Assignment today!!!",
  "URGENT: Please check this ASAP!",
  "This is IMPORTANT and needs immediate attention",
  "HELLO EVERYONE THIS IS A TEST MESSAGE",
  "Hello everyone this is a test message",
  "I need help immediately",
  "asap please respond",
  "Normal message with regular capitalization",
  "MIXED CASE MESSAGE with some lowercase",
  "ALL CAPS MESSAGE WITH NO LOWER CASE AT ALL!!!"
];

testMessages.forEach((message, index) => {
  console.log(`Test ${index + 1}:`);
  analyzeMessage(message);
});

// Detailed analysis for shouting detection
console.log("=== Shouting Detection Details ===\n");
const shoutingTests = [
  "HELLO WORLD",           // 100% uppercase
  "Hello World",           // Mixed case
  "HELLO world",           // 50% uppercase
  "HELLO WORLD!!!",        // 100% uppercase with punctuation
  "THIS IS A VERY LONG MESSAGE WITH ALL CAPS", // All caps
  "this is all lowercase", // All lowercase
];

shoutingTests.forEach(message => {
  const words = countWords(message);
  const chars = countCharacters(message);
  const shouting = isShouting(message);
  
  // Count letters manually for display
  let totalLetters = 0;
  let uppercaseLetters = 0;
  for (let char of message) {
    if (char.toUpperCase() !== char.toLowerCase()) {
      totalLetters++;
      if (char === char.toUpperCase() && char !== char.toLowerCase()) {
        uppercaseLetters++;
      }
    }
  }
  const percentage = totalLetters > 0 ? ((uppercaseLetters / totalLetters) * 100).toFixed(1) : 0;
  
  console.log(`"${message}"`);
  console.log(`  Letters: ${totalLetters}, Uppercase: ${uppercaseLetters} (${percentage}%)`);
  console.log(`  Shouting: ${shouting ? 'Yes' : 'No'}`);
  console.log("");
});
