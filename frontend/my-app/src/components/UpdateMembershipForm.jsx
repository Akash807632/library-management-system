import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UpdateMembershipForm({ auth }) {
  const [memberships, setMemberships] = useState([]);
  const [editId, setEditId] = useState("");
  const [form, setForm] = useState({ user: { id: "" }, duration: "SIX_MONTHS", active: true });
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8081/api/memberships", {
      auth: { username: auth.username, password: auth.password }
    }).then(res => setMemberships(res.data));
  }, [auth]);

  useEffect(() => {
    if (editId) {
      const m = memberships.find(mm => String(mm.id) === String(editId));
      if (m) setForm(m);
    }
  }, [editId, memberships]);

  const handleChange = e => {
    const { name, value } = e.target;
    if (name === "userId") setForm({ ...form, user: { id: value } });
    else setForm({ ...form, [name]: value });
  };
  const handleUpdate = async e => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8081/api/memberships/${editId}`, form, {
        auth: { username: auth.username, password: auth.password }
      });
      setMessage("Membership updated.");
    } catch {
      setMessage("Update failed.");
    }
  };

  return (
    <div>
      <h3>Update Membership</h3>
      <select value={editId} onChange={e => setEditId(e.target.value)}>
        <option value="">Select Membership</option>
        {memberships.map(m => <option key={m.id} value={m.id}>#{m.id}: {m.duration}</option>)}
      </select>
      {editId && (
        <form className="form" onSubmit={handleUpdate}>
          <input name="userId" value={form.user.id} onChange={handleChange} />
          <select name="duration" value={form.duration} onChange={handleChange}>
            <option value="SIX_MONTHS">Six Months</option>
            <option value="ONE_YEAR">One Year</option>
          </select>
          <label>
            <input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} />
            Active
          </label>
          <button type="submit">Update Membership</button>
          <div className="message">{message}</div>
        </form>
      )}
    </div>
  );
}
