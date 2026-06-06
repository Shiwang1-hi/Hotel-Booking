import { useNavigate } from "react-router-dom";

function HotelListings() {
  const navigate = useNavigate();

  const hotels = [
    {
      title: "Luxury Hotels",
      icon: "🏨",
      desc:
        "Experience premium hospitality with world-class amenities, luxury suites, infinity pools, spa centers, rooftop dining, and personalized services.",
    },

    {
      title: "Budget Hotels",
      icon: "💰",
      desc:
        "Affordable and comfortable stays for solo travelers, students, and families without compromising quality and cleanliness.",
    },

    {
      title: "Resorts & Villas",
      icon: "🌴",
      desc:
        "Relax in beautiful beach resorts, mountain villas, and private luxury stays designed for vacations and honeymoon trips.",
    },

    {
      title: "Business Hotels",
      icon: "💼",
      desc:
        "Modern hotels equipped with conference halls, high-speed WiFi, office spaces, and executive suites for business travelers.",
    },
  ];

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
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
          ← Go Back
        </button>

        <h1 style={styles.heroTitle}>
          Hotel Listings
        </h1>

        <p style={styles.heroText}>
          Discover luxury hotels, budget
          accommodations, beach resorts,
          business stays, and premium travel
          experiences with WanderStay.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>
          Explore Hotel Categories
        </h2>

        <div style={styles.grid}>
          {hotels.map((hotel, index) => (
            <div
              key={index}
              style={styles.card}
            >
              <div style={styles.icon}>
                {hotel.icon}
              </div>

              <h3 style={styles.cardTitle}>
                {hotel.title}
              </h3>

              <p style={styles.cardText}>
                {hotel.desc}
              </p>

              <button style={styles.btn}>
                Explore Hotels
              </button>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.features}>
        <h2 style={styles.heading}>
          Why Book With WanderStay?
        </h2>

        <div style={styles.featureGrid}>
          <div style={styles.featureBox}>
            ⭐ Verified Hotels
          </div>

          <div style={styles.featureBox}>
            💳 Secure Payments
          </div>

          <div style={styles.featureBox}>
            📞 24/7 Support
          </div>

          <div style={styles.featureBox}>
            💰 Best Price Guarantee
          </div>
        </div>
      </section>
    </div>
  );
}

export default HotelListings;

const styles = {
  page: {
    background: "#07111f",
    color: "#fff",
    minHeight: "100vh",
  },

  hero: {
    textAlign: "center",
    padding: "100px 20px",
    background:
      "linear-gradient(135deg,#991b1b,#dc2626)",
    position: "relative",
  },

  backBtn: {
    position: "absolute",
    top: "30px",
    left: "30px",
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    background: "#fff",
    color: "#dc2626",
    fontWeight: "700",
    cursor: "pointer",
  },

  heroTitle: {
    fontSize: "3.5rem",
    fontWeight: "800",
    marginBottom: "20px",
  },

  heroText: {
    maxWidth: "750px",
    margin: "auto",
    fontSize: "1.1rem",
    lineHeight: "1.9",
    color: "#ffe4e6",
  },

  section: {
    padding: "80px 20px",
    maxWidth: "1300px",
    margin: "auto",
  },

  heading: {
    textAlign: "center",
    fontSize: "2.5rem",
    marginBottom: "50px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(280px,1fr))",
    gap: "30px",
  },

  card: {
    background: "#111827",
    borderRadius: "20px",
    padding: "35px",
    border: "1px solid #1f2937",
    transition: "0.3s",
  },

  icon: {
    fontSize: "3rem",
    marginBottom: "20px",
  },

  cardTitle: {
    fontSize: "1.6rem",
    marginBottom: "18px",
  },

  cardText: {
    lineHeight: "1.9",
    color: "#d1d5db",
    marginBottom: "25px",
  },

  btn: {
    padding: "14px 22px",
    border: "none",
    borderRadius: "12px",
    background: "#dc2626",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
  },

  features: {
    padding: "60px 20px 100px",
    maxWidth: "1200px",
    margin: "auto",
  },

  featureGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap: "24px",
  },

  featureBox: {
    background: "#111827",
    padding: "28px",
    borderRadius: "18px",
    textAlign: "center",
    fontWeight: "700",
    fontSize: "1.1rem",
  },
};