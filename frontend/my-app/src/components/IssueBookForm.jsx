import React, { useEffect, useState } from "react";
import axios from "axios";

export default function IssueBookForm({ auth }) {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedBook, setSelectedBook] = useState("");
  const [selectedUser, setSelectedUser] = useState(auth.userId || "");
  const [returnDate, setReturnDate] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8081/api/books", {
      auth: { username: auth.username, password: auth.password }
    }).then(res => setBooks(res.data.filter(b => b.available)));
    // Only for admins, fetch all users
    if (auth.role === "ADMIN") {
      axios.get("http://localhost:8081/api/users", {
        auth: { username: auth.username, password: auth.password }
      }).then(res => setUsers(res.data));
    }
  }, [auth]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedBook || !selectedUser || !returnDate) {
      setMessage("Select user, book, and return date.");
      return;
    }
    try {
      await axios.post("http://localhost:8081/api/transactions/issue", {
        userId: selectedUser,
        bookId: selectedBook,
        issueDate: new Date().toISOString().slice(0, 10),
        returnDate
      }, {
        auth: { username: auth.username, password: auth.password }
      });
      setMessage("Book issued!");
    } catch {
      setMessage("Error issuing book.");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Issue Book</h3>

      {auth.role === "ADMIN" && (
        <>
        <label>Select User</label>
        <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)}>
          <option value="">--Choose User--</option>
          {users.map(u => (
            <option key={u.id} value={u.id}>
              {u.username} (ID: {u.id}, Role: {u.role})
            </option>
          ))}
        </select>
        </>
      )}

      <label>Select Book</label>
      <select value={selectedBook} onChange={e => setSelectedBook(e.target.value)}>
        <option value="">--Choose--</option>
        {books.map(b => (
          <option key={b.id} value={b.id}>{b.name} by {b.author}</option>
        ))}
      </select>
      <label>Return Date</label>
      <input type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)} required />
      <button type="submit">Issue Book</button>
      <div className="message">{message}</div>
    </form>
  );
}
