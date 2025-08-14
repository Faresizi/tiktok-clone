import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      backgroundColor: "black",
      color: "white",
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      zIndex: 100
    }}>
      <h1 style={{ fontSize: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          TikTok Clone
        </Link>
      </h1>

      <div>
        {username ? (
          <>
            <span style={{ marginRight: "15px" }}>Hi, {username}</span>
            <button 
              onClick={handleLogout} 
              style={{ background: "crimson", border: "none", color: "white", padding: "5px 10px", cursor: "pointer" }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
