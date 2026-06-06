import { useEffect, useState, useMemo } from "react";
import API from "../api";
import "./Dashboard.css";

function Dashboard() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/listings/my")
      .then((res) => {
       setListings(res.data?.listings || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // useMemo prevents recalculating these every time the component updates
  const stats = useMemo(() => {
    const totalHotels = listings.length;
    
    const totals = listings.reduce((acc, hotel) => {
      hotel.rooms?.forEach(room => {
        acc.types += 1;
        acc.total += (room.totalRooms || 0);
        acc.available += (room.availableRooms || 0);
      });
      return acc;
    }, { types: 0, total: 0, available: 0 });

    return {
      totalHotels,
      totalRoomTypes: totals.types,
      totalRooms: totals.total,
      availableRooms: totals.available,
      bookedRooms: totals.total - totals.available
    };
  }, [listings]);

  if (loading) return <div className="loading-state">Loading Analytics...</div>;

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <div>
            <h1>Business Overview</h1>
            <p>Real-time performance across {stats.totalHotels} properties.</p>
          </div>
          <button className="refresh-btn" onClick={() => window.location.reload()}>Refresh Data</button>
        </header>

        {/* STATS GRID */}
        <div className="stats-grid">
          <StatCard label="Total Hotels" value={stats.totalHotels} desc="Active Listings" color="blue" />
          <StatCard label="Room Types" value={stats.totalRoomTypes} desc="Across all properties" color="green" />
          <StatCard label="Total Rooms" value={stats.totalRooms} desc="Capacity" color="purple" />
          <StatCard label="Available" value={stats.availableRooms} desc="Ready to book" color="orange" />
          <StatCard label="Occupied" value={stats.bookedRooms} desc="Current bookings" color="red" />
        </div>

        <div className="dashboard-main-content">
          {/* HOTEL BREAKDOWN */}
          <section className="dashboard-panel">
            <div className="panel-header">
              <h3>Property Performance</h3>
            </div>
            <div className="hotel-list">
              {listings.map((hotel) => (
                <div key={hotel._id} className="hotel-card">
                  <div className="hotel-info">
                    <h4>{hotel.title}</h4>
                   <div className="hotel-meta">
  <span>
    📍 {hotel.location},{" "}
    {hotel.state}
  </span>

  <span className="room-type-count">
    🛏️ {hotel.rooms?.length || 0}
    {" "}Room Types
  </span>
</div>
                  </div>
                  <div className="room-specs">
                    {hotel.rooms?.map((room, i) => (
                      <div key={i} className="room-pill">
                        <span className="room-name">{room.type}</span>
                        <div className="room-info">
  <span className="room-type">
    {room.type}
  </span>

  <span className="room-stat">
    <strong>
      {room.availableRooms}
    </strong>
    /{room.totalRooms} left
  </span>
</div>
                        <span className="room-price">₹{room.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

// Sub-component for cleaner code
function StatCard({ label, value, desc, color }) {
  return (
    <div className={`stat-card stat-${color}`}>
      <span className="stat-label">{label}</span>
      <h3>{value.toLocaleString()}</h3>
      <p>{desc}</p>
    </div>
  );
}

export default Dashboard;