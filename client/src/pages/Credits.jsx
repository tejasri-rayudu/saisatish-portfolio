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
        {/* ----- Ticket header ----- */}
        <header className="cr-ticket">
          <span className="cr-notch cr-notch-top" aria-hidden="true" />
          <span className="cr-notch cr-notch-bottom" aria-hidden="true" />

          <div className="cr-stub">
            <b>{credits === null ? "–" : list.length}</b>
            <small>Titles</small>
          </div>

          <div className="cr-main">
            <span className="cr-now">Now showing</span>
            <h1>
              Films and series <span>I have worked on</span>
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

        {/* ----- Closing line ----- */}
        <div className="cr-end">
          <p>Want your film on this list?</p>
          <Link to="/contact" className="btn btn-primary">
            Let’s work together
          </Link>
        </div>
      </div>
    </main>
  );
}