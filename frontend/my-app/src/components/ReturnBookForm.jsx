import React, { useState } from "react";
import axios from "axios";

export default function ReturnBookForm({ auth }) {
  const [transactionId, setTransactionId] = useState("");
  const [actualReturnDate, setActualReturnDate] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!transactionId || !actualReturnDate) {
      setMessage("Fill both fields.");
      return;
    }
    try {
      await axios.post(`http://localhost:8081/api/transactions/return/${transactionId}?actualReturnDate=${actualReturnDate}`, {}, {
        auth: { username: auth.username, password: auth.password }
      });
      setMessage("Book returned!");
    } catch {
      setMessage("Error returning book.");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Return Book</h3>
      <input value={transactionId} onChange={e => setTransactionId(e.target.value)} placeholder="Transaction ID" />
      <input type="date" value={actualReturnDate} onChange={e => setActualReturnDate(e.target.value)} placeholder="Actual Return Date" required />
      <button type="submit">Return Book</button>
      <div className="message">{message}</div>
    </form>
  );
}
