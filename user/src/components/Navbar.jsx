import { useEffect, useState, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');

  :root {
    --red-deep: #b91c1c;
    --red-main: #dc2626;
    --red-light: #ef4444;
    --red-glow: rgba(220, 38, 38, 0.35);
    --white: #ffffff;
    --cream: #fff7f7;
    --nav-height: 68px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  /* ── NAVBAR SHELL ───────────────────────────────────────── */
  .wander-nav {
    position: sticky;
    top: 0;
    z-index: 1000;
    width: 100%;
    background: linear-gradient(135deg, #b91c1c 0%, #dc2626 55%, #c41f1f 100%);
    box-shadow: 0 2px 20px rgba(0,0,0,0.25), 0 1px 0 rgba(255,255,255,0.08) inset;
    font-family: 'DM Sans', sans-serif;
  }

  /* subtle noise texture overlay */
  .wander-nav::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    opacity: 0.4;
  }

  .wander-nav-inner {
    position: relative;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    height: var(--nav-height);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* ── BRAND ──────────────────────────────────────────────── */
  .wander-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    user-select: none;
  }

  .wander-brand-icon {
    width: 34px;
    height: 34px;
    background: rgba(255,255,255,0.18);
    border: 1px solid rgba(255,255,255,0.3);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 17px;
    backdrop-filter: blur(4px);
    transition: transform 0.3s ease, background 0.3s ease;
  }

  .wander-brand:hover .wander-brand-icon {
    transform: rotate(-8deg) scale(1.1);
    background: rgba(255,255,255,0.28);
  }

  .wander-brand-name {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: 0.3px;
    text-shadow: 0 1px 8px rgba(0,0,0,0.2);
  }

  /* ── LINKS WRAPPER ──────────────────────────────────────── */
  .wander-links {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* ── SHARED LINK STYLE ──────────────────────────────────── */
  .wander-link {
    position: relative;
    color: rgba(255,255,255,0.88);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.2px;
    padding: 8px 14px;
    border-radius: 8px;
    transition: color 0.2s ease, background 0.2s ease;
    white-space: nowrap;
  }

  .wander-link::after {
    content: '';
    position: absolute;
    bottom: 5px;
    left: 50%;
    transform: translateX(-50%) scaleX(0);
    width: 60%;
    height: 2px;
    border-radius: 2px;
    background: rgba(255,255,255,0.7);
    transition: transform 0.25s ease;
  }

  .wander-link:hover {
    color: #ffffff;
    background: rgba(255,255,255,0.12);
  }

  .wander-link:hover::after {
    transform: translateX(-50%) scaleX(1);
  }

  /* active state */
  .wander-link.active {
    color: #dc2626;
    background: #ffffff;
    font-weight: 600;
    box-shadow: 0 2px 12px rgba(0,0,0,0.18);
  }

  .wander-link.active::after {
    display: none;
  }

  /* ── DIVIDER ────────────────────────────────────────────── */
  .wander-divider {
    width: 1px;
    height: 22px;
    background: rgba(255,255,255,0.25);
    margin: 0 6px;
    border-radius: 1px;
  }

  /* ── USER PILL ──────────────────────────────────────────── */
  .wander-user-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(255,255,255,0.14);
    border: 1px solid rgba(255,255,255,0.22);
    border-radius: 40px;
    padding: 5px 14px 5px 6px;
    cursor: pointer;
    transition: background 0.2s ease, box-shadow 0.2s ease;
    position: relative;
    user-select: none;
  }

  .wander-user-pill:hover {
    background: rgba(255,255,255,0.22);
    box-shadow: 0 0 0 2px rgba(255,255,255,0.15);
  }

  .wander-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #ffffff;
    color: #dc2626;
    font-size: 13px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  }

  .wander-user-name {
    font-size: 13px;
    font-weight: 600;
    color: #ffffff;
    max-width: 90px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .wander-chevron {
    font-size: 10px;
    color: rgba(255,255,255,0.7);
    transition: transform 0.2s ease;
  }

  .wander-user-pill.open .wander-chevron {
    transform: rotate(180deg);
  }

  /* ── DROPDOWN ───────────────────────────────────────────── */
  .wander-dropdown {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.06);
    min-width: 180px;
    overflow: hidden;
    opacity: 0;
    transform: translateY(-6px) scale(0.97);
    pointer-events: none;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  .wander-dropdown.open {
    opacity: 1;
    transform: translateY(0) scale(1);
    pointer-events: auto;
  }

  .wander-dropdown-header {
    padding: 14px 16px 10px;
    border-bottom: 1px solid #f3f4f6;
  }

  .wander-dropdown-header span {
    font-size: 11px;
    font-weight: 600;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }

  .wander-dropdown-header p {
    font-size: 14px;
    font-weight: 600;
    color: #111827;
    margin-top: 2px;
  }

  .wander-dropdown-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    color: #374151;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: background 0.15s ease;
    cursor: pointer;
    border: none;
    background: none;
    width: 100%;
    text-align: left;
  }

  .wander-dropdown-item:hover {
    background: #fef2f2;
    color: #dc2626;
  }

  .wander-dropdown-item .dd-icon {
    font-size: 16px;
    width: 20px;
    text-align: center;
  }

  .wander-dropdown-item.logout {
    border-top: 1px solid #f3f4f6;
    color: #dc2626;
    font-weight: 600;
  }

  .wander-dropdown-item.logout:hover {
    background: #fef2f2;
  }

  /* ── AUTH BUTTONS ───────────────────────────────────────── */
  .wander-login-btn {
    color: rgba(255,255,255,0.9);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 8px;
    transition: color 0.2s, background 0.2s;
  }

  .wander-login-btn:hover,
  .wander-login-btn.active {
    color: #fff;
    background: rgba(255,255,255,0.15);
  }

  .wander-signup-btn {
    color: #dc2626;
    background: #ffffff;
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
    padding: 8px 18px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    white-space: nowrap;
  }

  .wander-signup-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 16px rgba(0,0,0,0.2);
  }

  /* ── HAMBURGER (mobile) ─────────────────────────────────── */
  .wander-hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
    padding: 6px;
    border-radius: 8px;
    background: rgba(255,255,255,0.12);
    border: none;
    transition: background 0.2s;
  }

  .wander-hamburger:hover { background: rgba(255,255,255,0.22); }

  .wander-hamburger span {
    display: block;
    width: 22px;
    height: 2px;
    background: #ffffff;
    border-radius: 2px;
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  .wander-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .wander-hamburger.open span:nth-child(2) { opacity: 0; }
  .wander-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  /* ── MOBILE MENU ────────────────────────────────────────── */
  .wander-mobile-menu {
    display: none;
    flex-direction: column;
    background: #b91c1c;
    padding: 12px 20px 20px;
    gap: 4px;
    border-top: 1px solid rgba(255,255,255,0.15);
  }

  .wander-mobile-menu.open { display: flex; }

  .wander-mobile-link {
    color: rgba(255,255,255,0.88);
    text-decoration: none;
    font-size: 15px;
    font-weight: 500;
    padding: 11px 14px;
    border-radius: 8px;
    transition: background 0.15s;
  }

  .wander-mobile-link:hover,
  .wander-mobile-link.active {
    background: rgba(255,255,255,0.15);
    color: #ffffff;
  }

  .wander-mobile-link.active { font-weight: 600; }

  .wander-mobile-logout {
    margin-top: 8px;
    background: rgba(255,255,255,0.15);
    color: #ffffff;
    border: 1px solid rgba(255,255,255,0.3);
    border-radius: 8px;
    padding: 11px 14px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    text-align: left;
    transition: background 0.15s;
  }

  .wander-mobile-logout:hover { background: rgba(255,255,255,0.25); }

  @media (max-width: 768px) {
    .wander-links { display: none; }
    .wander-hamburger { display: flex; }
  }
`;

function Navbar() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user")));
    setMobileOpen(false);
    setDropOpen(false);
  }, [location]);

  // close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <>
      <style>{styles}</style>
      <nav className="wander-nav">
        <div className="wander-nav-inner">

          {/* BRAND */}
          <Link
  to="/"
  className="wander-brand"
  onClick={() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    window.location.href = "/";
  }}
>
  <div className="wander-brand-icon">🏨</div>

  <span className="wander-brand-name">
    WanderStay
  </span>
</Link>
          {/* DESKTOP LINKS */}
          <div className="wander-links">
            <NavLink to="/" end className={({ isActive }) => "wander-link" + (isActive ? " active" : "")}>
              Home
            </NavLink>

            {user?.token ? (
              <>
                <NavLink to="/my-bookings" className={({ isActive }) => "wander-link" + (isActive ? " active" : "")}>
                  My Bookings
                </NavLink>
                <NavLink to="/wishlist" className={({ isActive }) => "wander-link" + (isActive ? " active" : "")}>
                  Wishlist
                </NavLink>

                <div className="wander-divider" />

                {/* User pill + dropdown */}
                <div style={{ position: "relative" }} ref={dropRef}>
                  <div
                    className={`wander-user-pill${dropOpen ? " open" : ""}`}
                    onClick={() => setDropOpen((p) => !p)}
                  >
                    <div className="wander-avatar">{initials}</div>
                    <span className="wander-user-name">{firstName}</span>
                    <span className="wander-chevron">▼</span>
                  </div>

                  <div className={`wander-dropdown${dropOpen ? " open" : ""}`}>
                    <div className="wander-dropdown-header">
                      <span>Signed in as</span>
                      <p>{user?.name || "User"}</p>
                    </div>
                    <Link to="/profile" className="wander-dropdown-item">
                      <span className="dd-icon">👤</span> My Profile
                    </Link>
                    <Link to="/my-bookings" className="wander-dropdown-item">
                      <span className="dd-icon">📋</span> My Bookings
                    </Link>
                    <Link to="/wishlist" className="wander-dropdown-item">
                      <span className="dd-icon">❤️</span> Wishlist
                    </Link>
                    <button onClick={logout} className="wander-dropdown-item logout">
                      <span className="dd-icon">🚪</span> Sign Out
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <NavLink to="/login" className={({ isActive }) => "wander-login-btn" + (isActive ? " active" : "")}>
                  Login
                </NavLink>
                <NavLink to="/register" className="wander-signup-btn">
                  Sign Up
                </NavLink>
              </>
            )}
          </div>

          {/* HAMBURGER */}
          <button
            className={`wander-hamburger${mobileOpen ? " open" : ""}`}
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>

        {/* MOBILE MENU */}
        <div className={`wander-mobile-menu${mobileOpen ? " open" : ""}`}>
          <NavLink to="/" end className={({ isActive }) => "wander-mobile-link" + (isActive ? " active" : "")}>🏠 Home</NavLink>

          {user?.token ? (
            <>
              <NavLink to="/my-bookings" className={({ isActive }) => "wander-mobile-link" + (isActive ? " active" : "")}>📋 My Bookings</NavLink>
              <NavLink to="/wishlist" className={({ isActive }) => "wander-mobile-link" + (isActive ? " active" : "")}>❤️ Wishlist</NavLink>
              <NavLink to="/profile" className={({ isActive }) => "wander-mobile-link" + (isActive ? " active" : "")}>👤 Profile</NavLink>
              <button onClick={logout} className="wander-mobile-logout">🚪 Sign Out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => "wander-mobile-link" + (isActive ? " active" : "")}>Login</NavLink>
              <NavLink to="/register" className={({ isActive }) => "wander-mobile-link" + (isActive ? " active" : "")}>Sign Up</NavLink>
            </>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;