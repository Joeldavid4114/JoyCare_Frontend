import React, { useEffect, useState, useContext } from "react";
import api from "../api/axiosConfig";
import { AuthContext } from "../context/AuthContext";

export default function Reports() {
  const { user } = useContext(AuthContext);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/reports/user/${user.id}`);
      setReports(res.data);
    } catch (err) {
      console.error("Report fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchReports();
    }
  }, [user]);

  if (loading) return <h4 className="text-center mt-5">Loading Reports...</h4>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-primary">
        <i className="bi bi-file-earmark-bar-graph me-2"></i>
        Your Reports
      </h2>

      {reports.length === 0 ? (
        <p className="text-muted">No reports available.</p>
      ) : (
        <div className="table-responsive shadow-sm">
          <table className="table table-striped">
            <thead className="table-primary">
              <tr>
                <th>Booking ID</th>
                <th>Service</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Payment ID</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.bookingId}>
                  <td>{r.bookingId}</td>
                  <td>{r.serviceName}</td>
                  <td>{r.dateTime}</td>
                  <td>{r.status}</td>
                  <td>₹{r.amount}</td>
                  <td>{r.paymentId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
