import React from "react";
import { useGetUsersQuery } from "../services/api";

const Users: React.FC = () => {
  const { data: users, isLoading } = useGetUsersQuery();

  if (isLoading) return <p>Loading users...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Users</h2>
      <ul>
        {users?.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
