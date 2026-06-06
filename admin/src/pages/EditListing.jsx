import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";
import "./EditListing.css";

function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    state: "",
  });

  const [rooms, setRooms] = useState([]);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await API.get(`/listings/${id}`);
        const found = res.data.listing;

        if (!found) {
          alert("Listing not found");
          navigate("/my-hotels");
          return;
        }

        setForm({
          title: found.title || "",
          description: found.description || "",
          location: found.location || "",
          state: found.state || "",
        });

        setRooms(found.rooms || []);
      } catch (err) {
        alert("Error loading listing");
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addRoom = () => {
    setRooms([
      ...rooms,
      {
        type: "",
        price: "",
        totalRooms: "",
        availableRooms: "",
      },
    ]);
  };

  const removeRoom = (index) => {
    setRooms(rooms.filter((_, i) => i !== index));
  };

  const handleRoomChange = (
    index,
    field,
    value
  ) => {
    const updated = [...rooms];

    updated[index][field] =
      ["price", "totalRooms", "availableRooms"].includes(
        field
      )
        ? value === ""
          ? ""
          : Number(value)
        : value;

    setRooms(updated);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("title", form.title);
      data.append(
        "description",
        form.description
      );
      data.append("location", form.location);
      data.append("state", form.state);

      data.append(
        "rooms",
        JSON.stringify(rooms)
      );

      if (image) {
        data.append("image", image);
      }

      await API.put(`/listings/${id}`, data);

      alert("Hotel updated successfully");

      navigate("/my-hotels");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Update failed"
      );
    }
  };

  if (loading) {
    return (
      <div className="edit-page">
        <div className="loading-box">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="edit-page">
      <div className="edit-card">
        <div className="edit-header">
          <h2>Edit Hotel</h2>

          <p>
            Update hotel details and manage
            room types easily.
          </p>
        </div>

        <form
          onSubmit={handleUpdate}
          className="edit-form"
        >
          <div className="grid-two">
            <div className="field">
              <label>Hotel Title</label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Location</label>

              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>State</label>

              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
                required
              />
            </div>
          </div>

          <div className="field">
            <label>Description</label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <div className="field">
            <label>Room Types</label>

            {rooms.map((room, index) => (
              <div
                key={index}
                className="grid-two"
                style={{ marginBottom: 10 }}
              >
                <input
                  placeholder="Room Type"
                  value={room.type}
                  onChange={(e) =>
                    handleRoomChange(
                      index,
                      "type",
                      e.target.value
                    )
                  }
                />

                <input
                  type="number"
                  placeholder="Price"
                  value={room.price}
                  onChange={(e) =>
                    handleRoomChange(
                      index,
                      "price",
                      e.target.value
                    )
                  }
                />

                <input
                  type="number"
                  placeholder="Total Rooms"
                  value={room.totalRooms}
                  onChange={(e) =>
                    handleRoomChange(
                      index,
                      "totalRooms",
                      e.target.value
                    )
                  }
                />

                <input
                  type="number"
                  placeholder="Available Rooms"
                  value={room.availableRooms}
                  onChange={(e) =>
                    handleRoomChange(
                      index,
                      "availableRooms",
                      e.target.value
                    )
                  }
                />

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() =>
                    removeRoom(index)
                  }
                >
                  Remove
                </button>
              </div>
            ))}

            <button
              type="button"
              className="btn-primary"
              onClick={addRoom}
            >
              + Add Room
            </button>
          </div>

          <div className="field">
            <label>Replace Image</label>

            <input
              type="file"
              onChange={(e) =>
                setImage(e.target.files[0])
              }
            />
          </div>

          <div className="actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                navigate("/my-hotels")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn-primary"
            >
              Update Hotel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditListing;