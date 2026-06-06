import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./MyListings.css";

function MyListings() {
  const [listings, setListings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/listings/my").then((res) =>
  setListings(res.data?.listings || [])
);
  }, []);

  const deleteHotel = async (id) => {
    if (!window.confirm("Are you sure you want to delete this property? This action cannot be undone.")) return;
    try {
      await API.delete(`/listings/${id}`);
      setListings((prev) => prev.filter((l) => l._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  const filteredListings = listings.filter(l => 
    l.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="my-listings-page">
      <div className="my-listings-container">
        
        {/* HEADER SECTION */}
        <header className="page-header">
          <div className="header-left">
            <h1>Property Portfolio</h1>
            <p>You have <strong>{listings.length}</strong> active properties listed.</p>
          </div>
          <button className="add-new-btn" onClick={() => navigate("/add")}>
            <span className="plus-icon">+</span> List New Property
          </button>
        </header>

        {/* SEARCH & FILTERS */}
        <div className="filter-bar">
          <input 
            type="text" 
            placeholder="Search by name or location..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {filteredListings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏨</div>
            <h3>No properties found</h3>
            <p>Start by adding your first hotel listing to reach thousands of travelers.</p>
            <button onClick={() => navigate("/add")}>Get Started</button>
          </div>
        ) : (
          <div className="property-list">
            {filteredListings.map((l) => {
              const totalRooms = l.rooms?.reduce((sum, r) => sum + (r.totalRooms || 0), 0) || 0;
              const availableRooms = l.rooms?.reduce((sum, r) => sum + (r.availableRooms || 0), 0) || 0;
              const occupancy = totalRooms > 0 ? Math.round(((totalRooms - availableRooms) / totalRooms) * 100) : 0;

              return (
                <div key={l._id} className="property-row">
                  {/* Image & Main Info */}
                  <div className="property-main">
                    <div className="property-img">
                      {l.image ? (
                        <img
  src={`${import.meta.env.VITE_API_URL.replace("/api", "")}${l.image}`}
  alt={l.title}
/>
                      ) : (
                        <div className="img-none">No Image</div>
                      )}
                    </div>
                    <div className="property-details">
                      <h3>{l.title}</h3>
                      <span className="property-loc">
  {l.location}, {l.state}
</span>
                      <div className="property-tags">
                        <span className={`status-pill ${availableRooms > 0 ? 'live' : 'sold'}`}>
                          {availableRooms > 0 ? '● Active' : '● Sold Out'}
                        </span>
                        <span className="room-count-pill">{l.rooms?.length || 0} Room Types</span>
                      </div>
                    </div>
                  </div>

                  {/* Property Stats */}
                  <div className="property-stats">
                    <div className="stat-group">
                      <span className="stat-val">{availableRooms}/{totalRooms}</span>
                      <span className="stat-lab">Availability</span>
                    </div>
                    <div className="stat-group">
                      <div className="occupancy-bar-bg">
                        <div className="occupancy-bar-fill" style={{ width: `${occupancy}%` }}></div>
                      </div>
                      <span className="stat-lab">{occupancy}% Occupied</span>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="property-actions">
                    <button className="btn-circle view" title="View" onClick={() => navigate(`/hotel/${l._id}`)}>👁</button>
                    <button className="btn-circle edit" title="Edit" onClick={() => navigate(`/edit/${l._id}`)}>✏️</button>
                    <button className="btn-circle delete" title="Delete" onClick={() => deleteHotel(l._id)}>🗑</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyListings;