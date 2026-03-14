/**
 * Weekly Fitness Tracker
 * Tracks daily step counts for a week and provides insights.
 */

// Initial data: steps for each day (0 = Sunday/Monday, ... 6)
let dailySteps = [4500, 6200, 5800, 7100, 4900, 8300, 6700];

/**
 * Updates the step count for a specific day (0-based index).
 * @param {number} dayIndex - Day index (0-6)
 * @param {number} steps - Step count for that day
 */
function addSteps(dayIndex, steps) {
  if (dayIndex >= 0 && dayIndex < dailySteps.length) {
    dailySteps[dayIndex] = steps;
  }
}

/**
 * Returns the highest step count of the week.
 * @returns {number}
 */
function getHighestSteps() {
  return Math.max(...dailySteps);
}

/**
 * Returns the lowest step count of the week.
 * @returns {number}
 */
function getLowestSteps() {
  return Math.min(...dailySteps);
}

/**
 * Calculates and returns the average steps.
 * @returns {number}
 */
function getAverageSteps() {
  const total = dailySteps.reduce((sum, steps) => sum + steps, 0);
  return total / dailySteps.length;
}

/**
 * Returns an array of step counts that are above the weekly average (using filter).
 * @returns {number[]}
 */
function getAboveAverageDays() {
  const average = getAverageSteps();
  return dailySteps.filter((steps) => steps > average);
}

// --- Demo / Test ---
console.log("Weekly Fitness Tracker");
console.log("Daily steps:", dailySteps);
console.log("Highest steps:", getHighestSteps());
console.log("Lowest steps:", getLowestSteps());
console.log("Average steps:", getAverageSteps().toFixed(2));
console.log("Days above average (step counts):", getAboveAverageDays());

// Example: update day 2 to 9000 steps
addSteps(2, 9000);
console.log("\nAfter addSteps(2, 9000):");
console.log("Daily steps:", dailySteps);
console.log("Highest steps:", getHighestSteps());
console.log("Above average:", getAboveAverageDays());
