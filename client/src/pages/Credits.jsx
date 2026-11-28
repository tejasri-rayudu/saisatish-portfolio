import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CreditsList from "../components/CreditsList.jsx";
import { fetchCredits } from "../services/api.js";
import "./Credits.css";

// A number that counts up when the page opens
function Counter({ to }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1200, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to]);

  return <>{n}</>;
}

export default function Credits() {
  const [credits, setCredits] = useState(null); // null = still loading

  useEffect(() => {
    fetchCredits()
      .then(setCredits)
      .catch(() => setCredits([]));
  }, []);

  const list = credits || [];
  const count = (type) => list.filter((c) => c.type === type).length;

  const stats = [
    { label: "Credits", value: list.length },
    { label: "Films", value: count("Film") },
    { label: "Series", value: count("Series") },
    { label: "Ads", value: count("Ad") },
  ].filter((s, i) => i === 0 || s.value > 0);

  const titles = list.map((c) => c.title);

  return (
    <main className="page credits">
      <div className="container">
        <header className="cr-head">
          <span className="cr-tag">Credits</span>
          <h1>
            Films and series I have <span>worked on</span>
          </h1>
          <p>
            Click a poster to see the credits screen with my name on it.
          </p>
        </header>

        {list.length > 0 && (
          <div className="cr-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <strong>
                  <Counter to={s.value} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Moving strip of film titles */}
      {titles.length >= 3 && (
        <div className="cr-marquee" aria-hidden="true">
          <div className="cr-track">
            {[...titles, ...titles].map((t, i) => (
              <span key={i}>
                {t} <b>✦</b>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="container">
        {credits === null && <p className="works-note">Loading credits...</p>}

        {credits && list.length === 0 && (
          <p className="works-note">
            No credits yet. Add them in the admin dashboard.
          </p>
        )}

        {list.length > 0 && <CreditsList data={list} showFilters />}

        <div className="cr-cta">
          <h2>Want your film on this list?</h2>
          <p>Send me the details of your shots and I’ll reply within a day.</p>
          <Link to="/contact" className="btn btn-primary">
            Let’s work together
          </Link>
        </div>
      </div>
    </main>
  );
}