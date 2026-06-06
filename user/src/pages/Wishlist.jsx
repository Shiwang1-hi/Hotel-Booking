import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    API.get("/wishlist")
      .then((res) => setWishlist(res.data))
      .catch((err) => console.log(err));
  }, []);

  const removeWishlist = async (id) => {
    try {
      await API.post(`/wishlist/${id}`);

      setWishlist((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>
        My Wishlist ❤️
      </h2>

      {wishlist.length === 0 && (
        <div style={styles.empty}>
          <h2>No wishlist items ❤️</h2>
        </div>
      )}

      <div style={styles.grid}>
        {wishlist.map((hotel) => (
          <div
            key={hotel._id}
            style={styles.card}
            onClick={() =>
              navigate(`/hotel/${hotel._id}`)
            }
          >
            <img
              src={`${import.meta.env.VITE_API_URL.replace("/api", "")}${hotel.image}`}
              alt={hotel.title}
              style={styles.image}
            />

            <div style={styles.content}>
              <h3>{hotel.title}</h3>

              <p>{hotel.location}</p>

              <button
                style={styles.removeBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  removeWishlist(hotel._id);
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "40px 20px",
  },

  title: {
    fontSize: "2rem",
    fontWeight: 800,
    marginBottom: "30px",
  },

  empty: {
    background: "#fff",
    padding: "40px",
    borderRadius: "20px",
    textAlign: "center",
    marginBottom: "30px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill,minmax(300px,1fr))",
    gap: "24px",
  },

  card: {
    background: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    cursor: "pointer",
    boxShadow: "0 5px 18px rgba(0,0,0,0.08)",
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
  },

  content: {
    padding: "18px",
  },

  removeBtn: {
    marginTop: "14px",
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    background: "#dc2626",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
};