import { useNavigate } from "react-router-dom";

function TourPackages() {
  const navigate = useNavigate();

  const tours = [
    {
      title: "Goa Beach Tour",
      icon: "🏖",
      desc:
        "Enjoy relaxing beach vacations, water sports, nightlife, luxury resorts, and unforgettable sunset experiences in Goa.",
    },

    {
      title: "Manali Adventure Trip",
      icon: "🏔",
      desc:
        "Experience snow mountains, trekking, river rafting, camping, and thrilling adventure activities in Manali.",
    },

    {
      title: "Kerala Backwaters",
      icon: "🚤",
      desc:
        "Discover the beauty of Kerala with houseboats, backwater cruises, cultural experiences, and scenic nature.",
    },

    {
      title: "Rajasthan Heritage Tour",
      icon: "🏰",
      desc:
        "Explore royal palaces, forts, desert safaris, cultural festivals, and traditional heritage sites in Rajasthan.",
    },
  ];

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
            Tour Packages
          </h1>

          <p style={styles.subtitle}>
            Explore premium travel packages,
            adventure trips, luxury holidays,
            and unforgettable experiences with
            WanderStay.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.heading}>
            Popular Tour Packages
          </h2>

          <div style={styles.grid}>
            {tours.map((tour, index) => (
              <div
                key={index}
                style={styles.card}
              >
                <div style={styles.icon}>
                  {tour.icon}
                </div>

                <h2 style={styles.cardTitle}>
                  {tour.title}
                </h2>

                <p style={styles.text}>
                  {tour.desc}
                </p>

                <button style={styles.btn}>
                  Explore Package
                </button>
              </div>
            ))}
          </div>
        </section>

        <section style={styles.benefits}>
          <h2 style={styles.heading}>
            Why Choose Our Tours?
          </h2>

          <div style={styles.benefitGrid}>
            <div style={styles.benefitBox}>
              🌍 Top Travel Destinations
            </div>

            <div style={styles.benefitBox}>
              🏨 Premium Hotel Stays
            </div>

            <div style={styles.benefitBox}>
              🚖 Comfortable Transport
            </div>

            <div style={styles.benefitBox}>
              📞 24/7 Travel Assistance
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default TourPackages;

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
    maxWidth: "750px",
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
    fontSize: "1.7rem",
    marginBottom: "18px",
  },

  text: {
    color: "#d1d5db",
    lineHeight: "1.9",
  },

  btn: {
    marginTop: "25px",
    padding: "12px 22px",
    border: "none",
    borderRadius: "10px",
    background: "#dc2626",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "700",
  },

  benefits: {
    marginTop: "60px",
  },

  benefitGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(240px,1fr))",
    gap: "24px",
  },

  benefitBox: {
    background: "#111827",
    padding: "28px",
    borderRadius: "18px",
    textAlign: "center",
    fontWeight: "700",
    fontSize: "1rem",
  },
};