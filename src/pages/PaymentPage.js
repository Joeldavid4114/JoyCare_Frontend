import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

export default function PaymentPage() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Load booking details
  useEffect(() => {
    api
      .get(`/bookings/${bookingId}`)
      .then((res) => setBooking(res.data))
      .catch(() => alert("Could not load booking"));
  }, [bookingId]);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);

      document.body.appendChild(script);
    });
  };

  const handlePay = async () => {
    if (!booking) return;
    setLoading(true);

    try {
      // STEP 1: Create order on backend
      const orderRes = await api.post(`/payment/createOrder/${bookingId}`);
      const order = orderRes.data;

      await loadRazorpayScript();

      // STEP 2: Razorpay modal settings
      const options = {
        key: "rzp_test_RcpF9x2MP2aDFh",
        amount: order.amount,
        currency: order.currency,
        name: "JoyCare",
        description: `Payment for booking #${booking.id}`,
        order_id: order.orderId,

        handler: async function (response) {
          try {
            // STEP 3: Save payment
            const paymentData = {
              booking: { id: booking.id },
              amount: booking.service.price,
              status: "SUCCESS",
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            };

            await api.post("/payments/createPayment", paymentData);

            // STEP 4: Send email
            await api.get(`/notifications/paymentSuccess/${bookingId}`);

            alert("Payment Successful!");

            // STEP 5: Redirect to SERVICES PAGE
            navigate("/services");

          } catch (err) {
            console.error("Post-payment error:", err);
            alert("Payment saved but email failed.");
          }
        },

        prefill: {
          name: booking.user?.name,
          email: booking.user?.email,
          contact: booking.user?.phone,
        },

        notes: { bookingId },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error("PAYMENT ERROR:", err);
      alert("Error initiating payment");
    } finally {
      setLoading(false);
    }
  };

  if (!booking) return <div>Loading booking…</div>;

  return (
    <div className="container mt-4">
      <h3 className="text-primary">Complete Payment</h3>

      <div className="card p-3 mb-3 shadow-sm">
        <p><strong>Service:</strong> {booking.service?.name}</p>
        <p><strong>Amount:</strong> ₹{booking.service?.price}</p>
        <p><strong>Date & Time:</strong> {new Date(booking.dateTime).toLocaleString()}</p>
      </div>

      <button
        className="btn btn-success"
        onClick={handlePay}
        disabled={loading}
      >
        {loading ? "Processing..." : "Pay with Razorpay"}
      </button>
    </div>
  );
}
