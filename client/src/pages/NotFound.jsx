import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="page">
      <div
        className="container"
        style={{
          minHeight: "55vh",
          display: "grid",
          placeItems: "center",
          textAlign: "center",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "clamp(5rem, 20vw, 9rem)",
              fontWeight: 800,
              lineHeight: 1,
              background: "linear-gradient(90deg, #38bdf8, #a78bfa, #f472b6)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            404
          </div>
          <h1 style={{ margin: "0.5rem 0" }}>Page not found</h1>
          <p style={{ color: "var(--soft)", margin: "0 0 2rem" }}>
            The page you are looking for does not exist or has moved.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}