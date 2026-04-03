/**
 * Username Formatter & Validator
 * Cleans and validates usernames for a university messaging portal.
 */

/**
 
 * @param {string} name 
 * @returns {string}
 */
function cleanUsername(name) {
  
  let cleaned = name.trim();
  
  
  cleaned = cleaned.toLowerCase();
  
  
  cleaned = cleaned.replace(/\s+/g, '_');
  
  return cleaned;
}

/**

 * @param {string} name - Username to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateUsername(name) {
  // Rule 1: Must be 5-20 characters (using length)
  if (name.length < 5 || name.length > 20) {
    return false;
  }
  
  // Rule 2: Must start with a letter (using charAt())
  const firstChar = name.charAt(0);
  if (!((firstChar >= 'a' && firstChar <= 'z') || (firstChar >= 'A' && firstChar <= 'Z'))) {
    return false;
  }
  
  // Rule 3: Only letters, numbers, underscore allowed
  // Check each character
  for (let i = 0; i < name.length; i++) {
    const char = name.charAt(i);
    const isLetter = (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z');
    const isNumber = char >= '0' && char <= '9';
    const isUnderscore = char === '_';
    
    if (!isLetter && !isNumber && !isUnderscore) {
      return false;
    }
  }
  
  return true;
}

// --- Demo / Test ---
console.log("Username Formatter & Validator");
console.log("===============================\n");

// Example from task
console.log("Example Input: \" AHMAD_kHan123 \"");
const exampleCleaned = cleanUsername(" AHMAD_kHan123 ");
console.log("Cleaned Output:", exampleCleaned);
console.log("Valid:", validateUsername(exampleCleaned));

// Test cases
console.log("\n=== Test Cases ===\n");

const testCases = [
  " AHMAD_kHan123 ",
  "  John   Doe  ",
  "student_123",
  "USER_NAME_2024",
  "  test user 123  ",
  "ab",           // Too short
  "a".repeat(25), // Too long
  "123username",  // Starts with number
  "user@name",    // Invalid character
  "user-name",    // Invalid character
  "valid_user_123",
  "  Multiple   Spaces   Here  "
];

testCases.forEach((test, index) => {
  console.log(`Test ${index + 1}: "${test}"`);
  const cleaned = cleanUsername(test);
  console.log(`  Cleaned: "${cleaned}"`);
  console.log(`  Valid: ${validateUsername(cleaned)}`);
  console.log("");
});

// Combined function: clean and validate
console.log("=== Clean and Validate Function ===\n");

function cleanAndValidateUsername(name) {
  const cleaned = cleanUsername(name);
  const isValid = validateUsername(cleaned);
  
  return {
    original: name,
    cleaned: cleaned,
    valid: isValid
  };
}

const results = [
  cleanAndValidateUsername(" AHMAD_kHan123 "),
  cleanAndValidateUsername("  John   Doe  "),
  cleanAndValidateUsername("123invalid"),
  cleanAndValidateUsername("valid_user_2024")
];

results.forEach(result => {
  console.log(`Original: "${result.original}"`);
  console.log(`Cleaned:  "${result.cleaned}"`);
  console.log(`Valid:    ${result.valid}`);
  console.log("");
});
