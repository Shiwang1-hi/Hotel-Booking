import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// Custom blue hotel pin marker
const hotelIcon = L.divIcon({
  className: "",
  html: `
    <div style="
      width: 40px;
      height: 40px;
      background: #2563eb;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 3px solid #fff;
      box-shadow: 0 4px 16px rgba(37,99,235,0.45);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <span style="
        transform: rotate(45deg);
        font-size: 18px;
        display: block;
        margin-top: 2px;
        margin-left: 1px;
      ">🏨</span>
    </div>
  `,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -44],
});

// Helper: fly map to new coords when they change
function FlyToLocation({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 15, { duration: 1.4 });
    }
  }, [coords, map]);
  return null;
}

function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [selections, setSelections] = useState({});
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  // Map state
  const [mapCoords, setMapCoords] = useState(null);
  const [mapLoading, setMapLoading] = useState(false);
  const [mapError, setMapError] = useState(null);

  useEffect(() => {
    API.get(`/listings/${id}`)
      .then((res) => setHotel(res.data.listing))
      .catch((err) => console.error(err));
  }, [id]);

  // Once hotel loads, resolve coordinates
  useEffect(() => {
    if (!hotel) return;

    // 1. If backend already stores lat/lng on the hotel object, use them directly
    if (
      hotel.coordinates?.lat &&
      hotel.coordinates?.lng
    ) {
      setMapCoords([hotel.coordinates.lat, hotel.coordinates.lng]);
      return;
    }

    // 2. Otherwise geocode the hotel's address via Nominatim (free, no key needed)
    const address = [hotel.location, hotel.state, "India"]
      .filter(Boolean)
      .join(", ");

    setMapLoading(true);
    setMapError(null);

    fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
        address
      )}`,
      { headers: { "Accept-Language": "en" } }
    )
      .then((r) => r.json())
      .then((results) => {
        if (results && results.length > 0) {
          setMapCoords([
            parseFloat(results[0].lat),
            parseFloat(results[0].lon),
          ]);
        } else {
          setMapError("Location not found on map.");
        }
      })
      .catch(() => setMapError("Could not load map location."))
      .finally(() => setMapLoading(false));
  }, [hotel]);

  const updateQty = (roomType, delta, max) => {
    setSelections((prev) => {
      const current = prev[roomType] || 0;
      const next = Math.min(Math.max(0, current + delta), max);
      if (next === 0) {
        const updated = { ...prev };
        delete updated[roomType];
        return updated;
      }
      return { ...prev, [roomType]: next };
    });
  };

  const totalRooms = Object.values(selections).reduce((a, b) => a + b, 0);
  const totalPrice =
    hotel?.rooms?.reduce((sum, room) => {
      return sum + (selections[room.type] || 0) * room.price;
    }, 0) || 0;

  const handleBookNow = () => {
    if (totalRooms === 0) return alert("Please select at least one room");
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    const selectedRooms = hotel.rooms
      .filter((r) => selections[r.type])
      .map((r) => ({ type: r.type, price: r.price, qty: selections[r.type] }));

    navigate(`/booking/${hotel._id}`, { state: { selectedRooms, totalPrice } });
  };

  const submitReview = async () => {
    try {
      await API.post(`/listings/${hotel._id}/reviews`, { rating, comment });
      alert("Review added");
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.message || "Review failed");
    }
  };

  if (!hotel) {
    return <div style={styles.loader}>Loading hotel...</div>;
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <button style={styles.backBtn} onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div style={styles.card}>
          {hotel.image ? (
            <img
              src={`http://localhost:5000${hotel.image}`}
              alt={hotel.title}
              style={styles.image}
            />
          ) : (
            <div style={styles.imagePlaceholder}>No Image</div>
          )}

          <div style={styles.content}>
            <h2 style={styles.title}>{hotel.title}</h2>
            <p style={styles.location}>📍 {hotel.location}, {hotel.state}</p>
            <p style={styles.description}>{hotel.description}</p>

            <h3 style={styles.sectionTitle}>Available Room Types</h3>

            <div style={styles.roomsList}>
              {hotel.rooms?.map((room, i) => {
                const qty = selections[room.type] || 0;
                const soldOut = room.availableRooms === 0;

                return (
                  <div
                    key={i}
                    style={{
                      ...styles.roomCard,
                      borderColor: qty > 0 ? "#2563eb" : "#e2e8f0",
                      background: qty > 0 ? "#eff6ff" : "#fff",
                      opacity: soldOut ? 0.5 : 1,
                    }}
                  >
                    <div style={styles.roomLeft}>
                      <div style={styles.roomType}>{room.type}</div>
                      <div style={styles.roomPrice}>
                        ₹{room.price}
                        <span style={styles.perNight}> /night</span>
                      </div>
                      {soldOut && (
                        <span style={styles.soldOutBadge}>Sold Out</span>
                      )}
                    </div>

                    <div style={styles.roomRight}>
                      {qty > 0 && (
                        <div style={styles.subtotal}>₹{room.price * qty}</div>
                      )}
                      <div style={styles.qtyControl}>
                        <button
                          style={styles.qtyBtn}
                          onClick={() => updateQty(room.type, -1, room.availableRooms)}
                          disabled={qty === 0}
                        >
                          −
                        </button>
                        <span style={styles.qtyNum}>{qty}</span>
                        <button
                          style={{
                            ...styles.qtyBtn,
                            background:
                              soldOut || qty >= room.availableRooms
                                ? "#e2e8f0"
                                : "#2563eb",
                            color:
                              soldOut || qty >= room.availableRooms
                                ? "#94a3b8"
                                : "#fff",
                          }}
                          onClick={() => updateQty(room.type, 1, room.availableRooms)}
                          disabled={soldOut || qty >= room.availableRooms}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {totalRooms > 0 ? (
              <div style={styles.summaryBar}>
                <div>
                  <div style={styles.summaryRooms}>
                    {totalRooms} room{totalRooms > 1 ? "s" : ""} selected
                  </div>
                  <div style={styles.summaryPrice}>₹{totalPrice} / night</div>
                </div>
                <button style={styles.bookBtn} onClick={handleBookNow}>
                  Book Now →
                </button>
              </div>
            ) : (
              <p style={styles.hint}>Select rooms above to book</p>
            )}

            {/* REVIEWS */}
            <div style={styles.reviewSection}>
              <h3 style={styles.sectionTitle}>Reviews & Ratings</h3>

              <div style={styles.ratingBox}>
                ⭐ Average Rating:{" "}
                {hotel.averageRating?.toFixed(1) || 0} / 5
              </div>

              <div style={styles.reviewForm}>
                <h4 style={styles.formTitle}>Add Review</h4>
                <select
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  style={styles.select}
                >
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>

                <textarea
                  placeholder="Write your review..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  style={styles.textarea}
                />

                <button style={styles.reviewBtn} onClick={submitReview}>
                  Submit Review
                </button>
              </div>

              {hotel.reviews?.length > 0 ? (
                <div style={styles.reviewList}>
                  {hotel.reviews.map((review, index) => (
                    <div key={index} style={styles.reviewCard}>
                      <div style={styles.reviewTop}>
                        <span style={styles.reviewRating}>
                          ⭐ {review.rating}/5
                        </span>
                      </div>
                      <p style={styles.reviewComment}>{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={styles.noReviews}>No reviews yet</p>
              )}
            </div>

            {/* ── MAP SECTION ── */}
            <div style={styles.mapSection}>
              <h3 style={styles.sectionTitle}>Hotel Location</h3>

              {/* Address pill */}
              <div style={styles.addressPill}>
                <span style={styles.addressIcon}>📍</span>
                <span style={styles.addressText}>
                  {hotel.location}, {hotel.state}
                  {mapCoords
                    ? ` · ${mapCoords[0].toFixed(4)}°N, ${mapCoords[1].toFixed(4)}°E`
                    : ""}
                </span>
              </div>

              {mapLoading && (
                <div style={styles.mapStatus}>
                  <span style={styles.mapSpinner} />
                  Locating on map…
                </div>
              )}

              {mapError && (
                <div style={styles.mapErrorBox}>⚠️ {mapError}</div>
              )}

              {/* Only render map once we have coords */}
              {mapCoords && (
                <div style={styles.mapWrapper}>
                  <MapContainer
                    center={mapCoords}
                    zoom={15}
                    scrollWheelZoom={false}
                    style={styles.map}
                    zoomControl={true}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {/* Fly to location smoothly when coords change */}
                    <FlyToLocation coords={mapCoords} />

                    <Marker position={mapCoords} icon={hotelIcon}>
                      <Popup>
                        <div style={styles.popupContent}>
                          <strong style={styles.popupTitle}>{hotel.title}</strong>
                          <br />
                          <span style={styles.popupAddr}>
                            {hotel.location}, {hotel.state}
                          </span>
                        </div>
                      </Popup>
                    </Marker>
                  </MapContainer>

                  {/* Open in Google Maps link */}
                  <a
                    href={`https://www.google.com/maps?q=${mapCoords[0]},${mapCoords[1]}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.gmapsLink}
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              )}
            </div>
            {/* ── END MAP ── */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;

const styles = {
  page: { padding: "40px 20px", background: "#f8fafc", minHeight: "100vh" },
  container: { maxWidth: "900px", margin: "0 auto" },
  loader: {
    display: "flex", justifyContent: "center", alignItems: "center",
    height: "100vh", color: "#64748b",
  },
  backBtn: {
    background: "none", border: "none", cursor: "pointer",
    fontWeight: 700, fontSize: "1rem", marginBottom: "20px", color: "#2563eb",
  },
  card: {
    background: "#fff", borderRadius: "20px", overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  image: { width: "100%", height: "350px", objectFit: "cover" },
  imagePlaceholder: {
    width: "100%", height: "250px", background: "#e2e8f0",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#94a3b8",
  },
  content: { padding: "28px" },
  title: { fontSize: "1.8rem", fontWeight: 800, color: "#0f172a", margin: "0 0 8px" },
  location: { color: "#64748b", marginBottom: "12px" },
  description: { color: "#475569", lineHeight: 1.7, marginBottom: "24px" },
  sectionTitle: { fontSize: "1.2rem", fontWeight: 700, marginBottom: "16px", color: "#0f172a" },
  roomsList: { display: "flex", flexDirection: "column", gap: "12px" },
  roomCard: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "16px 20px", border: "2px solid #e2e8f0", borderRadius: "14px",
    transition: "all 0.2s ease",
  },
  roomLeft: { display: "flex", flexDirection: "column", gap: "4px" },
  roomType: { fontWeight: 700, fontSize: "1rem", color: "#0f172a" },
  roomPrice: { fontSize: "1.1rem", fontWeight: 800, color: "#2563eb" },
  perNight: { fontSize: "0.8rem", fontWeight: 400, color: "#64748b" },
  soldOutBadge: {
    fontSize: "0.75rem", fontWeight: 700, color: "#dc2626",
    background: "#fef2f2", padding: "2px 8px", borderRadius: "999px", width: "fit-content",
  },
  roomRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" },
  subtotal: { fontSize: "0.9rem", fontWeight: 700, color: "#2563eb" },
  qtyControl: { display: "flex", alignItems: "center", gap: "12px" },
  qtyBtn: {
    width: "34px", height: "34px", borderRadius: "50%", border: "none",
    background: "#f1f5f9", color: "#0f172a", fontSize: "1.2rem", fontWeight: 700, cursor: "pointer",
  },
  qtyNum: { fontSize: "1.1rem", fontWeight: 700, minWidth: "24px", textAlign: "center", color: "#0f172a" },
  summaryBar: {
    marginTop: "24px", background: "#0f172a", borderRadius: "14px",
    padding: "16px 20px", display: "flex", justifyContent: "space-between",
    alignItems: "center", flexWrap: "wrap", gap: "12px",
  },
  summaryRooms: { color: "#94a3b8", fontSize: "0.85rem" },
  summaryPrice: { color: "#fff", fontWeight: 800, fontSize: "1.1rem" },
  bookBtn: {
    background: "#2563eb", color: "#fff", border: "none", borderRadius: "10px",
    padding: "10px 24px", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer",
  },
  hint: { textAlign: "center", color: "#94a3b8", marginTop: "24px", fontSize: "0.9rem" },
  reviewSection: { marginTop: "40px" },
  ratingBox: {
    background: "#eff6ff", color: "#2563eb", padding: "12px 18px",
    borderRadius: "12px", fontWeight: "700", marginBottom: "20px", width: "fit-content",
  },
  reviewList: { display: "flex", flexDirection: "column", gap: "16px" },
  reviewCard: {
    background: "#fff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px",
  },
  reviewTop: { display: "flex", justifyContent: "space-between", marginBottom: "10px" },
  reviewRating: { fontWeight: "700", color: "#f59e0b" },
  reviewComment: { color: "#475569", lineHeight: "1.7" },
  noReviews: { color: "#94a3b8" },
  reviewForm: { marginBottom: "30px", display: "flex", flexDirection: "column", gap: "14px" },
  formTitle: { fontSize: "1rem", fontWeight: "700", color: "#0f172a" },
  select: { padding: "12px", borderRadius: "10px", border: "1px solid #cbd5e1", outline: "none" },
  textarea: {
    minHeight: "100px", padding: "14px", borderRadius: "12px",
    border: "1px solid #cbd5e1", resize: "none", outline: "none",
  },
  reviewBtn: {
    background: "#2563eb", color: "#fff", border: "none",
    borderRadius: "10px", padding: "12px", fontWeight: "700", cursor: "pointer",
  },

  // ── Map styles ──
  mapSection: { marginTop: "40px" },

  addressPill: {
    display: "inline-flex", alignItems: "center", gap: "8px",
    background: "#f1f5f9", border: "1px solid #e2e8f0",
    borderRadius: "999px", padding: "8px 16px",
    marginBottom: "16px", fontSize: "0.88rem", color: "#475569",
  },
  addressIcon: { fontSize: "1rem" },
  addressText: { fontWeight: 500 },

  mapStatus: {
    display: "flex", alignItems: "center", gap: "10px",
    color: "#64748b", fontSize: "0.9rem", marginBottom: "12px",
  },
  mapSpinner: {
    display: "inline-block", width: "16px", height: "16px",
    border: "2px solid #e2e8f0", borderTopColor: "#2563eb",
    borderRadius: "50%", animation: "spin 0.7s linear infinite",
  },
  mapErrorBox: {
    background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca",
    borderRadius: "12px", padding: "12px 16px", fontSize: "0.9rem",
    marginBottom: "12px",
  },

  mapWrapper: { position: "relative", isolation: "isolate", zIndex: 0 },
  map: {
    width: "100%", height: "380px",
    borderRadius: "18px", overflow: "hidden",
    border: "2px solid #e2e8f0",
    boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
  },

  gmapsLink: {
    display: "inline-flex", alignItems: "center", marginTop: "10px",
    fontSize: "0.85rem", fontWeight: 600, color: "#2563eb",
    textDecoration: "none", gap: "4px",
  },

  popupContent: { minWidth: "140px" },
  popupTitle: { fontSize: "0.95rem", color: "#0f172a" },
  popupAddr: { fontSize: "0.82rem", color: "#64748b" },
};