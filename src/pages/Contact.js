import React, { useState } from "react";
import api from "../api/axiosConfig";   // ✅ Needed for backend request
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ⭐ Submit to Backend API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/contact/send", form);    // ⭐ Backend connected

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);

      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Error sending message:", err);
      alert("Failed to send message!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-wrapper py-5">

      {/* HEADER */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary">
          Get in Touch with <span className="joycare-gradient">JoyCare</span>
        </h2>
        <p className="text-muted mt-2">
          Have questions? We’re always here to help.
        </p>
      </div>

      <div className="container">
        <div className="row g-4">

          {/* LEFT SECTION */}
          <div className="col-lg-5">
            <div className="info-card p-4 shadow-sm rounded">
              <h5 className="fw-bold mb-3">Contact Information</h5>

              <p className="mb-3">
                <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                23 Joy Street, Chennai, Tamil Nadu
              </p>

              <p className="mb-3">
                <i className="bi bi-telephone-fill text-primary me-2"></i>
                +91 98765 43210
              </p>

              <p className="mb-3">
                <i className="bi bi-envelope-fill text-primary me-2"></i>
                support@joycare.in
              </p>

              <h6 className="mt-4 fw-bold">Follow Us</h6>

              <div className="d-flex align-items-center mt-2">
                <a href="#" className="social-icon facebook">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#" className="social-icon instagram">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#" className="social-icon twitter">
                  <i className="bi bi-twitter"></i>
                </a>
              </div>
            </div>

            {/* MAP */}
            <div className="map-container mt-4 shadow-sm">
              <iframe
                title="JoyCare Location"
                src="https://maps.google.com/maps?q=Chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* RIGHT SECTION – FORM */}
          <div className="col-lg-7">
            <div className="contact-form shadow-sm p-4 rounded">
              <h5 className="fw-bold mb-3">Send Us a Message</h5>

              {submitted && (
                <div className="alert alert-success py-2 text-center">
                  Message sent successfully! 💙
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control form-control-lg"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control form-control-lg"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea
                    name="message"
                    rows="4"
                    className="form-control form-control-lg"
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button
                  className="btn btn-primary w-100 py-2 btn-lg mt-2"
                  disabled={loading}
                >
                  {loading ? "Sending..." : (
                    <>
                      <i className="bi bi-send-fill me-2"></i>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
