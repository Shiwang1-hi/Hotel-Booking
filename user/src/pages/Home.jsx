import { useEffect, useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import API from "../api";
import "./Home.css";

function Home() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [inputValue, setInputValue] = useState("");

  const [sort, setSort] = useState("");

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const location =
    searchParams.get("location") || "";

  useEffect(() => {
    setLoading(true);

    const keyword =
      search || location;

    API.get(
      `/listings?keyword=${keyword}&sort=${sort}`
    )
      .then((res) =>
        setListings(
          res.data?.listings || []
        )
      )
      .catch((err) => {
        console.log(err);
        setListings([]);
      })
      .finally(() =>
        setLoading(false)
      );
  }, [search, location, sort]);

  const toggleWishlist = async (
    hotel,
    e
  ) => {
    e.stopPropagation();

    try {
      await API.post(
        `/wishlist/${hotel._id}`
      );

      alert("Wishlist updated ❤️");
    } catch (err) {
      console.log(err);
    }
  };

  const handleDestinationClick = (
    city
  ) => {
    setSearch(city);

    navigate(
      `/?location=${encodeURIComponent(
        city
      )}`
    );

    setTimeout(() => {
      document
        .querySelector(".hotel-grid")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 300);
  };

  if (loading) {
    return (
      <div className="loader">
        Searching for the best stays...
      </div>
    );
  }

  return (
    <div className="home-container">
      <header className="home-header">
        <h2>
          Discover Your Next Stay
        </h2>

        <p>
          Explore top-rated hotels and
          comfortable rooms at the
          best prices.
        </p>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search by hotel, city, state, room type..."
            className="search-bar"
            value={inputValue}
            onChange={(e) =>
              setInputValue(
                e.target.value
              )
            }
          />

          <button
            className="search-btn"
            onClick={() =>
              setSearch(inputValue)
            }
          >
            Search
          </button>
        </div>

        <select
          className="filter-select"
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="">
            Sort By
          </option>

          <option value="low">
            Price: Low to High
          </option>

          <option value="high">
            Price: High to Low
          </option>
        </select>
      </header>

      {!search && !location && (
        <section className="top-destinations">
          <div className="destination-header">
            <p className="destination-eyebrow">
              Where to next
            </p>

            <h2 className="destination-title">
              Explore top destinations
            </h2>

            <p className="destination-subtitle">
              Trending places loved by
              travellers across India
            </p>
          </div>

          <div className="destination-grid">
            {[
              {
                city: "Goa",
                tag: "Trending",
                sub: "Beaches & nightlife",
                image:
                  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
              },

              {
                city: "Mumbai",
                sub: "City of dreams",
                image:
                  "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=800&q=80",
              },

              {
                city: "Kerala",
                tag: "Popular",
                sub: "Backwaters & spices",
                image:
                  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
                tall: true,
              },

              {
                city: "Manali",
                sub: "Mountains & snow",
                image:
                  "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
              },

              {
                city: "Jaipur",
                sub: "Palaces & culture",
                image:
                  "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80",
              },

              {
                city: "Delhi",
                sub: "History & heritage",
                image:
                  "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
              },
            ].map((item) => (
              <div
                key={item.city}
                className={`destination-card${
                  item.tall
                    ? " tall"
                    : ""
                }`}
                onClick={() =>
                  handleDestinationClick(
                    item.city
                  )
                }
              >
                <img
                  src={item.image}
                  alt={item.city}
                  className="destination-image"
                />

                <div className="destination-overlay" />

                <div className="destination-info">
                  <p className="destination-name">
                    {item.city}
                  </p>

                  <p className="destination-sub">
                    {item.sub}
                  </p>
                </div>

                {item.tag && (
                  <span className="destination-tag">
                    {item.tag}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {(search || location) && (
        <div className="active-filter">
          <span>
            Showing hotels in{" "}
            <strong>
              {search || location}
            </strong>
          </span>

          <button
            className="clear-filter"
            onClick={() => {
              setSearch("");
              setInputValue("");
              navigate("/");
            }}
          >
            ✕ Clear
          </button>
        </div>
      )}

      {listings.length === 0 &&
      !loading ? (
        <div className="no-results">
          <p>
            No hotels found in{" "}
            <strong>
              {search || location}
            </strong>
            .
          </p>

          <button
            className="clear-filter"
            onClick={() => {
              setSearch("");
              setInputValue("");
              navigate("/");
            }}
          >
            View all hotels
          </button>
        </div>
      ) : (
        <div className="hotel-grid">
          {Array.isArray(listings) &&
            listings.map((item) => (
              <article
                key={item._id}
                className="hotel-card"
                onClick={() =>
                  navigate(
                    `/hotel/${item._id}`
                  )
                }
              >
                <div className="image-wrapper">
                  <button
                    className="wishlist-btn"
                    onClick={(e) =>
                      toggleWishlist(
                        item,
                        e
                      )
                    }
                  >
                    ❤️
                  </button>

                  {item.image ? (
                    <img
                      src={`${import.meta.env.VITE_API_URL.replace(
                        "/api",
                        ""
                      )}${item.image}`}
                      alt={item.title}
                      className="hotel-image"
                    />
                  ) : (
                    <div className="image-placeholder">
                      No Image Available
                    </div>
                  )}
                </div>

                <div className="card-content">
                  <span className="location-badge">
                    📍 {item.location},{" "}
                    {item.state}
                  </span>

                  <h3 className="hotel-title">
                    {item.title}
                  </h3>

                  <p className="hotel-description">
                    {item.description}
                  </p>

                  <button
                    className="book-btn"
                    onClick={() =>
                      navigate(
                        `/hotel/${item._id}`
                      )
                    }
                  >
                    View Details
                  </button>
                </div>
              </article>
            ))}
        </div>
      )}
    </div>
  );
}

export default Home;