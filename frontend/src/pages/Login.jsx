import { useState } from "react";
import { loginUser } from "../api";
import "./Auth.css";

function Login({ onSuccess, goToSignup }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    loginUser(form)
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
          <h2>Welcome back</h2>
          <p className="auth-sub">Login to your account</p>

          {error && <div className="auth-error">{error}</div>}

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
            placeholder="Your password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Please wait..." : "Login"}
          </button>

          <p className="auth-switch">
            Don't have an account?{" "}
            <span onClick={goToSignup}>Sign up</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;