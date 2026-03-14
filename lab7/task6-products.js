/**
 * Task 6: Product Information API using Route Parameters
 * Run: node task6-products.js
 * Server: http://localhost:3000
 * Routes: GET /products , GET /products/:id
 */

const express = require("express");
const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Laptop", price: 900 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keyboard", price: 50 },
];

// GET /products - Returns the complete list of products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET /products/:id - Returns details of a specific product by id
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).send("Product not found");
  }
  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Task 6 - Products API at http://localhost:${PORT}`);
  console.log("  GET /products     -> all products");
  console.log("  GET /products/:id -> product by id");
});
