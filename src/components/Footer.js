import React from "react";
import { Link, useNavigate} from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const navigate = useNavigate();

 const handleNavigate = () => {
    navigate("/");
 } 

  return (
    <footer className="joycare-footer text-white pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row gy-4">
          {/* About Section */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">About JoyCare</h5>
            <p className="small text-light">
              JoyCare connects compassion with technology — offering elder care,
              home support, and essential delivery services with love and trust.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="footer-link"
              onClick={handleNavigate}
              >
              
                 Home 
              </li>
              <li>
                <Link to="/services" className="footer-link">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/reports" className="footer-link">
                  Reports
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4">
            <h5 className="fw-bold mb-3">Get in Touch</h5>
            <p className="small mb-1">
              📍 23 Joy Street, Chennai, Tamil Nadu
            </p>
            <p className="small mb-1">📞 +91 98765 43210</p>
            <p className="small">📧 support@joycare.in</p>

            <div className="social-icons mt-3">
              <a
                href="https://facebook.com"
                className="footer-social mx-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="https://instagram.com"
                className="footer-social mx-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="https://twitter.com"
                className="footer-social mx-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-twitter"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-light mt-4" />

        <div className="text-center small text-light">
          © {new Date().getFullYear()} JoyCare. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
