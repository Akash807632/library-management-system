import React, { useState } from "react";
import axios from "axios";

export default function AddMembershipForm({ auth }) {
  const [form, setForm] = useState({ user: { id: "" }, duration: "SIX_MONTHS", active: true });
  const [message, setMessage] = useState("");
  const handleChange = e => {
    const { name, value } = e.target;
    if (name === "userId") setForm({ ...form, user: { id: value } });
    else setForm({ ...form, [name]: value });
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.user.id) {
      setMessage("User ID required");
      return;
    }
    try {
      await axios.post("http://localhost:8081/api/memberships", form, {
        auth: { username: auth.username, password: auth.password }
      });
      setMessage("Membership added.");
    } catch {
      setMessage("Error.");
    }
  };
  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Membership</h3>
      <input name="userId" placeholder="User ID" value={form.user.id} onChange={handleChange} />
      <select name="duration" value={form.duration} onChange={handleChange}>
        <option value="SIX_MONTHS">Six Months</option>
        <option value="ONE_YEAR">One Year</option>
      </select>
      <label>
        <input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} />
        Active
      </label>
      <button type="submit">Add Membership</button>
      <div className="message">{message}</div>
    </form>
  );
}
