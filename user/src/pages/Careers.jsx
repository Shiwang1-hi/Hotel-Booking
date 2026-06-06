import { useNavigate } from "react-router-dom";

function Careers() {
  const navigate = useNavigate();

  const jobs = [
    {
      title: "Frontend Developer",
      icon: "💻",
      desc:
        "Build beautiful, responsive, and high-performance user interfaces using React and modern frontend technologies.",
    },

    {
      title: "Backend Developer",
      icon: "⚙",
      desc:
        "Develop secure APIs, scalable server architectures, and database systems for WanderStay.",
    },

    {
      title: "UI/UX Designer",
      icon: "🎨",
      desc:
        "Design modern user experiences and visually engaging interfaces for travel and hotel booking services.",
    },

    {
      title: "Travel Consultant",
      icon: "🌍",
      desc:
        "Help travelers plan their perfect trips and provide personalized travel recommendations.",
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
            Careers At WanderStay
          </h1>

          <p style={styles.subtitle}>
            Join our passionate team and help
            us create unforgettable travel
            experiences for millions of users.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.heading}>
            Open Positions
          </h2>

          <div style={styles.grid}>
            {jobs.map((job, index) => (
              <div
                key={index}
                style={styles.card}
              >
                <div style={styles.icon}>
                  {job.icon}
                </div>

                <h2 style={styles.jobTitle}>
                  {job.title}
                </h2>

                <p style={styles.text}>
                  {job.desc}
                </p>

                <button style={styles.btn}>
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </section>

        <section style={styles.benefits}>
          <h2 style={styles.heading}>
            Why Work With Us?
          </h2>

          <div style={styles.benefitGrid}>
            <div style={styles.benefitBox}>
              💼 Flexible Work Environment
            </div>

            <div style={styles.benefitBox}>
              🚀 Career Growth Opportunities
            </div>

            <div style={styles.benefitBox}>
              🌍 Work With Global Team
            </div>

            <div style={styles.benefitBox}>
              💰 Competitive Salary Packages
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Careers;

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

  jobTitle: {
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