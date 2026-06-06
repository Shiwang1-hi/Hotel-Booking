import { useEffect, useState } from "react";
import API from "../api";

function Profile() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, bookingsRes] = await Promise.all([
          API.get("/users/me"),
          API.get("/bookings/my"),
        ]);
        setUser(userRes.data);
        setForm({ name: userRes.data.name, email: userRes.data.email });
        setBookings(bookingsRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await API.put("/users/me", form);
      setUser({ ...user, ...form });
      setEditMode(false);
      alert("Profile updated ✅");
    } catch (err) {
      alert("Update failed");
    }
  };

  if (loading) return <div style={styles.loader}>Loading Profile...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* PROFILE CARD */}
        <div style={styles.profileCard}>
          <div style={styles.avatar}>{user.name?.charAt(0).toUpperCase()}</div>

          {!editMode ? (
            <>
              <h2 style={styles.name}>{user.name}</h2>
              <p style={styles.email}>{user.email}</p>
              <span style={styles.badge}>USER</span>
              <button style={styles.editBtn} onClick={() => setEditMode(true)}>
                ✏️ Update Profile
              </button>
            </>
          ) : (
            <form onSubmit={handleUpdate} style={styles.editForm}>
              <label style={styles.label}>Name</label>
              <input style={styles.input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <label style={styles.label}>Email</label>
              <input style={styles.input} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <div style={styles.editActions}>
                <button type="submit" style={styles.saveBtn}>Save</button>
                <button type="button" style={styles.cancelBtn} onClick={() => setEditMode(false)}>Cancel</button>
              </div>
            </form>
          )}
        </div>

        {/* STATS */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <span style={{ fontSize: "1.8rem" }}>📅</span>
            <h3 style={styles.statVal}>{bookings.length}</h3>
            <p style={styles.statLabel}>Total Bookings</p>
          </div>
          <div style={styles.statCard}>
            <span style={{ fontSize: "1.8rem" }}>✅</span>
            <h3 style={styles.statVal}>{bookings.filter((b) => b.status === "confirmed").length}</h3>
            <p style={styles.statLabel}>Confirmed</p>
          </div>
          <div style={styles.statCard}>
            <span style={{ fontSize: "1.8rem" }}>❌</span>
            <h3 style={styles.statVal}>{bookings.filter((b) => b.status === "cancelled").length}</h3>
            <p style={styles.statLabel}>Cancelled</p>
          </div>
        </div>

        {/* ABOUT */}
        <div style={styles.aboutCard}>
          <h3 style={styles.sectionTitle}>About WanderStay</h3>
          <p style={styles.aboutText}>
            <strong>WanderStay</strong> is your trusted platform for finding and booking the best hotel stays across India.
            Browse hundreds of verified properties, compare room types and prices, and book instantly — all in one place.
          </p>
          <div style={styles.aboutGrid}>
            {[
              { icon: "🏨", title: "Verified Hotels", desc: "All properties are verified and reviewed." },
              { icon: "💰", title: "Best Prices", desc: "Compare prices and find the best deals." },
              { icon: "📅", title: "Easy Booking", desc: "Book and manage your stays with ease." },
              { icon: "📞", title: "24/7 Support", desc: "support@wanderstay.com" },
            ].map((item, i) => (
              <div key={i} style={styles.aboutItem}>
                <span style={{ fontSize: "1.6rem" }}>{item.icon}</span>
                <div>
                  <h4 style={styles.aboutTitle}>{item.title}</h4>
                  <p style={styles.aboutDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Profile;

const styles = {
  page: { background: "#f8fafc", minHeight: "100vh", padding: "40px 20px", fontFamily: "'Inter', sans-serif" },
  container: { maxWidth: "860px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" },
  loader: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", color: "#64748b" },
  profileCard: { background: "#fff", borderRadius: "20px", padding: "40px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid #e2e8f0" },
  avatar: { width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #2563eb)", color: "#fff", fontSize: "2rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" },
  name: { fontSize: "1.6rem", fontWeight: 700, color: "#0f172a", margin: "0 0 4px" },
  email: { color: "#64748b", margin: "0 0 12px" },
  badge: { display: "inline-block", background: "#eff6ff", color: "#2563eb", padding: "4px 14px", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 700, marginBottom: "20px" },
  editBtn: { display: "block", margin: "0 auto", padding: "10px 24px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "10px", fontWeight: 600, cursor: "pointer" },
  editForm: { textAlign: "left", maxWidth: "400px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "8px" },
  label: { fontSize: "0.85rem", fontWeight: 600, color: "#334155" },
  input: { padding: "10px 14px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "0.95rem", marginBottom: "8px" },
  editActions: { display: "flex", gap: "10px" },
  saveBtn: { flex: 1, padding: "10px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" },
  cancelBtn: { flex: 1, padding: "10px", background: "#e2e8f0", color: "#0f172a", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" },
  statCard: { background: "#fff", borderRadius: "16px", padding: "24px", textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", border: "1px solid #e2e8f0" },
  statVal: { fontSize: "1.6rem", fontWeight: 700, color: "#0f172a", margin: "8px 0 4px" },
  statLabel: { color: "#64748b", fontSize: "0.85rem", margin: 0 },
  aboutCard: { background: "#fff", borderRadius: "16px", padding: "28px", border: "1px solid #e2e8f0" },
  sectionTitle: { fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", marginBottom: "12px" },
  aboutText: { color: "#475569", lineHeight: 1.7, marginBottom: "24px" },
  aboutGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" },
  aboutItem: { display: "flex", gap: "14px", alignItems: "flex-start" },
  aboutTitle: { margin: "0 0 4px", fontSize: "0.95rem", fontWeight: 600, color: "#1e293b" },
  aboutDesc: { margin: 0, fontSize: "0.82rem", color: "#64748b", lineHeight: 1.5 },
};