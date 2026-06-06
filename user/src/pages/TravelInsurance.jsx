function TravelInsurance() {
  const plans = [
    {
      title: "Basic Plan",
      price: "₹999",
      features: [
        "Medical Coverage",
        "Trip Cancellation",
        "24/7 Support",
      ],
    },

    {
      title: "Premium Plan",
      price: "₹2499",
      features: [
        "Medical + Accident Coverage",
        "Lost Baggage Protection",
        "Flight Delay Compensation",
        "Emergency Assistance",
      ],
    },

    {
      title: "Family Plan",
      price: "₹4999",
      features: [
        "Coverage for 4 Members",
        "International Protection",
        "Hospitalization Coverage",
        "Travel Assistance",
      ],
    },
  ];

  return (
    <div style={styles.page}>
      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Travel Insurance
        </h1>

        <p style={styles.heroText}>
          Protect your journey with secure,
          reliable, and affordable travel
          insurance plans from WanderStay.
        </p>
      </section>

      {/* BENEFITS */}
      <section style={styles.section}>
        <h2 style={styles.heading}>
          Why Choose Our Insurance?
        </h2>

        <div style={styles.benefitGrid}>
          <div style={styles.benefitCard}>
            🏥 Medical Emergency Coverage
          </div>

          <div style={styles.benefitCard}>
            ✈ Flight Cancellation Protection
          </div>

          <div style={styles.benefitCard}>
            🧳 Lost Baggage Assistance
          </div>

          <div style={styles.benefitCard}>
            🌍 International Travel Safety
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section style={styles.section}>
        <h2 style={styles.heading}>
          Insurance Plans
        </h2>

        <div style={styles.planGrid}>
          {plans.map((plan, index) => (
            <div
              key={index}
              style={styles.planCard}
            >
              <h3 style={styles.planTitle}>
                {plan.title}
              </h3>

              <h1 style={styles.price}>
                {plan.price}
              </h1>

              <ul style={styles.featureList}>
                {plan.features.map(
                  (feature, i) => (
                    <li key={i}>
                      ✔ {feature}
                    </li>
                  )
                )}
              </ul>

              <button style={styles.btn}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <h2>
          Travel safely with WanderStay
        </h2>

        <p>
          Get insured today and enjoy
          stress-free travel experiences.
        </p>

        <button style={styles.ctaBtn}>
          Get Started
        </button>
      </section>
    </div>
  );
}

export default TravelInsurance;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#07111f",
    color: "#fff",
    fontFamily: "sans-serif",
  },

  hero: {
    textAlign: "center",
    padding: "100px 20px 70px",
    background:
      "linear-gradient(135deg,#b91c1c,#dc2626)",
  },

  heroTitle: {
    fontSize: "3.5rem",
    marginBottom: "20px",
    fontWeight: "800",
  },

  heroText: {
    maxWidth: "750px",
    margin: "auto",
    fontSize: "1.15rem",
    lineHeight: "1.9",
    color: "#ffe4e6",
  },

  section: {
    padding: "70px 20px",
    maxWidth: "1200px",
    margin: "auto",
  },

  heading: {
    textAlign: "center",
    fontSize: "2.5rem",
    marginBottom: "45px",
  },

  benefitGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(250px,1fr))",
    gap: "24px",
  },

  benefitCard: {
    background: "#111827",
    padding: "30px",
    borderRadius: "18px",
    textAlign: "center",
    fontSize: "1.1rem",
    fontWeight: "700",
  },

  planGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",
    gap: "30px",
  },

  planCard: {
    background: "#111827",
    padding: "35px",
    borderRadius: "20px",
    textAlign: "center",
    border: "1px solid #1f2937",
  },

  planTitle: {
    fontSize: "1.8rem",
    marginBottom: "15px",
  },

  price: {
    fontSize: "3rem",
    color: "#ef4444",
    marginBottom: "25px",
  },

  featureList: {
    listStyle: "none",
    lineHeight: "2.2",
    marginBottom: "30px",
    color: "#d1d5db",
  },

  btn: {
    padding: "14px 24px",
    border: "none",
    borderRadius: "12px",
    background: "#dc2626",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
    width: "100%",
  },

  cta: {
    background: "#111827",
    textAlign: "center",
    padding: "70px 20px",
    marginTop: "50px",
  },

  ctaBtn: {
    marginTop: "25px",
    padding: "16px 30px",
    border: "none",
    borderRadius: "14px",
    background: "#dc2626",
    color: "#fff",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
  },
};