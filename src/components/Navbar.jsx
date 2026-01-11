import { Link } from "react-router-dom";
import { getUserFromToken, logout } from "../utils/auth";

export default function Navbar() {
  const user = getUserFromToken();

  return (
    <nav className="navbar">
      <h2>E-Learning</h2>

      <div className="nav-links">
        {user && user.role === "admin" && <Link to="/admin">Admin</Link>}
        {user && <Link to="/dashboard">Dashboard</Link>}
        {user && <Link to="/my-courses">My Courses</Link>}
        {!user && <Link to="/login">Login</Link>}

        {user && (
          <button onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}
