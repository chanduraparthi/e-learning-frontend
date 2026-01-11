import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.container}>
      <h1>Learn Anytime, Anywhere</h1>
      <p>Join thousands of learners today.</p>

      <div>
        <Link to="/signup">
          <button>Get Started</button>
        </Link>
        <Link to="/login">
          <button>Login</button>
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
  },
};
