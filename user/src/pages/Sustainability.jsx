import { useNavigate } from "react-router-dom";

function Sustainability() {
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
            Sustainability
          </h1>

          <p style={styles.subtitle}>
            WanderStay is committed to
            building a greener future through
            eco-friendly tourism, responsible
            travel practices, and sustainable
            hospitality solutions.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.heading}>
            Our Sustainability Mission
          </h2>

          <div style={styles.grid}>
            <div style={styles.card}>
              <div style={styles.icon}>
                🌱
              </div>

              <h3 style={styles.cardTitle}>
                Green Energy
              </h3>

              <p style={styles.text}>
                Supporting hotels and resorts
                that use renewable and clean
                energy sources.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>
                ♻
              </div>

              <h3 style={styles.cardTitle}>
                Waste Reduction
              </h3>

              <p style={styles.text}>
                Encouraging eco-friendly
                operations and reducing
                unnecessary waste generation.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>
                💧
              </div>

              <h3 style={styles.cardTitle}>
                Water Conservation
              </h3>

              <p style={styles.text}>
                Promoting sustainable water
                management practices across
                partner properties.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>
                🏨
              </div>

              <h3 style={styles.cardTitle}>
                Eco-Certified Hotels
              </h3>

              <p style={styles.text}>
                Partnering with certified
                eco-friendly hotels that care
                about the environment.
              </p>
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.heading}>
            Our Sustainability Goals
          </h2>

          <div style={styles.goalGrid}>
            <div style={styles.goalBox}>
              🌍 Reduce Carbon Footprint
            </div>

            <div style={styles.goalBox}>
              🚮 Promote Zero Waste Tourism
            </div>

            <div style={styles.goalBox}>
              🌳 Encourage Eco Travel
            </div>

            <div style={styles.goalBox}>
              ♻ Support Sustainable Hotels
            </div>
          </div>
        </section>

        <section style={styles.section}>
          <h2 style={styles.heading}>
            Why Sustainable Travel Matters
          </h2>

          <p style={styles.longText}>
            Sustainable tourism helps protect
            natural resources, supports local
            communities, reduces environmental
            impact, and ensures future
            generations can continue enjoying
            beautiful travel destinations
            around the world.
          </p>

          <p style={styles.longText}>
            WanderStay believes responsible
            travel creates better experiences
            for travelers while preserving
            nature, culture, and communities.
          </p>
        </section>

        <div style={styles.ctaSection}>
          <h2 style={styles.ctaTitle}>
            Travel Responsibly With
            WanderStay
          </h2>

          <p style={styles.ctaText}>
            Join us in creating a more
            sustainable and eco-friendly
            travel future.
          </p>

          <button style={styles.btn}>
            Explore Eco Hotels
          </button>
        </div>
      </div>
    </div>
  );
}

export default Sustainability;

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
      "repeat(auto-fit,minmax(260px,1fr))",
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
    fontSize: "1.5rem",
    marginBottom: "18px",
  },

  text: {
    color: "#d1d5db",
    lineHeight: "1.9",
  },

  goalGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(240px,1fr))",
    gap: "24px",
  },

  goalBox: {
    background: "#111827",
    padding: "28px",
    borderRadius: "18px",
    textAlign: "center",
    fontWeight: "700",
    border: "1px solid #1f2937",
  },

  longText: {
    color: "#d1d5db",
    lineHeight: "2",
    fontSize: "1.08rem",
    marginBottom: "20px",
    textAlign: "center",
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