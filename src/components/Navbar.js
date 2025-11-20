import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../components/Navbar.css";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("jwt");
 
  const [services, setServices] = useState([]);
  const { user, logout } = useContext(AuthContext); 

  useEffect(() => {
    api
      .get("/services/allServices")
      .then((response) => {
        const data = response.data;

        if (Array.isArray(data)) {
          setServices(data);
        } else if (data && Array.isArray(data.services)) {
          setServices(data.services);
        } else {
          setServices([]);
        }
      })
      .catch(() => setServices([]));
  }, []);

// const handleLogout = () => {
//   localStorage.removeItem("jwt");
//   localStorage.removeItem("user");
//   navigate("/");   // ✔ Go to Home page
// };

// const { logout } = useContext(AuthContext);

const handleLogout = () => {
  logout();      // clears state + localStorage
  navigate("/"); // go home after logout
};



  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top py-3">
      <div className="container-fluid">

        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <i className="bi bi-heart-pulse-fill text-primary fs-3 me-2"></i>
          <span className="fw-bold fs-4 text-primary">JoyCare</span>
        </Link>

        {/* Mobile Toggle */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Items */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">

            {/* HOME */}
            <li className="nav-item">
              <Link className="nav-link" to="/">
                <i className="bi bi-house-door me-1"></i> Home
              </Link>
            </li>

            {/* SERVICES DROPDOWN */}
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                <i className="bi bi-gear-wide-connected me-1"></i> Services
              </a>

              <ul className="dropdown-menu">

                {/* LIST OF SERVICES */}
                {services.length > 0 ? (
                  services.map((service) => (
                    <li key={service.id}>
                      {/* ⭐ FIXED ROUTE: /services/:id */}
                      <Link className="dropdown-item" to={`/services/${service.id}`}>
                        {service.name}
                      </Link>
                    </li>
                  ))
                ) : (
                  <li>
                    <span className="dropdown-item text-muted">No services found</span>
                  </li>
                )}

                <li><hr className="dropdown-divider" /></li>

                {/* VIEW ALL */}
                <li>
                  <Link className="dropdown-item text-primary" to="/services">
                    View All Services →
                  </Link>
                </li>
              </ul>
            </li>

            {/* USER LOGGED IN */}
            {token && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/bookings">
                    <i className="bi bi-calendar-check me-1"></i> Bookings
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/reports">
                    <i className="bi bi-file-earmark-text me-1"></i> Reports
                  </Link>
                </li>
              </>
            )}

            {/* ADMIN ONLY */}
            {user?.role === "ADMIN" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin">
                  <i className="bi bi-speedometer2 me-1"></i> Admin Dashboard
                </Link>
              </li>
            )}

            {/* LOGIN / LOGOUT BUTTONS */}
            {!token ? (
              <>
                <li className="nav-item">
                  <Link className="btn btn-outline-primary ms-3 px-3" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary text-white ms-2 px-3" to="/register">
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button className="btn btn-danger ms-3 px-3" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
