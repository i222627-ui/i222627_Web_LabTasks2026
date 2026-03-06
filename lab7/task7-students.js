/**
 * Task 7: Search Students using Query Parameters
 * Run: node task7-students.js
 * Server: http://localhost:3001
 * Routes: GET /students , GET /students?name=Ali
 */

const express = require("express");
const app = express();
const PORT = 3001;

const students = [
  { id: 1, name: "Ali", semester: 5 },
  { id: 2, name: "Sara", semester: 4 },
  { id: 3, name: "Omar", semester: 6 },
  { id: 4, name: "Ali", semester: 3 },
  { id: 5, name: "Fatima", semester: 5 },
];

// GET /students - All students, or filter by ?name=...
app.get("/students", (req, res) => {
  const nameQuery = req.query.name;
  if (!nameQuery || nameQuery.trim() === "") {
    return res.json(students);
  }
  const filtered = students.filter(
    (s) => s.name.toLowerCase() === nameQuery.trim().toLowerCase()
  );
  if (filtered.length === 0) {
    return res.status(404).send("No student found");
  }
  res.json(filtered);
});

app.listen(PORT, () => {
  console.log(`Task 7 - Students API at http://localhost:${PORT}`);
  console.log("  GET /students        -> all students");
  console.log("  GET /students?name=Ali -> filter by name");
});
