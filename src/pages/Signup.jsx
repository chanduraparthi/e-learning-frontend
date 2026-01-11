import { useState } from "react";
import { signupUser } from "../api/api";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await signupUser(form);
    setMessage(res.message || "Signup failed");
  };

  return (
    <div className="page">
      <div className="page-content">
        <div className="card">
          <h2>Signup</h2>

          <form className="form" onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Name"
              onChange={handleChange}
            />

            <input
              name="email"
              placeholder="Email"
              onChange={handleChange}
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
            />

            <button type="submit">Signup</button>
          </form>

          {message && <p>{message}</p>}
        </div>
      </div>
    </div>
  );
}
