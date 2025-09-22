import React from "react";
import { useAppSelector } from "../hooks";

const Profile: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Profile</h2>
      {user ? <p>Welcome, {user}</p> : <p>No user logged in</p>}
    </div>
  );
};

export default Profile;
