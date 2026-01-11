import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="card">
      <h1>Welcome to LearnHub</h1>
      <p>Learn new skills. Enroll in courses. Grow your career.</p>

      <div style={{ marginTop: "20px" }}>
        <Link to="/login">
          <button>Login</button>
        </Link>

        <Link to="/signup" style={{ marginLeft: "10px" }}>
          <button>Signup</button>
        </Link>
      </div>
    </div>
  );
}
