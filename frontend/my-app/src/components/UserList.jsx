import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList({ auth }) {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:8081/api/users", {
      auth: { username: auth.username, password: auth.password }
    }).then(res => setUsers(res.data));
  }, [auth]);
  return (
    <div>
      <h3>User List</h3>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            ID: {u.id}, {u.username}, Role: {u.role}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
