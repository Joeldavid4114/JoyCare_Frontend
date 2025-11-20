import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get("/services/allServices");

        if (Array.isArray(res.data)) {
          setServices(res.data);
        } else if (res.data && Array.isArray(res.data.services)) {
          setServices(res.data.services);
        } else {
          setServices([]);
        }
      } catch (err) {
        console.error("Error fetching services:", err);
        setError("Failed to load services. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // ⭐ Corrected service details navigation
  const handleBook = (serviceId) => {
    navigate(`/services/${serviceId}`); // ← FIXED!!!
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading services...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger text-center mt-5">{error}</div>;
  }

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">
        <i className="bi bi-gear-wide-connected me-2"></i>Available Services
      </h2>

      <div className="row">
        {services.map((s) => (
          <div className="col-md-4 mb-4" key={s.id}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-primary fw-bold">{s.name}</h5>
                <p className="card-text text-muted">{s.description}</p>
                <p><strong>Duration:</strong> {s.duration} mins</p>
                <p><strong>Price:</strong> ₹{s.price}</p>

                <button
                  className="btn btn-primary mt-auto"
                  onClick={() => handleBook(s.id)}
                >
                  <i className="bi bi-calendar-check me-1"></i> Book Slot
                </button>
              </div>
            </div>
          </div>
        ))}

        {services.length === 0 && (
          <div className="text-center text-muted mt-5">
            <i className="bi bi-info-circle me-2"></i>
            No services available.
          </div>
        )}
      </div>
    </div>
  );
}
