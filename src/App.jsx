import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import StudentSignUp from "./pages/StudentSignUp";
import AdminSignUp from "./pages/AdminSignUp";
import ForgotPassword from "./pages/ForgotPassword";
import AdminStudent from "./pages/AdminStudent";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<StudentSignUp />} />
        <Route path="/admin-signup" element={<AdminSignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/AdminStudent" element={<AdminStudent />}></Route>
      </Routes>
    </Router>
  );
}

export default App;
