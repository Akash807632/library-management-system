import React, { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import AdminHome from "./components/AdminHome";
import UserHome from "./components/UserHome";

export default function App() {
  const [auth, setAuth] = useState(null);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<LoginPage setAuth={setAuth} />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/admin/*"
        element={
          auth && auth.role === "ADMIN" ? (
            <AdminHome auth={auth} logout={() => setAuth(null)} />
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="/user/*"
        element={
          auth && auth.role === "USER" ? (
            <UserHome auth={auth} logout={() => setAuth(null)} />
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
}
