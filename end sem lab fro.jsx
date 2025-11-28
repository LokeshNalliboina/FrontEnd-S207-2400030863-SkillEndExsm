// App.js
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (user.trim() !== "") {
      localStorage.setItem("auth", "true");
      navigate("/dashboard");
    } else {
      alert("Enter valid username!");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Student Login</h2>
      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setUser(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

function Dashboard() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Welcome to Student Dashboard</h1>
      <p>Only authenticated users can access this page.</p>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const isAuth = localStorage.getItem("auth");
  return isAuth ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
