import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function LoginPage({ setAuth }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get("http://localhost:8081/api/users", {
        auth: { username, password }
      });
      const user = res.data.find(u => u.username === username);
      if (user) {
        setAuth({ username, password, role: user.role, userId: user.id });
        if (user.role === "ADMIN") navigate("/admin");
        if (user.role === "USER") navigate("/user");
      } else setError("User not found.");
    } catch {
      setError("Invalid login.");
    }
  };

  return (
    <div className="container">
      <h2>Library Login</h2>
      <form onSubmit={handleLogin}>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
      <div className="error">{error}</div>
      <Link to="/register"><button>Register</button></Link>
    </div>
  );
}

export default LoginPage;
