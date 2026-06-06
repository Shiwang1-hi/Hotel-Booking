import { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import API from "../api";

function CreateBooking() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [dates, setDates] = useState({ checkIn: "", checkOut: "" });
  const [loading, setLoading] = useState(false);

  const selectedRooms = state?.selectedRooms || [];
  const pricePerNight = state?.totalPrice || 0;

  const days =
    dates.checkIn && dates.checkOut
      ? Math.max(1, Math.round(
          (new Date(dates.checkOut) - new Date(dates.checkIn)) /
          (1000 * 60 * 60 * 24)
        ))
      : 0;

  const grandTotal = pricePerNight * days;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (new Date(dates.checkOut) <= new Date(dates.checkIn)) {
      return alert("Check-out must be after check-in");
    }
    setLoading(true);
    try {
      // One API call per room × qty — backend decrements availableRooms each time
      const bookingPromises = selectedRooms.flatMap((room) =>
        Array.from({ length: room.qty }, () =>
          API.post("/bookings", {
            listingId: id,
            roomType: room.type,
            checkIn: dates.checkIn,
            checkOut: dates.checkOut,
          })
        )
      );
      await Promise.all(bookingPromises);
      alert(`${bookingPromises.length} room(s) booked successfully! ✅`);
      navigate("/my-bookings");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (!selectedRooms.length) {
    navigate(-1);
    return null;
  }

  const totalRoomsCount = selectedRooms.reduce((a, r) => a + r.qty, 0);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <button style={styles.backBtn} onClick={() => navigate(-1)}>
          ← Change Rooms
        </button>
        <h2 style={styles.title}>Confirm Booking</h2>

        {/* Selected rooms summary */}
        <div style={styles.summary}>
          <p style={styles.summaryHeading}>Selected Rooms</p>
          {selectedRooms.map((room, i) => (
            <div key={i} style={styles.roomRow}>
              <div>
                <span style={styles.roomName}>{room.type}</span>
                <span style={styles.roomQty}> × {room.qty}</span>
              </div>
              <span style={styles.roomAmt}>₹{room.price * room.qty}/night</span>
            </div>
          ))}
          <div style={styles.divider} />
          <div style={styles.roomRow}>
            <span style={styles.totalLabel}>Per night</span>
            <span style={styles.totalAmt}>₹{pricePerNight}</span>
          </div>
        </div>

        {/* Date selection */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.dateGrid}>
            <div style={styles.field}>
              <label style={styles.label}>Check In</label>
              <input
                type="date"
                style={styles.input}
                min={new Date().toISOString().split("T")[0]}
                value={dates.checkIn}
                onChange={(e) => setDates({ ...dates, checkIn: e.target.value })}
                required
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Check Out</label>
              <input
                type="date"
                style={styles.input}
                min={dates.checkIn || new Date().toISOString().split("T")[0]}
                value={dates.checkOut}
                onChange={(e) => setDates({ ...dates, checkOut: e.target.value })}
                required
              />
            </div>
          </div>

          {days > 0 && (
            <div style={styles.grandTotal}>
              <span style={styles.nightsText}>
                {totalRoomsCount} room{totalRoomsCount > 1 ? "s" : ""} × {days} night{days > 1 ? "s" : ""}
              </span>
              <span style={styles.grandAmt}>₹{grandTotal}</span>
            </div>
          )}

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Booking..." : `Confirm ${totalRoomsCount} Room${totalRoomsCount > 1 ? "s" : ""}`}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateBooking;

const styles = {
  page: { minHeight: "100vh", background: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" },
  card: { background: "#fff", borderRadius: "20px", padding: "36px", width: "100%", maxWidth: "500px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)" },
  backBtn: { background: "none", border: "none", cursor: "pointer", color: "#2563eb", fontWeight: 600, fontSize: "0.9rem", marginBottom: "16px", padding: 0 },
  title: { fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", marginBottom: "20px" },
  summary: { background: "#f8fafc", borderRadius: "12px", padding: "16px", marginBottom: "24px", border: "1px solid #e2e8f0" },
  summaryHeading: { fontSize: "0.75rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", margin: "0 0 12px" },
  roomRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" },
  roomName: { fontWeight: 600, color: "#0f172a" },
  roomQty: { color: "#64748b", fontSize: "0.9rem" },
  roomAmt: { fontWeight: 700, color: "#2563eb" },
  divider: { borderTop: "1px solid #e2e8f0", margin: "12px 0" },
  totalLabel: { fontWeight: 600, color: "#0f172a" },
  totalAmt: { fontWeight: 800, color: "#0f172a" },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  dateGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "0.82rem", fontWeight: 600, color: "#334155" },
  input: { padding: "11px 14px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "0.95rem" },
  grandTotal: { background: "#eff6ff", borderRadius: "10px", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  nightsText: { color: "#3b82f6", fontWeight: 600, fontSize: "0.9rem" },
  grandAmt: { fontWeight: 800, fontSize: "1.15rem", color: "#1e40af" },
  btn: { padding: "14px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "12px", fontWeight: 700, fontSize: "1rem", cursor: "pointer" },
};