import React, { useState } from "react";
import axios from "axios";

export default function AddUserForm({ auth }) {
  const [form, setForm] = useState({ username: "", password: "", role: "USER" });
  const [message, setMessage] = useState("");
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setMessage("All fields required");
      return;
    }
    try {
      await axios.post("http://localhost:8081/api/users", form, {
        auth: { username: auth.username, password: auth.password }
      });
      setMessage("User added.");
    } catch {
      setMessage("Error.");
    }
  };
  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add User</h3>
      <input name="username" placeholder="Username" value={form.username} onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
      </select>
      <button type="submit">Add User</button>
      <div className="message">{message}</div>
    </form>
  );
}
