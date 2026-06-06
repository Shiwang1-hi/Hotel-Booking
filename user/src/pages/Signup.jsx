import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

function Signup() {
 const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post("/auth/register", form);
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Join WanderStay and start exploring</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Name</label>
            <input style={styles.input} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input type="email" style={styles.input} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input type="password" style={styles.input} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Creating account..." : "Signup"}
          </button>
        </form>

        <p style={styles.switchText}>
          Already have an account? <Link to="/login" style={styles.link}>Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;

const styles = {
  page: { minHeight: "100vh", background: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" },
  card: { background: "#fff", borderRadius: "20px", padding: "40px", width: "100%", maxWidth: "420px", boxShadow: "0 10px 30px rgba(0,0,0,0.08)" },
  title: { fontSize: "1.8rem", fontWeight: 800, color: "#0f172a", margin: "0 0 6px" },
  subtitle: { color: "#64748b", marginBottom: "28px" },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "0.85rem", fontWeight: 600, color: "#334155" },
  input: { padding: "12px 14px", borderRadius: "10px", border: "1px solid #cbd5e1", fontSize: "0.95rem" },
  btn: { padding: "14px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "12px", fontWeight: 700, fontSize: "1rem", cursor: "pointer", marginTop: "8px" },
  switchText: { textAlign: "center", marginTop: "20px", color: "#64748b", fontSize: "0.9rem" },
  link: { color: "#2563eb", fontWeight: 600, textDecoration: "none" },
};