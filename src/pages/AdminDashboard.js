import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    loadUsers();
    loadServices();
    loadBookings();
    loadPayments();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await api.get("/users/all"); // you may use your actual endpoint
      setUsers(res.data);
    } catch (err) {
      console.error("Users fetch error:", err);
    }
  };

  const loadServices = async () => {
    try {
      const res = await api.get("/services/allServices");
      setServices(res.data);
    } catch (err) {
      console.error("Services fetch error:", err);
    }
  };

  const loadBookings = async () => {
    try {
      const res = await api.get("/bookings/allBookings");
      setBookings(res.data);
    } catch (err) {
      console.error("Bookings fetch error:", err);
    }
  };

  const loadPayments = async () => {
    try {
      const res = await api.get("/payments/allPayments");
      setPayments(res.data);
    } catch (err) {
      console.error("Payments fetch error:", err);
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm("Delete this service?")) return;

    try {
      await api.delete(`/services/${id}`);
      setServices(services.filter((s) => s.id !== id));
    } catch (err) {
      console.error(err);
      alert("Could not delete service!");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-primary fw-bold mb-4">
        <i className="bi bi-speedometer2"></i> Admin Dashboard
      </h2>

      {/* Summary Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h5>Total Users</h5>
            <h3 className="text-primary">{users.length}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h5>Total Services</h5>
            <h3 className="text-success">{services.length}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h5>Total Bookings</h5>
            <h3 className="text-warning">{bookings.length}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h5>Total Payments</h5>
            <h3 className="text-danger">{payments.length}</h3>
          </div>
        </div>
      </div>

      {/* USERS TABLE */}
      <div className="card shadow-sm p-3 mt-4">
        <h4 className="text-primary mb-3">Users</h4>
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span className={`badge ${u.role === "ADMIN" ? "bg-danger" : "bg-primary"}`}>
                    {u.role}
                  </span>
                </td>
                <td>{u.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SERVICES TABLE */}
      <div className="card shadow-sm p-3 mt-4">
        <h4 className="text-success mb-3">Services</h4>
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Service Name</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.duration} mins</td>
                <td>₹{s.price}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteService(s.id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BOOKINGS TABLE */}
      <div className="card shadow-sm p-3 mt-4 mb-5">
        <h4 className="text-warning mb-3">Bookings</h4>
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Service</th>
              <th>Date/Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.user?.name}</td>
                <td>{b.service?.name}</td>
                <td>{new Date(b.dateTime).toLocaleString()}</td>
                <td>{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
