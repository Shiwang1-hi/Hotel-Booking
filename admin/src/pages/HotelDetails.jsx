import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";
import "./HotelDetails.css";

function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const res = await API.get(`/listings/${id}`);
        setHotel(res.data.listing);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHotel();
  }, [id]);

  const deleteHotel = async () => {
    if (!window.confirm("Are you sure you want to delete this hotel?")) return;

    try {
      await API.delete(`/listings/${id}`);
      alert("Hotel deleted");
      navigate("/my-hotels");
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (!hotel) return <div className="loader">Loading hotel...</div>;

  return (
    <div className="details-page">
      <div className="details-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="details-card">
          <div className="details-image">
            {hotel.image ? (
              <img
                src={`${import.meta.env.VITE_API_URL.replace("/api", "")}${hotel.image}`}
                alt={hotel.title}
              />
            ) : (
              <div className="image-placeholder">No Image</div>
            )}
          </div>

          <div className="details-content">
            <h2>{hotel.title}</h2>
            <p className="location">
  📍 {hotel.location}, {hotel.state}
</p>
            <p className="description">{hotel.description}</p>

            <h3>Room Details</h3>

            <div className="rooms-list">
              {hotel.rooms?.map((room, i) => (
                <div key={i} className="room-card">
                  <div>
                    <h4>{room.type}</h4>
                    <p>₹{room.price}</p>
                  </div>

                  <div>
                    <p>Total: {room.totalRooms}</p>
                    <p>
                      Available:{" "}
                      <span
                        className={
                          room.availableRooms > 0
                            ? "available"
                            : "soldout"
                        }
                      >
                        {room.availableRooms}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* ✅ ACTION BUTTONS */}
            <div className="action-buttons">
              <button
                className="edit-btn"
                onClick={() => navigate(`/edit/${id}`)}
              >
                Update Hotel
              </button>

              <button className="delete-btn" onClick={deleteHotel}>
                Delete Hotel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;