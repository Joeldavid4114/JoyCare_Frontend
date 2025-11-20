import React, { useEffect, useState, useContext } from 'react';
import api from '../api/axiosConfig';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const { user } = useContext(AuthContext);

  // ⭐ FEEDBACK STATES
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (!user) return;
    api.get(`/bookings/user/${user.id}`)
      .then(res => setBookings(res.data))
      .catch(err => console.error(err));
  }, [user]);

  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.delete(`/bookings/${id}`);
      setBookings(bookings.filter(b => b.id !== id));
    } catch (err) {
      console.error(err);
      alert('Could not cancel');
    }
  };

  const getEmailStatusTag = (status) => {
    if (!status) {
      return <span className="badge bg-secondary ms-2">Email: Pending</span>;
    }
    if (status === "SENT") {
      return <span className="badge bg-success ms-2">Email Sent ✔</span>;
    }
    if (status === "FAILED") {
      return <span className="badge bg-danger ms-2">Email Failed ❌</span>;
    }
    return null;
  };

  // ⭐ SUBMIT FEEDBACK
  const submitFeedback = async () => {
    if (!rating) return alert("Please select rating");

    try {
      await api.post("/feedback/add", {
        bookingId: selectedBooking,
        rating,
        comment
      });

      alert("Thank you for your feedback!");
      setSelectedBooking(null);
      setRating("");
      setComment("");
    } catch (err) {
      console.error(err);
      alert("Could not submit feedback");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="fw-bold text-primary mb-4">Your Bookings</h2>

      {bookings.length === 0 && (
        <p className="text-muted">No bookings found.</p>
      )}

      <div className="list-group">
        {bookings.map(b => (
          <div 
            key={b.id} 
            className="list-group-item shadow-sm mb-2 rounded d-flex justify-content-between align-items-center"
          >
            <div>
              <strong className="text-dark">{b.service?.name || 'Service'}</strong>
              <div className="text-muted small">
                {new Date(b.dateTime).toLocaleString()}
              </div>

              <div className="mt-1">
                <span className="badge bg-info text-dark">
                  Status: {b.status}
                </span>

                {getEmailStatusTag(b.emailStatus)}
              </div>

              {/* ⭐ FEEDBACK BUTTON (only after payment) */}
              {b.payment && (
                <button
                  className="btn btn-sm btn-warning mt-2"
                  onClick={() => setSelectedBooking(b.id)}
                >
                  Give Feedback ⭐
                </button>
              )}
            </div>

            <div>
              {!b.payment && (
                <Link 
                  className="btn btn-sm btn-primary me-2" 
                  to={`/payment/${b.id}`}
                >
                  Pay
                </Link>
              )}

              <button 
                className="btn btn-sm btn-danger" 
                onClick={() => cancelBooking(b.id)}
              >
                Cancel
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ⭐ FEEDBACK MODAL ⭐ */}
      {selectedBooking && (
        <div className="feedback-modal-backdrop">
          <div className="feedback-modal">
            <h4 className="text-primary fw-bold mb-3">Rate Your Experience</h4>

            <select
              className="form-select mb-3"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="">Select rating</option>
              <option value="1">1 ⭐</option>
              <option value="2">2 ⭐⭐</option>
              <option value="3">3 ⭐⭐⭐</option>
              <option value="4">4 ⭐⭐⭐⭐</option>
              <option value="5">5 ⭐⭐⭐⭐⭐</option>
            </select>

            <textarea
              className="form-control mb-3"
              placeholder="Write your feedback..."
              rows="3"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>

            <button className="btn btn-primary w-100 mb-2" onClick={submitFeedback}>
              Submit Feedback
            </button>

            <button 
              className="btn btn-secondary w-100"
              onClick={() => setSelectedBooking(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
