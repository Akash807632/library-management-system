import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import BookList from "./BookList";
import MembershipList from "./MembershipList";
import IssueBookForm from "./IssueBookForm";
import ReturnBookForm from "./ReturnBookForm";
import PayFineForm from "./PayFineForm";
import ReportsPage from "./ReportsPage";

export default function UserHome({ auth, logout }) {
  return (
    <div className="container">
      <Navbar prefix="/user" role="USER" logout={logout} />
      <Routes>
        <Route path="/" element={<div>Welcome (USER): {auth.username}</div>} />
        <Route path="/books" element={<BookList auth={auth} />} />
        <Route path="/memberships" element={<MembershipList auth={auth} />} />
        <Route path="/issue" element={<IssueBookForm auth={auth} />} />
        <Route path="/return" element={<ReturnBookForm auth={auth} />} />
        <Route path="/payFine" element={<PayFineForm auth={auth} />} />
        <Route path="/reports" element={<ReportsPage auth={auth} />} />
      </Routes>
    </div>
  );
}
