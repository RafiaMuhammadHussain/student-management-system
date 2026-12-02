import { useState } from "react";
import { registerUser } from "../api";
import "./Auth.css";

function Signup({ onSuccess, goToLogin }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    registerUser(form)
      .then((user) => {
        setLoading(false);
        onSuccess(user);
      })
      .catch((err) => {
        setLoading(false);
        setError(err.message);
      });
  }

  return (
    <div className="auth-page">
      <div className="auth-side">
        <div className="auth-logo">S</div>
        <h1>Studently</h1>
        <p>Manage all your students in one simple place.</p>
      </div>

      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Create account</h2>
          <p className="auth-sub">Sign up to get started</p>

          {error && <div className="auth-error">{error}</div>}

          <label>Name</label>
          <input
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            name="email"
            type="email"
            placeholder="example@gmail.com"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="At least 6 characters"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Please wait..." : "Sign up"}
          </button>

          <p className="auth-switch">
            Already have an account? <span onClick={goToLogin}>Login</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;