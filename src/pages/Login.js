import React, { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../api/axiosConfig";
import { AuthContext } from "../context/AuthContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../components/Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });
      
      const token = res.data.token;
      const user = res.data.user;

      if (!token || !user) {
        setError("Invalid server response.");
        return;
      }

      // Save to Auth Context (handles role normalization)
      login(token, user);

      // Determine user role
      const role = (user.role || "").toUpperCase();

      // 1️⃣ If redirected from protected route
      if (location.state?.from) {
        navigate(location.state.from);
        return;
      }

      // 2️⃣ Admin → Admin Dashboard
      if (role === "ADMIN") {
        navigate("/admin");
        return;
      }

      // 3️⃣ Normal User → Services Page (homepage)
      navigate("/services");

    } catch (err) {
      console.error("Login Error:", err);
      setError("Invalid email or password!");
    }
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center vh-100">
      <div className="login-container p-5 rounded-4 shadow-lg text-center">
        <div className="login-header mb-4">
          <i className="bi bi-heart-pulse-fill text-primary fs-1"></i>
          <h2 className="fw-bold mt-2 text-primary">Welcome Back!</h2>
          <p className="text-muted mb-0">Sign in to continue your JoyCare journey</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Email</label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-envelope text-primary"></i>
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-lock text-primary"></i>
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && <div className="alert alert-danger py-2">{error}</div>}

          <button type="submit" className="btn btn-primary w-100 mt-3">
            <i className="bi bi-box-arrow-in-right me-2"></i> Login
          </button>
        </form>

        <div className="mt-4">
          <p className="mb-0">
            Don’t have an account?{" "}
            <span
              className="text-primary fw-semibold"
              onClick={() => navigate("/register")}
              style={{ cursor: "pointer" }}
            >
              Register here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
