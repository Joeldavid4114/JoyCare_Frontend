import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import { AuthContext } from "../context/AuthContext";

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [service, setService] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");

  useEffect(() => {
    api.get(`/services/${id}`)   // ✔ FIXED (correct API)
      .then(res => setService(res.data))
      .catch(err => console.error("Fetch error:", err));
  }, [id]);

  const handleBooking = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (!selectedSlot) {
      alert("Please select a time slot!");
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    const slotMap = {
      "09:00 AM": "09:00:00",
      "11:00 AM": "11:00:00",
      "01:00 PM": "13:00:00",
      "04:00 PM": "16:00:00"
    };

    const dateTime = `${today}T${slotMap[selectedSlot]}`;

    try {
      const payload = {
        user: { id: user.id },
        service: { id: service.id },
        status: "CREATED",
        dateTime
      };

      const res = await api.post("/bookings/createBooking", payload);  // ✔ FIXED
      navigate(`/payment/${res.data.id}`);
    } catch (err) {
      console.error("Booking error:", err);
      alert("Booking failed!");
    }
  };

  if (!service) return <h3 className="text-center mt-5">Loading...</h3>;

  return (
    <div className="container mt-5">
      <h2>{service.name}</h2>
      <p>{service.description}</p>

      <p><strong>Duration:</strong> {service.duration} mins</p>
      <p><strong>Price:</strong> ₹{service.price}</p>

      <h5>Select Time Slot</h5>
      <select
        className="form-select w-50"
        value={selectedSlot}
        onChange={(e) => setSelectedSlot(e.target.value)}
      >
        <option value="">Choose</option>
        <option value="09:00 AM">09:00 AM</option>
        <option value="11:00 AM">11:00 AM</option>
        <option value="01:00 PM">01:00 PM</option>
        <option value="04:00 PM">04:00 PM</option>
      </select>

      <button className="btn btn-primary mt-4" onClick={handleBooking}>
        Book Now
      </button>
    </div>
  );
}
