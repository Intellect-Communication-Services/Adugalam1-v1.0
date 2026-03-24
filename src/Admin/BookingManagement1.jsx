import { useEffect, useState } from "react";
import "./BookingManagement.css";

export default function BookingManagement() {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const API = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API}/api/admin/bookings/`);
      const data = await res.json();
      setBookings(data.results || []);
    } catch (err) {
      console.error("Failed to fetch bookings", err);
    }
  };

  // ✅ Format Time (optional)
  const formatTime = (time) => {
    if (!time) return "";
    return new Date(`1970-01-01T${time}`).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // 🔹 Refund booking
  const refundBooking = async (id) => {
    if (!window.confirm("Are you sure you want to refund this booking?")) return;

    setLoading(true);

    try {
      const res = await fetch(`${API}/api/admin/bookings/${id}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: "REFUNDED",
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Refund successful");
        fetchBookings();
      } else {
        alert(data.error || "Refund failed");
      }
    } catch (err) {
      console.error("Refund error:", err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-management">

      <h1>Booking Management</h1>
      <p className="subtitle">View and manage all turf bookings</p>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Turf</th>
            <th>Date</th>
            <th>Slot Time</th> {/* ✅ NEW COLUMN */}
            <th>Game</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {bookings.length === 0 ? (
            <tr>
              <td colSpan="9" style={{ textAlign: "center" }}>
                No bookings found
              </td>
            </tr>
          ) : (
            bookings.map((b) => (
              <tr key={b.id}>

                <td>{b.id}</td>
                <td>{b.user?.username}</td>
                <td>{b.turf?.name}</td>
                <td>{b.date}</td>

                {/* ✅ SLOT TIME DISPLAY */}
                <td>
  {b.slots && b.slots.length > 0
    ? b.slots.map((s, i) => (
        <div key={i}>
          {formatTime(s.start_time)} - {formatTime(s.end_time)}
        </div>
      ))
    : "N/A"}
</td>

                <td>
                  {b.game?.name?.replace(/[\[\]"]/g, "")}
                </td>

                <td>₹{b.amount}</td>

                <td>
                  <span className={`status ${b.status?.toLowerCase()}`}>
                    {b.status}
                  </span>
                </td>

                <td>
                  {b.status !== "REFUNDED" && (
                    <button
                      className="refund"
                      disabled={loading}
                      onClick={() => refundBooking(b.id)}
                    >
                      Refund
                    </button>
                  )}

                  <button
                    className="view"
                    onClick={() => setSelectedBooking(b)}
                  >
                    View
                  </button>
                </td>

              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* 🔥 View Modal */}
      {selectedBooking && (
        <div className="modal-overlay">
          <div className="modal">

            <h2>Booking Details</h2>

            <p><b>ID:</b> {selectedBooking.id}</p>
            <p><b>User:</b> {selectedBooking.user?.username}</p>
            <p><b>Turf:</b> {selectedBooking.turf?.name}</p>
            <p><b>Date:</b> {selectedBooking.date}</p>

            {/* ✅ SLOT TIME IN MODAL */}
            <p>
  <b>Slot Time:</b>{" "}
  {selectedBooking.slots && selectedBooking.slots.length > 0
    ? selectedBooking.slots.map((s, i) => (
        <div key={i}>
          {formatTime(s.start_time)} - {formatTime(s.end_time)}
        </div>
      ))
    : "N/A"}
</p>

            <p><b>Game:</b> {selectedBooking.game?.name}</p>
            <p><b>Amount:</b> ₹{selectedBooking.amount}</p>
            <p><b>Status:</b> {selectedBooking.status}</p>

            <button
              className="close"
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