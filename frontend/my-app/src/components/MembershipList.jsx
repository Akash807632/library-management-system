import React, { useEffect, useState } from "react";
import axios from "axios";

function MembershipList({ auth }) {
  const [memberships, setMemberships] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:8081/api/memberships", {
      auth: { username: auth.username, password: auth.password }
    }).then(res => setMemberships(res.data));
  }, [auth]);
  return (
    <div>
      <h3>Membership List</h3>
      <ul>
        {memberships.map(m => (
          <li key={m.id}>
            Membership #{m.id}: Duration {m.duration} -- Active: {m.active ? "Yes" : "No"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MembershipList;
