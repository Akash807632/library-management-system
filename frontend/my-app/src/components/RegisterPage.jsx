import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function RegisterPage() {
  const [data, setData] = useState({ username: "", password: "", role: "USER" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onChange = e => setData({ ...data, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8081/api/users/register", data);
      setMessage("Registration successful! Please login.");
      setTimeout(() => navigate("/login"), 1400);
    } catch {
      setError("Registration failed.");
    }
  };

  return (
    <div className="container">
      <h2>Register User</h2>
      <form onSubmit={handleRegister}>
        <input name="username" placeholder="Username" onChange={onChange} required />
        <input name="password" type="password" placeholder="Password" onChange={onChange} required />
        <select name="role" onChange={onChange} value={data.role}>
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button type="submit">Register</button>
      </form>
      <div className="message">{message}</div>
      <div className="error">{error}</div>
      <Link to="/login"><button>Back to Login</button></Link>
    </div>
  );
}

export default RegisterPage;
