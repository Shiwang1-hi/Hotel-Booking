import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Profile() {
  const [user, setUser] = useState({ name: "", email: "", role: "" });
  const [stats, setStats] = useState({ totalListings: 0, totalBookings: 0 });
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, listingsRes] = await Promise.all([
          API.get("/users/me"),
          API.get("/listings/my"),
        ]);
        setUser(userRes.data);
        setForm({ name: userRes.data.name, email: userRes.data.email });
        setStats({
          totalListings: listingsRes.data.listings.length,
          totalRooms: listingsRes.data.listings.reduce(
            (acc, l) => acc + (l.rooms?.length || 0), 0
          ),
        });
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

        {/* ===== PROFILE CARD ===== */}
        <div style={styles.profileCard}>
          <div style={styles.avatarCircle}>
            {user.name?.charAt(0).toUpperCase()}
          </div>

          {!editMode ? (
            <>
              <h2 style={styles.userName}>{user.name}</h2>
              <p style={styles.userEmail}>{user.email}</p>
              <span style={styles.roleBadge}>{user.role?.toUpperCase()}</span>

              <button
                style={styles.editBtn}
                onClick={() => setEditMode(true)}
              >
                ✏️ Update Profile
              </button>
            </>
          ) : (
            <form onSubmit={handleUpdate} style={styles.editForm}>
              <label style={styles.label}>Name</label>
              <input
                style={styles.input}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />

              <label style={styles.label}>Email</label>
              <input
                style={styles.input}
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />

              <div style={styles.editActions}>
                <button type="submit" style={styles.saveBtn}>
                  Save Changes
                </button>
                <button
                  type="button"
                  style={styles.cancelBtn}
                  onClick={() => setEditMode(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* ===== STATS CARDS ===== */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <span style={styles.statIcon}>🏨</span>
            <h3 style={styles.statValue}>{stats.totalListings}</h3>
            <p style={styles.statLabel}>Hotels Listed</p>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>🛏️</span>
            <h3 style={styles.statValue}>{stats.totalRooms}</h3>
            <p style={styles.statLabel}>Room Types</p>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>⭐</span>
            <h3 style={styles.statValue}>{user.role}</h3>
            <p style={styles.statLabel}>Account Type</p>
          </div>
        </div>

        {/* ===== QUICK LINKS ===== */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Quick Actions</h3>
          <div style={styles.linksGrid}>
            <Link to="/dashboard" style={styles.linkCard}>
              <span style={styles.linkIcon}>📊</span>
              <div>
                <h4 style={styles.linkTitle}>Dashboard</h4>
                <p style={styles.linkDesc}>View full analytics</p>
              </div>
            </Link>

            <Link to="/my-hotels" style={styles.linkCard}>
              <span style={styles.linkIcon}>🏨</span>
              <div>
                <h4 style={styles.linkTitle}>My Hotels</h4>
                <p style={styles.linkDesc}>Manage your listings</p>
              </div>
            </Link>

            <Link to="/add" style={styles.linkCard}>
              <span style={styles.linkIcon}>➕</span>
              <div>
                <h4 style={styles.linkTitle}>Add Hotel</h4>
                <p style={styles.linkDesc}>Create a new listing</p>
              </div>
            </Link>
          </div>
        </div>

        {/* ===== ABOUT US ===== */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>About WanderStay</h3>
          <div style={styles.aboutCard}>
            <p style={styles.aboutText}>
              <strong>WanderStay</strong> is a powerful hotel management platform
              designed for hotel owners, managers, and administrators. Our platform
              allows you to list your properties, manage room availability, track
              bookings, and get real-time analytics — all in one place.
            </p>

            <div style={styles.aboutGrid}>
              <div style={styles.aboutItem}>
                <span style={styles.aboutIcon}>🏨</span>
                <div>
                  <h4 style={styles.aboutItemTitle}>Property Management</h4>
                  <p style={styles.aboutItemDesc}>
                    Add, edit, and manage all your hotel listings with ease.
                  </p>
                </div>
              </div>

              <div style={styles.aboutItem}>
                <span style={styles.aboutIcon}>📊</span>
                <div>
                  <h4 style={styles.aboutItemTitle}>Real-Time Analytics</h4>
                  <p style={styles.aboutItemDesc}>
                    Track occupancy, bookings, and revenue in real time.
                  </p>
                </div>
              </div>

              <div style={styles.aboutItem}>
                <span style={styles.aboutIcon}>🔐</span>
                <div>
                  <h4 style={styles.aboutItemTitle}>Secure Access</h4>
                  <p style={styles.aboutItemDesc}>
                    Role-based access for admins, managers, and hosts.
                  </p>
                </div>
              </div>

              <div style={styles.aboutItem}>
                <span style={styles.aboutIcon}>📞</span>
                <div>
                  <h4 style={styles.aboutItemTitle}>Support</h4>
                  <p style={styles.aboutItemDesc}>
                    Contact us at support@wanderstay.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Profile;

const styles = {
  page: {
    background: "#f8fafc",
    minHeight: "100vh",
    padding: "40px 20px",
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "28px",
  },
  loader: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    fontSize: "1.2rem",
    color: "#64748b",
  },

  // Profile Card
  profileCard: {
    background: "#fff",
    borderRadius: "20px",
    padding: "40px",
    textAlign: "center",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
    border: "1px solid #e2e8f0",
  },
  avatarCircle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #6366f1, #2563eb)",
    color: "#fff",
    fontSize: "2rem",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
  },
  userName: {
    fontSize: "1.6rem",
    fontWeight: "700",
    color: "#0f172a",
    margin: "0 0 4px",
  },
  userEmail: {
    color: "#64748b",
    margin: "0 0 12px",
  },
  roleBadge: {
    display: "inline-block",
    background: "#eff6ff",
    color: "#2563eb",
    padding: "4px 14px",
    borderRadius: "999px",
    fontSize: "0.75rem",
    fontWeight: "700",
    letterSpacing: "0.05em",
    marginBottom: "20px",
  },
  editBtn: {
    display: "block",
    margin: "0 auto",
    padding: "10px 24px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "0.95rem",
  },

  // Edit Form
  editForm: {
    textAlign: "left",
    maxWidth: "400px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "0.85rem",
    fontWeight: "600",
    color: "#334155",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "0.95rem",
    marginBottom: "8px",
  },
  editActions: {
    display: "flex",
    gap: "10px",
    marginTop: "4px",
  },
  saveBtn: {
    flex: 1,
    padding: "10px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
  },
  cancelBtn: {
    flex: 1,
    padding: "10px",
    background: "#e2e8f0",
    color: "#0f172a",
    border: "none",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
  },

  // Stats
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
  },
  statCard: {
    background: "#fff",
    borderRadius: "16px",
    padding: "24px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    border: "1px solid #e2e8f0",
  },
  statIcon: {
    fontSize: "1.8rem",
  },
  statValue: {
    fontSize: "1.6rem",
    fontWeight: "700",
    color: "#0f172a",
    margin: "8px 0 4px",
  },
  statLabel: {
    color: "#64748b",
    fontSize: "0.85rem",
    margin: 0,
  },

  // Section
  section: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  sectionTitle: {
    fontSize: "1.2rem",
    fontWeight: "700",
    color: "#0f172a",
    margin: 0,
  },

  // Quick Links
  linksGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },
  linkCard: {
    background: "#fff",
    borderRadius: "14px",
    padding: "20px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    textDecoration: "none",
    color: "#0f172a",
    border: "1px solid #e2e8f0",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
    transition: "transform 0.2s",
  },
  linkIcon: {
    fontSize: "1.8rem",
  },
  linkTitle: {
    margin: "0 0 4px",
    fontSize: "1rem",
    fontWeight: "600",
  },
  linkDesc: {
    margin: 0,
    fontSize: "0.8rem",
    color: "#64748b",
  },

  // About
  aboutCard: {
    background: "#fff",
    borderRadius: "16px",
    padding: "28px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
  },
  aboutText: {
    color: "#475569",
    lineHeight: "1.7",
    marginBottom: "24px",
  },
  aboutGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },
  aboutItem: {
    display: "flex",
    gap: "14px",
    alignItems: "flex-start",
  },
  aboutIcon: {
    fontSize: "1.6rem",
    marginTop: "2px",
  },
  aboutItemTitle: {
    margin: "0 0 4px",
    fontSize: "0.95rem",
    fontWeight: "600",
    color: "#1e293b",
  },
  aboutItemDesc: {
    margin: 0,
    fontSize: "0.82rem",
    color: "#64748b",
    lineHeight: "1.5",
  },
};