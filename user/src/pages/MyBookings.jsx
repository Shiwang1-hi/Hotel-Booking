import { useEffect, useState } from "react";
import API from "../api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("confirmed"); // 🔥 NEW

  useEffect(() => {
    API.get("/bookings/my")
      .then((res) => setBookings(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;
    try {
      await API.put(`/bookings/${id}/cancel`);
      setBookings(bookings.map((b) =>
        b._id === id ? { ...b, status: "cancelled" } : b
      ));
    } catch (err) {
      alert(err.response?.data?.message || "Cancel failed");
    }
  };

  // 🔥 FILTER LOGIC
  const filteredBookings =
    filter === "history"
      ? bookings
      : bookings.filter((b) => b.status === "confirmed");

  if (loading) return <div style={styles.loader}>Loading bookings...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>My Bookings</h2>

        {/* 🔥 FILTER BUTTONS */}
        <div style={styles.tabs}>
          <button
            style={{
              ...styles.tab,
              background: filter === "confirmed" ? "#0f172a" : "#e2e8f0",
              color: filter === "confirmed" ? "#fff" : "#000",
            }}
            onClick={() => setFilter("confirmed")}
          >
            Active
          </button>

          <button
            style={{
              ...styles.tab,
              background: filter === "history" ? "#0f172a" : "#e2e8f0",
              color: filter === "history" ? "#fff" : "#000",
            }}
            onClick={() => setFilter("history")}
          >
            History
          </button>
        </div>

        {filteredBookings.length === 0 ? (
          <div style={styles.empty}>
            <h3>No bookings found</h3>
          </div>
        ) : (
          <div style={styles.list}>
            {filteredBookings.map((b) => (
              <div key={b._id} style={styles.card}>
                <div style={styles.cardLeft}>
                  <h3 style={styles.hotelName}>{b.listing?.title}</h3>
                  <p style={styles.location}>📍 {b.listing?.location}</p>

                  <div style={styles.details}>
                    <span style={styles.detail}>Room: {b.roomType}</span>
                    <span style={styles.detail}>
                      Check-In: {new Date(b.checkIn).toLocaleDateString()}
                    </span>
                    <span style={styles.detail}>
                      Check-Out: {new Date(b.checkOut).toLocaleDateString()}
                    </span>
                    <span style={styles.detail}>₹{b.totalPrice}</span>
                  </div>
                </div>

                <div style={styles.cardRight}>
                  <span
                    style={{
                      ...styles.statusBadge,
                      background:
                        b.status === "confirmed"
                          ? "#ecfdf5"
                          : "#fef2f2",
                      color:
                        b.status === "confirmed"
                          ? "#16a34a"
                          : "#dc2626",
                    }}
                  >
                    {b.status.toUpperCase()}
                  </span>

                  {/* 🔥 SHOW CANCEL ONLY IF CONFIRMED */}
                  {b.status === "confirmed" && (
                    <button
                      style={styles.cancelBtn}
                      onClick={() => cancelBooking(b._id)}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;

const styles = {
  page: { minHeight: "100vh", background: "#f8fafc", padding: "40px 20px" },
  container: { maxWidth: "900px", margin: "0 auto" },
  title: { fontSize: "1.8rem", fontWeight: 800, color: "#0f172a", marginBottom: "28px" },
  loader: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", color: "#64748b" },
  empty: { textAlign: "center", padding: "80px 20px", background: "#fff", borderRadius: "20px", border: "2px dashed #e2e8f0" },
  list: { display: "flex", flexDirection: "column", gap: "16px" },
  card: { background: "#fff", borderRadius: "16px", padding: "24px", border: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "20px", flexWrap: "wrap" },
  cardLeft: { flex: 1 },
  cardRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "12px" },
  hotelName: { fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "0 0 4px" },
  location: { color: "#64748b", fontSize: "0.85rem", marginBottom: "12px" },
  details: { display: "flex", flexWrap: "wrap", gap: "10px" },
  detail: { fontSize: "0.85rem", color: "#475569", background: "#f1f5f9", padding: "4px 10px", borderRadius: "6px" },
  statusBadge: { padding: "4px 14px", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 700 },
  cancelBtn: { padding: "8px 16px", background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" },
  tabs: {
  display: "flex",
  gap: "10px",
  marginBottom: "20px",
},

tab: {
  padding: "8px 16px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: 600,
},
};