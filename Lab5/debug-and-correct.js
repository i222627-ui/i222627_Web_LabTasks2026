/**
 * Task 4: Debug & Correct the Code
 * Fixed versions of the buggy code snippets
 */

console.log("=== Task 4A: Fix getAverage ===\n");

// Original buggy code:
// const getAverage = (arr) => {
//   let sum = 0;
//   arr.map(num => sum + num);  // BUG: map doesn't modify sum, it just returns a new array
//   return sum / arr.length;
// };

// Fixed version A: Using forEach
const getAverageA = (arr) => {
  let sum = 0;
  arr.forEach(num => sum += num);  // FIX: Use forEach to actually update sum
  return sum / arr.length;
};

// Fixed version B: Using reduce (more elegant)
const getAverageB = (arr) => {
  const sum = arr.reduce((acc, num) => acc + num, 0);
  return sum / arr.length;
};

console.log("Original would return: NaN (sum stays 0)");
console.log("Fixed version A (forEach):", getAverageA([10, 20, 30]));
console.log("Fixed version B (reduce):", getAverageB([10, 20, 30]));

console.log("\n=== Task 4B: Fix findLongestWord ===\n");

// Original buggy code:
// function findLongestWord(str){
//   let words = str.split(" ");
//   return words.reduce((a,b)=>{
//     if(a.length > b.length)
//       return a
//     // BUG: Missing else clause - doesn't return b when b.length > a.length
//   });
// }

// Fixed version
function findLongestWord(str) {
  let words = str.split(" ");
  return words.reduce((a, b) => {
    if (a.length > b.length) {
      return a;
    } else {
      return b;  // FIX: Return b when it's longer or equal
    }
  });
}

// Alternative fixed version (more concise)
function findLongestWordAlt(str) {
  let words = str.split(" ");
  return words.reduce((a, b) => a.length > b.length ? a : b);
}

console.log("Original would return: undefined (no return when b is longer)");
console.log("Fixed version:", findLongestWord("JavaScript is very powerful language"));
console.log("Alternative version:", findLongestWordAlt("JavaScript is very powerful language"));

console.log("\n=== Task 4C: Fix checkPass ===\n");

// Original buggy code:
// const checkPass = (marks)=>{
//   if(marks.filter(m => m >= 50))  // BUG: filter returns an array, which is always truthy (even if empty)
//     return "Pass"
//   else
//     return "Fail"
// }

// Fixed version A: Check array length
const checkPassA = (marks) => {
  if (marks.filter(m => m >= 50).length > 0) {  // FIX: Check if filtered array has any elements
    return "Pass";
  } else {
    return "Fail";
  }
};

// Fixed version B: Using some() (more efficient - stops at first match)
const checkPassB = (marks) => {
  if (marks.some(m => m >= 50)) {  // FIX: Use some() to check if any mark >= 50
    return "Pass";
  } else {
    return "Fail";
  }
};

// Fixed version C: Check if all pass (alternative interpretation)
const checkPassAll = (marks) => {
  if (marks.every(m => m >= 50)) {  // Check if ALL marks >= 50
    return "Pass";
  } else {
    return "Fail";
  }
};

console.log("Original would return: 'Pass' (because filter returns [], which is truthy)");
console.log("Input: [20, 30, 40]");
console.log("Fixed version A (check length):", checkPassA([20, 30, 40]));
console.log("Fixed version B (using some):", checkPassB([20, 30, 40]));
console.log("Fixed version C (all must pass):", checkPassAll([20, 30, 40]));
console.log("\nTest with passing marks [60, 70, 80]:");
console.log("Fixed version A:", checkPassA([60, 70, 80]));
console.log("Fixed version B:", checkPassB([60, 70, 80]));
console.log("Fixed version C:", checkPassAll([60, 70, 80]));
