import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/StudentSignUp.css";

function StudentSignUp() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const validatePassword = (pwd) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return regex.test(pwd);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validatePassword(password)) {
      setError(
        "Password should contain 8 chars (1 capital, 1 number, 1 special char)"
      );
      return;
    }
    setError("");
    alert("Student Registered Successfully!");
    navigate("/");
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 className="signup-title">Sign Up</h2>
        <p className="signup-subtitle">
          Register yourself and password to access your account.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="signup-grid">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Father Name" required />
            <input type="text" placeholder="Last Name" required />
            <input type="text" placeholder="Mother Name" required />
            <input type="text" placeholder="Student ID" required />
            <input type="text" placeholder="Enrollment Number" required />
            <input type="email" placeholder="Email" required />
            <input type="text" placeholder="Phone Number" required />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input type="password" placeholder="Confirm Password" required />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn register-btn">
            Register
          </button>
          <button
            type="button"
            className="btn login-btn"
            onClick={() => navigate("/")}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default StudentSignUp;
