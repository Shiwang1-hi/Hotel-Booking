import { useNavigate } from "react-router-dom";

function About() {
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
          About WanderStay
        </h1>

        <p style={styles.text}>
          WanderStay is a premium hotel
          booking platform that helps
          travelers discover luxury stays,
          affordable rooms, and unforgettable
          travel experiences across India.
        </p>

        <p style={styles.text}>
          Our mission is to make hotel
          booking seamless, secure, and
          enjoyable for everyone.
        </p>

        <div style={styles.section}>
          <h2 style={styles.heading}>
            Why Choose WanderStay?
          </h2>

          <div style={styles.grid}>
            <div style={styles.box}>
              🏨 Luxury & Budget Hotels
            </div>

            <div style={styles.box}>
              💳 Secure Booking System
            </div>

            <div style={styles.box}>
              📞 24/7 Customer Support
            </div>

            <div style={styles.box}>
              🌍 Trusted By Travelers
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.heading}>
            Our Vision
          </h2>

          <p style={styles.text}>
            We aim to become one of the
            leading travel and hotel booking
            platforms by delivering secure,
            innovative, and user-friendly
            experiences for travelers around
            the world.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#07111f",
    padding: "60px 20px",
    color: "#fff",
  },

  card: {
    maxWidth: "1000px",
    margin: "auto",
    background: "#111827",
    padding: "40px",
    borderRadius: "20px",
    position: "relative",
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
};