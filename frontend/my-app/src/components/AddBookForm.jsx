import React, { useState } from "react";
import axios from "axios";

export default function AddBookForm({ auth }) {
  const [form, setForm] = useState({ name: "", author: "", serialNo: "", available: true, type: "BOOK" });
  const [message, setMessage] = useState("");
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.author || !form.serialNo) {
      setMessage("All fields required");
      return;
    }
    try {
      await axios.post("http://localhost:8081/api/books", form, {
        auth: { username: auth.username, password: auth.password }
      });
      setMessage("Book added.");
    } catch {
      setMessage("Error.");
    }
  };
  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Book</h3>
      <input name="name" placeholder="Book Name" value={form.name} onChange={handleChange} />
      <input name="author" placeholder="Author" value={form.author} onChange={handleChange} />
      <input name="serialNo" placeholder="SerialNo" value={form.serialNo} onChange={handleChange} />
      <select name="type" value={form.type} onChange={handleChange}>
        <option value="BOOK">Book</option>
        <option value="MOVIE">Movie</option>
      </select>
      <button type="submit">Add Book</button>
      <div className="message">{message}</div>
    </form>
  );
}
