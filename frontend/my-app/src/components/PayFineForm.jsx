import React, { useState } from "react";
import axios from "axios";

export default function PayFineForm({ auth }) {
  const [fineId, setFineId] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fineId) {
      setMessage("Enter Fine ID");
      return;
    }
    try {
      await axios.post(`http://localhost:8081/api/fines/pay/${fineId}`, {}, {
        auth: { username: auth.username, password: auth.password }
      });
      setMessage("Fine paid!");
    } catch {
      setMessage("Error paying fine.");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Pay Fine</h3>
      <input value={fineId} onChange={e => setFineId(e.target.value)} placeholder="Fine ID" />
      <button type="submit">Pay Fine</button>
      <div className="message">{message}</div>
    </form>
  );
}
