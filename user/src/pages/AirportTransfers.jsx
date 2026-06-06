import { useNavigate } from "react-router-dom";

function AirportTransfers() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <button
          style={styles.backBtn}
          onClick={() => {
            navigate("/");

            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          }}
        >
          ← Back To Home
        </button>

        <h1 style={styles.title}>
          Airport Transfers
        </h1>

        <p style={styles.text}>
          Enjoy smooth, safe, and reliable
          airport pickup and drop services
          with WanderStay. Travel comfortably
          with professional drivers and
          premium vehicles.
        </p>

        <div style={styles.stats}>
          <div style={styles.statBox}>
            🚖 Luxury Cabs
          </div>

          <div style={styles.statBox}>
            ✈ Airport Pickup
          </div>

          <div style={styles.statBox}>
            ⏰ 24/7 Availability
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.heading}>
            Transfer Services
          </h2>

          <div style={styles.grid}>
            <div style={styles.box}>
              🚘 Private Sedan Transfers
            </div>

            <div style={styles.box}>
              🚐 Family & Group Vans
            </div>

            <div style={styles.box}>
              🌟 VIP Luxury Transfers
            </div>

            <div style={styles.box}>
              🚌 Hotel Shuttle Services
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.heading}>
            Why Choose WanderStay?
          </h2>

          <ul style={styles.list}>
            <li>
              ✔ Professional & verified
              drivers
            </li>

            <li>
              ✔ On-time pickup and drop
            </li>

            <li>
              ✔ Affordable pricing
            </li>

            <li>
              ✔ Comfortable AC vehicles
            </li>

            <li>
              ✔ Real-time ride tracking
            </li>

            <li>
              ✔ Safe and secure travel
            </li>
          </ul>
        </div>

        <button style={styles.btn}>
          Book Transfer
        </button>
      </div>
    </div>
  );
}

export default AirportTransfers;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#07111f",
    color: "#fff",
    padding: "60px 20px",
  },

  card: {
    maxWidth: "1000px",
    margin: "auto",
    background: "#111827",
    padding: "40px",
    borderRadius: "20px",
  },

  backBtn: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    background: "#dc2626",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
    marginBottom: "30px",
  },

  title: {
    fontSize: "3rem",
    marginBottom: "20px",
    fontWeight: "800",
  },

  text: {
    fontSize: "1.1rem",
    lineHeight: "1.9",
    color: "#d1d5db",
    marginBottom: "20px",
  },

  stats: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap: "20px",
    marginTop: "35px",
  },

  statBox: {
    background: "#1f2937",
    padding: "24px",
    borderRadius: "16px",
    textAlign: "center",
    fontWeight: "700",
  },

  section: {
    marginTop: "50px",
  },

  heading: {
    fontSize: "2rem",
    marginBottom: "25px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap: "24px",
  },

  box: {
    background: "#1f2937",
    padding: "28px",
    borderRadius: "16px",
    textAlign: "center",
    fontWeight: "700",
    fontSize: "1rem",
  },

  list: {
    lineHeight: "2.2",
    fontSize: "1.05rem",
    color: "#d1d5db",
  },

  btn: {
    marginTop: "40px",
    padding: "14px 24px",
    border: "none",
    borderRadius: "12px",
    background: "#dc2626",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
  },
};