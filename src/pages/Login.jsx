import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const [role, setRole] = useState("student");
  const [idValue, setIdValue] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const validatePassword = (pwd) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    return regex.test(pwd);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validatePassword(password)) {
      setError(
        "Password must be at least 8 characters, include 1 uppercase, 1 lowercase, and 1 special character."
      );
      return;
    }
    setError("");
    alert(`Logging in as ${role.toUpperCase()} with ID: ${idValue}`);
  };

  const handleSignUp = () => {
    if (role === "student") navigate("/signup");
    else navigate("/admin-signup");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>
        <p className="login-subtitle">
          Enter your ID and password to access your account.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{role === "student" ? "Student ID" : "Admin ID"}</label>
            <div className="id-input-wrapper">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="id-select-inside"
              >
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
              <input
                type="text"
                value={idValue}
                onChange={(e) => setIdValue(e.target.value)}
                placeholder={role === "student" ? "Student ID" : "Admin ID"}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              required
            />
            <p
              className="forgot-password"
              onClick={() => navigate("/forgot-password")}
            >
              Forgot Password?
            </p>
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn login-btn">
            Login
          </button>
          <button
            type="button"
            className="btn signup-btn"
            onClick={handleSignUp}
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
