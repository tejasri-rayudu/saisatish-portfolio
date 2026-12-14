import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CreditsList from "../components/CreditsList.jsx";
import { fetchCredits } from "../services/api.js";
import "./Credits.css";

export default function Credits() {
  const [credits, setCredits] = useState(null); // null = still loading

  useEffect(() => {
    fetchCredits()
      .then(setCredits)
      .catch(() => setCredits([]));
  }, []);

  const list = credits || [];

  return (
    <main className="page credits">
      <div className="container">
        {/* ----- Film-strip banner ----- */}
        <header className="cr-banner">
          <span className="cr-reel" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="9.5" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="12" cy="6.4" r="1.4" />
              <circle cx="17.3" cy="10.2" r="1.4" />
              <circle cx="15.3" cy="16.4" r="1.4" />
              <circle cx="8.7" cy="16.4" r="1.4" />
              <circle cx="6.7" cy="10.2" r="1.4" />
            </svg>
          </span>

          <div className="cr-banner-text">
            <span className="cr-live">
              <i /> Now showing
            </span>
            <h1>
              Films and series I have <span>worked on</span>
            </h1>
            <p>Click a poster to see the credits screen with my name on it.</p>
          </div>
        </header>

        {/* ----- Filters and poster cards (unchanged) ----- */}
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