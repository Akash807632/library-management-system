import React, { useEffect, useState } from "react";
import axios from "axios";

function BookList({ auth }) {
  const [books, setBooks] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:8081/api/books", {
      auth: { username: auth.username, password: auth.password }
    }).then(res => setBooks(res.data));
  }, [auth]);
  return (
    <div>
      <h3>Book List</h3>
      <ul>
        {books.map(b => (
          <li key={b.id}>
            {b.name} by {b.author} — {b.available ? "Available" : "Issued"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;
