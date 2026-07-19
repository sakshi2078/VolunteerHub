import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/styles.css";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const isLoggedIn = !!token;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
    window.location.reload();
  };

  const role = localStorage.getItem("role");

  // const [darkMode, setDarkMode] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <div className="nav-left">
          <Link to="/" className="logo">
            <span className="logo-icon">
              <Leaf size={28} strokeWidth={2.2} color="#2F6F57" />
            </span>
            <span className="logo-text">VolunteerHub</span>
          </Link>
          <nav>
            <ul className="nav-links">
              <li>
                <Link to="/">Home</Link>
              </li>

              {role === "ADMIN" && (
                <>
                  <Link to="/admin/dashboard">Dashboard</Link>

                  <Link to="/admin/volunteers">Volunteers</Link>

                  <Link to="/admin/ngos">NGOs</Link>

                  <Link to="/admin/events">Events</Link>
                </>
              )}

              {role === "VOLUNTEER" && (
                <>
                  <li>
                    <Link to="/events">Events</Link>
                  </li>

                  <li>
                    <Link to="/my-events">My Events</Link>
                  </li>
                </>
              )}

              {role === "NGO" && (
                <>
                  <li>
                    <Link to="/ngo">Dashboard</Link>
                  </li>

                  <li>
                    <Link to="/ngo/create">Create Event</Link>
                  </li>

                  <li>
                    <Link to="/ngo/events">Manage Events</Link>
                  </li>
                </>
              )}

              {!isLoggedIn && (
                <li>
                  <Link to="/events">Events</Link>
                </li>
              )}
            </ul>
          </nav>
        </div>

        <div className="nav-actions">
          {isLoggedIn ? (
            <>
              <Link to="/profile">Profile</Link>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/register" className="register-btn">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
