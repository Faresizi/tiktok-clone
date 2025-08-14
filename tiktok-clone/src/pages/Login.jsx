import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username.trim()) {
      localStorage.setItem("username", username);
      navigate("/");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <input 
        value={username} 
        onChange={e => setUsername(e.target.value)} 
        placeholder="Enter username" 
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
