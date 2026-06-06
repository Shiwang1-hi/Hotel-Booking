import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ ADD THIS
import API from "../api";
import "./Home.css";

function Home() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // ✅ ADD THIS

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await API.get("/listings");
        setListings(res.data.listings);
      } catch (err) {
        console.error("Failed to fetch hotels", err);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  if (loading)
    return <div className="loader">Searching for the best stays...</div>;

  return (
    <div className="home-container">
      <header className="home-header">
        <h2>Discover Your Next Stay</h2>
        <p>Explore top-rated hotels and comfortable rooms at the best prices.</p>
      </header>

      <div className="hotel-grid">
        {Array.isArray(listings) &&
  listings.map((item) => (
          <article
  key={item._id}
  className="hotel-card"
  onClick={() => navigate(`/hotel/${item._id}`)}
  style={{ cursor: "pointer" }}
>
            <div className="image-wrapper">
              {item.image ? (
                <img
                 src={`${import.meta.env.VITE_API_URL.replace("/api", "")}${item.image}`}
                  alt={item.title}
                  className="hotel-image"
                />
              ) : (
                <div className="image-placeholder">No Image Available</div>
              )}
              <div className="price-tag">
                Starting ₹
                {item.rooms?.length
                  ? Math.min(...item.rooms.map((r) => r.price))
                  : 0}
              </div>
            </div>

            <div className="card-content">
              <div className="card-info">
               <span className="location-badge">
  📍 {item.location}, {item.state}
</span>
                <h3 className="hotel-title">{item.title}</h3>
                <p className="hotel-description">{item.description}</p>
              </div>

              <div className="rooms-container">
                {item.rooms?.map((room, i) => (
                  <div key={i} className="room-row">
                    <div className="room-info">
                      <span className="room-name">{room.type}</span>
                      <span className="room-price">₹{room.price}</span>
                    </div>
                    <div className="room-status">
                      {room.availableRooms > 0 ? (
                        <span className="status-available">
                          {room.availableRooms} rooms left
                        </span>
                      ) : (
                        <span className="status-soldout">Sold Out</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* ✅ FIXED BUTTON */}
              <button
                className="book-btn"
                onClick={() => navigate(`/hotel/${item._id}`)}
              >
                View Details
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Home;