import { useRef, useState } from "react";
import API from "../api";

function AddListing() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const fileInputRef = useRef();
  const [state, setState] = useState("");

  const [rooms, setRooms] = useState([
    { type: "", price: "", totalRooms: "", availableRooms: "" },
  ]);

  const addRoom = () => {
    setRooms([
      ...rooms,
      { type: "", price: "", totalRooms: "", availableRooms: "" },
    ]);
  };

  const removeRoom = (index) => {
    setRooms(rooms.filter((_, i) => i !== index));
  };

  const handleRoomChange = (index, field, value) => {
    const updated = [...rooms];

    updated[index][field] =
      ["price", "totalRooms", "availableRooms"].includes(field)
        ? value === ""
          ? ""
          : Number(value)
        : value;

    setRooms(updated);
  };

  // ✅ Full reset helper — clears every field including state & file input
  const resetForm = () => {
    setTitle("");
    setLocation("");
    setState("");           // ← was missing before
    setDescription("");
    setImage(null);
    setRooms([{ type: "", price: "", totalRooms: "", availableRooms: "" }]);

    // ✅ Clear the file input visually (controlled via ref)
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validRooms = rooms.filter(
      (room) =>
        room.type &&
        room.price !== "" &&
        room.totalRooms !== "" &&
        room.availableRooms !== ""
    );

    if (!title || !location) {
      alert("Please fill hotel details");
      return;
    }

    if (validRooms.length === 0) {
      alert("Please add at least one valid room");
      return;
    }

    const data = new FormData();
    data.append("title", title);
    data.append("location", location);
    data.append("state", state);
    data.append("description", description);
    if (image) data.append("image", image);
    data.append("rooms", JSON.stringify(validRooms));

    try {
      await API.post("/listings", data);
      alert("Hotel added successfully");
      resetForm(); // ← single call clears everything
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error adding hotel");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Add Hotel</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.section}>
          <input
            style={styles.input}
            placeholder="Hotel Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            style={styles.input}
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="text"
            placeholder="State"
            value={state}
            onChange={(e) => setState(e.target.value)}
            required
          />

          <textarea
            style={styles.input}
            placeholder="Hotel Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {/* ✅ ref attached so we can clear it programmatically */}
          <input
            style={styles.input}
            type="file"
            ref={fileInputRef}
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        <div style={styles.roomHeader}>
          <h3>Room Types</h3>
          <button type="button" onClick={addRoom} style={styles.addBtn}>
            + Add Room
          </button>
        </div>

        {rooms.map((room, index) => (
          <div key={index} style={styles.roomBox}>
            <div style={styles.roomGrid}>
              <input
                style={styles.input}
                placeholder="Room Type"
                value={room.type}
                onChange={(e) =>
                  handleRoomChange(index, "type", e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="number"
                placeholder="Price"
                value={room.price}
                onChange={(e) =>
                  handleRoomChange(index, "price", e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="number"
                placeholder="Total Rooms"
                value={room.totalRooms}
                onChange={(e) =>
                  handleRoomChange(index, "totalRooms", e.target.value)
                }
                required
              />

              <input
                style={styles.input}
                type="number"
                placeholder="Available Rooms"
                value={room.availableRooms}
                onChange={(e) =>
                  handleRoomChange(index, "availableRooms", e.target.value)
                }
                required
              />
            </div>

            <button
              type="button"
              onClick={() => removeRoom(index)}
              style={styles.removeBtn}
              disabled={rooms.length === 1}
            >
              Remove
            </button>
          </div>
        ))}

        <button type="submit" style={styles.submitBtn}>
          Submit Listing
        </button>
      </form>
    </div>
  );
}

export default AddListing;

const styles = {
  container: {
    padding: "30px",
    maxWidth: "600px",
    margin: "auto",
  },
  heading: {
    marginBottom: "20px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  roomHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  roomBox: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "8px",
  },
  roomGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  addBtn: {
    padding: "6px 10px",
    cursor: "pointer",
  },
  removeBtn: {
    marginTop: "10px",
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px",
    cursor: "pointer",
  },
  submitBtn: {
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },
};