import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../pages/Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    role: "USER", // ⭐ Default role
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("Please fill all required fields!");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        address: form.address,
        role: form.role, // ⭐ Send role
      };

      const res = await api.post("/auth/register", payload);

      if (res.status === 200) {
        alert("Registration Successful!");
        navigate("/login");
      }
    } catch (err) {
      console.error("Registration error:", err);

      if (err.response?.status === 409) {
        setError("User already exists!");
      } else if (err.response?.status === 400) {
        setError("Invalid input. Check your values.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page d-flex align-items-center justify-content-center vh-100">
      <div className="register-container p-5 rounded-4 shadow-lg text-center">
        <div className="register-header mb-4">
          <i className="bi bi-people-fill text-primary fs-1"></i>
          <h2 className="fw-bold mt-2 text-primary">Join JoyCare</h2>
          <p className="text-muted mb-0">Create an account to continue</p>
        </div>

        <form onSubmit={handleRegister}>
          {/* Full Name */}
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Full Name</label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-person text-primary"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Email</label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-envelope text-primary"></i>
              </span>
              <input
                type="email"
                className="form-control border-start-0"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-lock text-primary"></i>
              </span>
              <input
                type="password"
                className="form-control border-start-0"
                name="password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Phone</label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-telephone text-primary"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                name="phone"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Address */}
          <div className="mb-3 text-start">
            <label className="form-label fw-semibold">Address</label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-geo-alt text-primary"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                name="address"
                placeholder="Enter your address"
                value={form.address}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Hidden Role (USER default) */}
          <input type="hidden" name="role" value={form.role} />

          {error && <div className="alert alert-danger py-2">{error}</div>}

          <button
            type="submit"
            className="btn btn-primary w-100 mt-3 py-2"
            disabled={loading}
          >
            {loading ? "Registering..." : (
              <>
                <i className="bi bi-person-plus-fill me-2"></i> Register
              </>
            )}
          </button>
        </form>

        <div className="mt-4">
          <p className="mb-0">
            Already have an account?{" "}
            <span
              className="text-primary fw-semibold"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/login")}
            >
              Login here
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
