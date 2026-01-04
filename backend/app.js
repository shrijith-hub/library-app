const express = require("express");
const mongoose = require("mongoose");
const app = express();

// Middleware
app.use(express.json());

// -----------------------------
// TEMP TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server is working!");
});
// -----------------------------

// Your real routes
app.get("/books", async (req, res) => {
  // code to fetch all books
});

app.post("/books", async (req, res) => {
  // code to create a new book
});
app.put("/books/:id", async (req, res) => {
  // code to update a book by id
});
app.delete("/books/:id", async (req, res) => {
  // code to delete a book by id
});
// other routes...

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
