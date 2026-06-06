import { useNavigate } from "react-router-dom";

function Affiliate() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.container}>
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

        <section style={styles.hero}>
          <h1 style={styles.title}>
            Affiliate Program
          </h1>

          <p style={styles.subtitle}>
            Partner with WanderStay and earn
            commissions by promoting premium
            hotels, tour packages, and travel
            experiences to travelers worldwide.
          </p>
        </section>

        <section style={styles.statsSection}>
          <div style={styles.statsGrid}>
            <div style={styles.statBox}>
              💰 Up To 20% Commission
            </div>

            <div style={styles.statBox}>
              🌍 Worldwide Audience
            </div>

            <div style={styles.statBox}>
              📈 Real-Time Analytics
            </div>

            <div style={styles.statBox}>
              💳 Monthly Secure Payouts
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.heading}>
            Why Join Our Affiliate Program?
          </h2>

          <div style={styles.grid}>
            <div style={styles.card}>
              <div style={styles.icon}>
                📢
              </div>

              <h3 style={styles.cardTitle}>
                Promote Travel Services
              </h3>

              <p style={styles.text}>
                Share hotel bookings, luxury
                resorts, airport transfers,
                and travel experiences with
                your audience.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>
                📊
              </div>

              <h3 style={styles.cardTitle}>
                Track Performance
              </h3>

              <p style={styles.text}>
                Monitor clicks, bookings,
                conversions, and earnings with
                our real-time affiliate
                dashboard.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>
                🚀
              </div>

              <h3 style={styles.cardTitle}>
                Grow Your Earnings
              </h3>

              <p style={styles.text}>
                Earn commissions on every
                successful booking with no
                earning limits.
              </p>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.heading}>
            How It Works
          </h2>

          <div style={styles.stepsGrid}>
            <div style={styles.stepBox}>
              1️⃣ Sign Up As Affiliate
            </div>

            <div style={styles.stepBox}>
              2️⃣ Get Your Referral Link
            </div>

            <div style={styles.stepBox}>
              3️⃣ Share With Your Audience
            </div>

            <div style={styles.stepBox}>
              4️⃣ Earn Commission Instantly
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.heading}>
            Affiliate Benefits
          </h2>

          <ul style={styles.list}>
            <li>
              ✔ High commission rates for
              every successful booking
            </li>

            <li>
              ✔ Dedicated affiliate support
              team
            </li>

            <li>
              ✔ Promotional banners and
              marketing materials
            </li>

            <li>
              ✔ Transparent reporting system
            </li>

            <li>
              ✔ Fast and secure payouts
            </li>

            <li>
              ✔ Unlimited earning potential
            </li>
          </ul>
        </section>

        <div style={styles.ctaSection}>
          <h2 style={styles.ctaTitle}>
            Start Earning With WanderStay
          </h2>

          <p style={styles.ctaText}>
            Join thousands of travel partners
            already growing their income with
            WanderStay.
          </p>

          <button style={styles.btn}>
            Join Program
          </button>
        </div>
      </div>
    </div>
  );
}

export default Affiliate;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#07111f",
    color: "#fff",
    padding: "60px 20px",
  },

  container: {
    maxWidth: "1200px",
    margin: "auto",
  },

  backBtn: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    background: "#dc2626",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
    marginBottom: "40px",
  },

  hero: {
    textAlign: "center",
    marginBottom: "70px",
  },

  title: {
    fontSize: "3.2rem",
    fontWeight: "800",
    marginBottom: "20px",
  },

  subtitle: {
    maxWidth: "760px",
    margin: "auto",
    fontSize: "1.1rem",
    lineHeight: "1.9",
    color: "#d1d5db",
  },

  statsSection: {
    marginBottom: "70px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(240px,1fr))",
    gap: "24px",
  },

  statBox: {
    background: "#111827",
    padding: "28px",
    borderRadius: "18px",
    textAlign: "center",
    fontWeight: "700",
    border: "1px solid #1f2937",
  },

  section: {
    marginBottom: "80px",
  },

  heading: {
    textAlign: "center",
    fontSize: "2.3rem",
    marginBottom: "45px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(280px,1fr))",
    gap: "30px",
  },

  card: {
    background: "#111827",
    padding: "35px",
    borderRadius: "20px",
    border: "1px solid #1f2937",
  },

  icon: {
    fontSize: "3rem",
    marginBottom: "20px",
  },

  cardTitle: {
    fontSize: "1.6rem",
    marginBottom: "18px",
  },

  text: {
    color: "#d1d5db",
    lineHeight: "1.9",
  },

  stepsGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap: "24px",
  },

  stepBox: {
    background: "#111827",
    padding: "30px",
    borderRadius: "18px",
    textAlign: "center",
    fontWeight: "700",
    border: "1px solid #1f2937",
  },

  list: {
    lineHeight: "2.3",
    fontSize: "1.05rem",
    color: "#d1d5db",
    maxWidth: "850px",
    margin: "auto",
  },

  ctaSection: {
    background: "#111827",
    padding: "50px",
    borderRadius: "24px",
    textAlign: "center",
    border: "1px solid #1f2937",
  },

  ctaTitle: {
    fontSize: "2.3rem",
    marginBottom: "20px",
  },

  ctaText: {
    color: "#d1d5db",
    marginBottom: "30px",
    lineHeight: "1.9",
  },

  btn: {
    padding: "15px 28px",
    border: "none",
    borderRadius: "12px",
    background: "#dc2626",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "1rem",
  },
};