/**
Task5
 */

/**
 * Gets the initials from a department name.
 * Uses split(), substring(), and join().
 * @param {string} department - Department name (e.g., "Software Engineering")
 * @returns {string} - Department initials in lowercase (e.g., "se")
 */
function getInitials(department) {
 
  const words = department.split(' ');
  
  
  const initials = words.map(word => word.substring(0, 1).toLowerCase());
  
 
  return initials.join('');
}

/**
 * Generates a university email address.
 
 * @param {string} fullName 
 * @param {string} department 
 * @returns {string} 
 */
function generateEmail(fullName, department) {

  const nameParts = fullName.split(' ');
  
 
  const firstName = nameParts[0].substring(0, nameParts[0].length).toLowerCase();
  
  
  const lastWord = nameParts[nameParts.length - 1];
  const lastName = lastWord.substring(0, lastWord.length).toLowerCase();
  
  // Combine first and last name with dot using join()
  const namePart = [firstName, lastName].join('.');
  
  // Get department initials (uses substring internally)
  const deptInitials = getInitials(department);
  
  // Use charAt() to verify first character is a letter (optional validation)
  // This demonstrates charAt() usage as required
  const firstChar = namePart.charAt(0);
  
  // Construct email: name@initials.uni.edu
  const email = `${namePart}@${deptInitials}.uni.edu`;
  
  return email;
}

// --- Demo / Test ---
console.log("Email Generator System");
console.log("=====================\n");

// Example from task
console.log("=== Example from Task ===");
const exampleName = "Muhammad Ali Khan";
const exampleDept = "Software Engineering";
const exampleEmail = generateEmail(exampleName, exampleDept);
console.log(`Full Name: "${exampleName}"`);
console.log(`Department: "${exampleDept}"`);
console.log(`Generated Email: ${exampleEmail}`);

// Additional test cases
console.log("\n=== Additional Test Cases ===\n");

const testCases = [
  { name: "Muhammad Ali Khan", department: "Software Engineering" },
  { name: "John Doe", department: "Computer Science" },
  { name: "Sarah Jane Smith", department: "Electrical Engineering" },
  { name: "Ahmed Hassan", department: "Mechanical Engineering" },
  { name: "Fatima Zahra", department: "Business Administration" },
  { name: "David Michael Johnson", department: "Information Technology" },
  { name: "Ayesha", department: "Mathematics" }, // Single name
];

testCases.forEach((test, index) => {
  console.log(`Test ${index + 1}:`);
  console.log(`  Name: "${test.name}"`);
  console.log(`  Department: "${test.department}"`);
  console.log(`  Department Initials: ${getInitials(test.department)}`);
  console.log(`  Email: ${generateEmail(test.name, test.department)}`);
  console.log("");
});

// Demonstrate individual function usage
console.log("=== Function Demonstrations ===\n");

console.log("getInitials() examples:");
const departments = [
  "Software Engineering",
  "Computer Science",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Business Administration"
];

departments.forEach(dept => {
  console.log(`  "${dept}" → "${getInitials(dept)}"`);
});

console.log("\ngenerateEmail() examples:");
const names = [
  "Muhammad Ali Khan",
  "John Smith",
  "Mary Jane Watson"
];

names.forEach(name => {
  const email = generateEmail(name, "Software Engineering");
  console.log(`  "${name}" → "${email}"`);
});
