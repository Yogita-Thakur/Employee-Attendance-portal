import React from "react";

export default function UserManagement() {
  const users = [
    { id: 1, name: "Alice", role: "Employee" },
    { id: 2, name: "Bob", role: "Manager" }
  ];

  return (
    <div>
      <h2>User Management</h2>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name} - {u.role}</li>
        ))}
      </ul>
      <button>Create User</button>
      <button>Deactivate User</button>
    </div>
  );
}
