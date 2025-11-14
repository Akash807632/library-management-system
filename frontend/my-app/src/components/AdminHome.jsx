import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import BookList from "./BookList";
import AddBookForm from "./AddBookForm";
import UpdateBookForm from "./UpdateBookForm";
import MembershipList from "./MembershipList";
import AddMembershipForm from "./AddMembershipForm";
import UpdateMembershipForm from "./UpdateMembershipForm";
import UserList from "./UserList";
import AddUserForm from "./AddUserForm";
import IssueBookForm from "./IssueBookForm";
import ReturnBookForm from "./ReturnBookForm";
import PayFineForm from "./PayFineForm";
import ReportsPage from "./ReportsPage";

export default function AdminHome({ auth, logout }) {
  return (
    <div className="container">
      <Navbar prefix="/admin" role="ADMIN" logout={logout} />
      <Routes>
        <Route path="/" element={<div>Welcome (ADMIN): {auth.username}</div>} />
        <Route path="/books" element={<BookList auth={auth} />} />
        <Route path="/addBook" element={<AddBookForm auth={auth} />} />
        <Route path="/updateBook" element={<UpdateBookForm auth={auth} />} />
        <Route path="/memberships" element={<MembershipList auth={auth} />} />
        <Route path="/addMembership" element={<AddMembershipForm auth={auth} />} />
        <Route path="/updateMembership" element={<UpdateMembershipForm auth={auth} />} />
        <Route path="/users" element={<UserList auth={auth} />} />
        <Route path="/addUser" element={<AddUserForm auth={auth} />} />
        <Route path="/issue" element={<IssueBookForm auth={auth} />} />
        <Route path="/return" element={<ReturnBookForm auth={auth} />} />
        <Route path="/payFine" element={<PayFineForm auth={auth} />} />
        <Route path="/reports" element={<ReportsPage auth={auth} />} />
      </Routes>
    </div>
  );
}
