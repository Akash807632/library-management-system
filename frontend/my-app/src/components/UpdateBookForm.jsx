import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UpdateBookForm({ auth }) {
  const [books, setBooks] = useState([]);
  const [editId, setEditId] = useState("");
  const [form, setForm] = useState({ name: "", author: "", serialNo: "", available: true, type: "BOOK" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8081/api/books", {
      auth: { username: auth.username, password: auth.password }
    }).then(res => setBooks(res.data));
  }, [auth]);

  useEffect(() => {
    if (editId) {
      const book = books.find(b => String(b.id) === String(editId));
      if (book) setForm(book);
    }
  }, [editId, books]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = async e => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8081/api/books/${editId}`, form, {
        auth: { username: auth.username, password: auth.password }
      });
      setMessage("Book updated.");
    } catch {
      setMessage("Update failed.");
    }
  };

  return (
    <div>
      <h3>Update Book</h3>
      <select value={editId} onChange={e => setEditId(e.target.value)}>
        <option value="">Select Book to Edit</option>
        {books.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>
      {editId && (
        <form className="form" onSubmit={handleUpdate}>
          <input name="name" value={form.name} onChange={handleChange} />
          <input name="author" value={form.author} onChange={handleChange} />
          <input name="serialNo" value={form.serialNo} onChange={handleChange} />
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="BOOK">Book</option>
            <option value="MOVIE">Movie</option>
          </select>
          <button type="submit">Update Book</button>
          <div className="message">{message}</div>
        </form>
      )}
    </div>
  );
}
