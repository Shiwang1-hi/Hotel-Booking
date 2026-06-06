import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();
  const location = useLocation();

  // re-check token on every route change
  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, [location]);

  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");

  setToken(null);

  navigate("/login");
};

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          WanderStay
        </Link>

        <div className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            Home
          </NavLink>

          {!token ? (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              >
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              >
                Dashboard
              </NavLink>

              <NavLink
                to="/my-hotels"
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              >
                My Hotels
              </NavLink>

              <NavLink
                to="/profile"
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              >
                Profile
              </NavLink>

              <button onClick={logout} className="logout-btn">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;