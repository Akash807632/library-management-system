import React from "react";
import { NavLink, useLocation } from "react-router-dom";

export default function Navbar({ prefix, role, logout }) {
  return (
    <div className="navbar">
      <NavLink to={prefix}>Home</NavLink>
      <NavLink to={`${prefix}/books`}>Books</NavLink>
      <NavLink to={`${prefix}/memberships`}>Memberships</NavLink>
      <NavLink to={`${prefix}/issue`}>Issue Book</NavLink>
      <NavLink to={`${prefix}/return`}>Return Book</NavLink>
      <NavLink to={`${prefix}/payFine`}>Pay Fine</NavLink>
      <NavLink to={`${prefix}/reports`}>Reports</NavLink>
      {role === "ADMIN" && (
        <>
          <NavLink to={`${prefix}/addBook`}>Add Book</NavLink>
          <NavLink to={`${prefix}/updateBook`}>Update Book</NavLink>
          <NavLink to={`${prefix}/users`}>Users</NavLink>
          <NavLink to={`${prefix}/addUser`}>Add User</NavLink>
          <NavLink to={`${prefix}/addMembership`}>Add Membership</NavLink>
          <NavLink to={`${prefix}/updateMembership`}>Update Membership</NavLink>
        </>
      )}
      <button style={{ marginLeft: "auto" }} onClick={logout}>Logout</button>
    </div>
  );
}
