//importing required modules
const express = require("express"); // express: framework to create backend server and handle routing
const cors = require("cors"); //cross origin resource sharing : communicate frontend with backend from a different origin
const db = require("./db"); //Imports the MySQL database connection from db.js

//initalizing express app and middleware
const app = express(); //creates an express application
app.use(cors()); // enables CORS  for your API, which allows frontend (from a different origin) to make requests to the backend.
app.use(express.json()); // Middleware to parse incoming requests with JSON

// Route to get all products
app.get("/products", (req, res) => {  //Fetches all products from the database.
  const sql = "SELECT * FROM products";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result); //Sends back the products as JSON.
  });
});

// Route to add a product to the cart
app.post("/cart", (req, res) => {
  const { product_id } = req.body;
  const sql = `
    INSERT INTO cart (product_id, quantity) 
    VALUES (?, 1) 
    ON DUPLICATE KEY UPDATE quantity = quantity + 1
  `;
  db.query(sql, [product_id], (err, result) => {
    if (err) {
      console.error("Error adding to cart:", err);
      res.status(500).json({ message: "Error adding to cart" });
    } else {
      res.json({ message: "Product added to cart" });
    }
  });
});

// Route to get cart items
app.get("/cart", (req, res) => {  //GET /cart → Fetches all items in the cart
  const sql = `
    SELECT cart.id, products.name, products.price, products.image, cart.quantity
    FROM cart
    JOIN products ON cart.product_id = products.id
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// Route to clear the cart (delete all items)
app.delete("/cart", (req, res) => {
  db.query("DELETE FROM cart", (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error clearing cart" });
    }else {
      res.json({ message: "Cart cleared successfully" });
    }
  });
});

//Route to checkout
app.post("/checkout", (req, res) => {
  const clearCartSQL = "DELETE FROM cart";
  db.query(clearCartSQL, (err, result) => {
    if (err) {
      console.error("Error during checkout:", err);
      return res.status(500).json({ message: "Checkout failed" });
    }
    res.json({ message: "Order placed successfully! Cart cleared." });
  });
})

// Start the server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
