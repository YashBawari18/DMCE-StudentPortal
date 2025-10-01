import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminSignUp.css";

function AdminSignUp() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Admin Registered Successfully!");
    navigate("/AdminStudent");
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 className="signup-title">Sign Up</h2>
        <p className="signup-subtitle">
          Register your ID and password to access your account.
        </p>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" required />
          <div className="signup-grid">
            <input type="text" placeholder="Admin ID" required />
            <input type="email" placeholder="Email" required />
          </div>
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />

          <button type="submit" className="btn register-btn">
            Register
          </button>
          <button
            type="button"
            className="btn login-btn"
            onClick={() => navigate("/AdminStudent")}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminSignUp;
