const express = require('express');
const router = express.Router();
const Book = require('../models/book');


// CREATE BOOK
router.post('/', async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// READ ALL BOOKS
router.get('/', async (req, res) => {
  const books = await Book.find();
  res.json(books);
});


// READ BY CATEGORY
router.get('/category/:category', async (req, res) => {
  const books = await Book.find({ category: req.params.category });
  if (!books.length) {
    return res.status(404).json({ error: 'No books found' });
  }
  res.json(books);
});


// READ AFTER YEAR
router.get('/after/:year', async (req, res) => {
  const books = await Book.find({
    publishedYear: { $gt: req.params.year }
  });
  res.json(books);
});


// UPDATE COPIES
router.patch('/copies/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) throw new Error('Book not found');

    const updatedCopies = book.availableCopies + req.body.change;
    if (updatedCopies < 0) throw new Error('Negative stock not allowed');

    book.availableCopies = updatedCopies;
    await book.save();
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// UPDATE CATEGORY
router.patch('/category/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) throw new Error('Book not found');

    book.category = req.body.category;
    await book.save();
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// DELETE IF COPIES = 0
router.delete('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) throw new Error('Book not found');

    if (book.availableCopies === 0) {
      await Book.findByIdAndDelete(req.params.id);
      res.json({ message: 'Book deleted' });
    } else {
      res.status(400).json({ error: 'Book still has copies' });
    }
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
