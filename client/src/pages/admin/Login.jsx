import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import "./Admin.css";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  // Already signed in, so go straight to the dashboard
  if (user) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not sign in. Make sure the server is running."
      );
      setSending(false);
    }
  };

  return (
    <main className="page">
      <div className="container">
        <form className="admin-login" onSubmit={handleSubmit}>
          <h1>
            Admin <span>sign in</span>
          </h1>
          <p>Sign in to add projects, edit credits and read messages.</p>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="username"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              autoComplete="current-password"
              required
            />
          </label>

          <button
            type="submit"
            className="btn btn-primary admin-btn"
            disabled={sending}
          >
            {sending ? "Signing in..." : "Sign in"}
          </button>

          {error && (
            <p className="admin-note bad" role="alert">
              {error}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}