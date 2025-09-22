import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { logout } from "../features/auth/authSlice";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 20px",
        backgroundColor: "#282c34",
        color: "white",
      }}
    >
      <h1>DevBook</h1>
      <nav>
        <Link to="/feed" style={{ marginRight: "15px", color: "white" }}>
          Feed
        </Link>
        <Link to="/profile" style={{ marginRight: "15px", color: "white" }}>
          Profile
        </Link>
        <Link to="/users" style={{ marginRight: "15px", color: "white" }}>
          Users
        </Link>
      </nav>
      <div>
        {user ? (
          <>
            <span style={{ marginRight: "10px" }}>Hello, {user}</span>
            <button onClick={handleLogout} style={{ cursor: "pointer" }}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" style={{ color: "white" }}>
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
