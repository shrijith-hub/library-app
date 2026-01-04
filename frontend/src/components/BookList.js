import React, { useEffect, useState } from "react";
import axios from "axios";

function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Library Books</h2>
      {books.length === 0 && <p>No books found</p>}
      {books.map((book) => (
        <div key={book._id} style={{ border: "1px solid gray", margin: "10px", padding: "5px" }}>
          <p><strong>Title:</strong> {book.title}</p>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Category:</strong> {book.category}</p>
          <p><strong>Published Year:</strong> {book.publishedYear}</p>
          <p><strong>Available Copies:</strong> {book.availableCopies}</p>
        </div>
      ))}
    </div>
  );
}

export default BookList;
