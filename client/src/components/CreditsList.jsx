import { useEffect, useMemo, useState } from "react";
import TiltCard from "./TiltCard.jsx";
import { fetchCredits, imageUrl } from "../services/api.js";

const css = `
.cl-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 2.2rem;
}

.cl-filter {
  padding: 0.55rem 1.3rem;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--panel);
  color: var(--soft);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.cl-filter b {
  margin-left: 0.5rem;
  font-weight: 700;
  opacity: 0.7;
}

.cl-filter:hover {
  color: #fff;
  border-color: rgba(56, 189, 248, 0.6);
}

.cl-filter.on {
  background: #38bdf8;
  border-color: #38bdf8;
  color: #04152d;
}

/* ----- Poster cards ----- */
.cl-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1.6rem;
  margin-bottom: 2.5rem;
}

.cl-card.cl-card {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  aspect-ratio: 2 / 3;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: var(--panel);
  color: #fff;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.cl-card:hover {
  border-color: rgba(56, 189, 248, 0.7);
}

.cl-media {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 19px;
  background: #0b1f3d;
}

/* Soft blurred copy of the poster fills any gap around it */
.cl-media::before {
  content: "";
  position: absolute;
  inset: -20px;
  background-image: var(--img);
  background-size: cover;
  background-position: center;
  filter: blur(22px) brightness(0.5);
}

.cl-media img {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.cl-card:hover .cl-media img {
  transform: scale(1.04);
}

.cl-type {
  position: absolute;
  top: 0.9rem;
  left: 0.9rem;
  z-index: 2;
  padding: 0.25rem 0.85rem;
  border-radius: 999px;
  background: rgba(4, 21, 45, 0.92);
  border: 1px solid rgba(56, 189, 248, 0.55);
  color: #9defff;
  font-size: 0.76rem;
  font-weight: 700;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
}

.cl-info {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  padding: 3.2rem 1.1rem 1.1rem;
  border-radius: 0 0 19px 19px;
  background: linear-gradient(transparent, rgba(4, 21, 45, 0.96) 62%);
}

.cl-info strong {
  display: block;
  font-size: 1.08rem;
  line-height: 1.25;
}

.cl-info small {
  display: block;
  margin-top: 0.2rem;
  color: #cbd5e1;
  font-size: 0.85rem;
}

.cl-view {
  position: absolute;
  top: 0.9rem;
  right: 0.9rem;
  z-index: 2;
  padding: 0.25rem 0.85rem;
  border-radius: 999px;
  background: #fff;
  color: #04152d;
  font-size: 0.76rem;
  font-weight: 800;
  opacity: 0;
  transition: opacity 0.3s;
}

.cl-card:hover .cl-view,
.cl-card:focus-visible .cl-view {
  opacity: 1;
}

/* ----- Credits without a picture ----- */
.cl-more {
  margin: 0 0 1rem;
  color: var(--soft);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.cl-plain {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1rem;
}

.cl-text {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.1rem 1.3rem;
  border-radius: 16px;
  background: var(--panel);
  border: 1px solid var(--line);
  transition: transform 0.25s, border-color 0.25s;
}

.cl-text:hover {
  transform: translateY(-4px);
  border-color: rgba(56, 189, 248, 0.6);
}

.cl-text strong {
  display: block;
  font-size: 1.02rem;
}

.cl-text small {
  color: var(--soft);
}

.cl-text span {
  flex: none;
  padding: 0.2rem 0.8rem;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: #9defff;
  font-size: 0.76rem;
  font-weight: 700;
}

.cl-empty {
  padding: 2rem 1rem;
  text-align: center;
  color: var(--soft);
  border: 1px dashed var(--line);
  border-radius: 16px;
}

/* ----- Big viewer ----- */
.cl-box {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(2, 8, 22, 0.95);
  cursor: zoom-out;
}

.cl-figure {
  display: grid;
  gap: 0.9rem;
  justify-items: center;
  max-width: 100%;
  cursor: default;
}

.cl-figure img {
  display: block;
  max-width: 88vw;
  max-height: 80vh;
  border-radius: 14px;
  border: 1px solid var(--line);
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.7);
}

.cl-figure figcaption {
  text-align: center;
  color: #e2e8f0;
}

.cl-figure figcaption strong {
  display: block;
  font-size: 1.15rem;
}

.cl-figure figcaption small {
  color: var(--soft);
}

.cl-close,
.cl-nav {
  position: absolute;
  border: none;
  border-radius: 50%;
  background: #fff;
  color: #04152d;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.2s;
}

.cl-close:hover,
.cl-nav:hover {
  transform: scale(1.1);
}

.cl-close {
  top: 1rem;
  right: 1rem;
  width: 44px;
  height: 44px;
  font-size: 1.2rem;
}

.cl-nav {
  top: 50%;
  width: 48px;
  height: 48px;
  margin-top: -24px;
  font-size: 1.4rem;
}

.cl-prev {
  left: 1rem;
}

.cl-next {
  right: 1rem;
}

.cl-count {
  position: absolute;
  top: 1.4rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.3rem 1rem;
  border-radius: 999px;
  background: var(--panel);
  border: 1px solid var(--line);
  color: var(--soft);
  font-size: 0.85rem;
  font-weight: 700;
}

@media (max-width: 560px) {
  .cl-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  .cl-nav {
    top: auto;
    bottom: 1.2rem;
    margin-top: 0;
  }
}
`;

// data = a list passed in by the page (optional). showFilters = show the tabs.
export default function CreditsList({ data, showFilters = false }) {
  const [own, setOwn] = useState([]);
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(-1); // which picture is shown big (-1 = none)

  useEffect(() => {
    if (data) return;
    fetchCredits()
      .then(setOwn)
      .catch(() => setOwn([]));
  }, [data]);

  const credits = data || own;

  const types = useMemo(
    () => ["All", ...new Set(credits.map((c) => c.type).filter(Boolean))],
    [credits]
  );

  const shown = filter === "All" ? credits : credits.filter((c) => c.type === filter);
  const withPicture = shown.filter((c) => c.image);
  const plain = shown.filter((c) => !c.image);

  // Keyboard: Escape closes, arrow keys go to the next or previous picture
  useEffect(() => {
    if (open < 0) return;
    const total = withPicture.length;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(-1);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, withPicture.length]);

  // Nothing to show, so show nothing
  if (credits.length === 0) return null;

  const current = open >= 0 ? withPicture[open] : null;
  const total = withPicture.length;

  const choose = (type) => {
    setFilter(type);
    setOpen(-1);
  };

  return (
    <div>
      <style>{css}</style>

      {showFilters && types.length > 2 && (
        <div className="cl-filters">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              className={t === filter ? "cl-filter on" : "cl-filter"}
              onClick={() => choose(t)}
            >
              {t}
              <b>
                {t === "All" ? credits.length : credits.filter((c) => c.type === t).length}
              </b>
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 && <p className="cl-empty">No credits in this group yet.</p>}

      {withPicture.length > 0 && (
        <div className="cl-grid">
          {withPicture.map((c, index) => (
            <TiltCard
              key={c._id}
              as="button"
              type="button"
              className="cl-card"
              max={10}
              onClick={() => setOpen(index)}
              aria-label={`View the credits picture for ${c.title}`}
            >
              <span className="cl-media" style={{ "--img": `url("${imageUrl(c.image)}")` }}>
                <img src={imageUrl(c.image)} alt={c.title} loading="lazy" />
              </span>
              <span className="cl-type tilt-z3">{c.type}</span>
              <span className="cl-view tilt-z3">View</span>
              <span className="cl-info tilt-z2">
                <strong>{c.title}</strong>
                <small>{[c.role, c.year].filter(Boolean).join(" · ")}</small>
              </span>
            </TiltCard>
          ))}
        </div>
      )}

      {plain.length > 0 && (
        <>
          {withPicture.length > 0 && <p className="cl-more">More credits</p>}
          <div className="cl-plain">
            {plain.map((c) => (
              <div key={c._id} className="cl-text">
                <div>
                  <strong>{c.title}</strong>
                  <small>{[c.role, c.year].filter(Boolean).join(" · ") || "—"}</small>
                </div>
                <span>{c.type}</span>
              </div>
            ))}
          </div>
        </>
      )}

      {current && (
        <div className="cl-box" onClick={() => setOpen(-1)}>
          <span className="cl-count">
            {open + 1} / {total}
          </span>

          <button type="button" className="cl-close" aria-label="Close">
            ✕
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                className="cl-nav cl-prev"
                aria-label="Previous"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open - 1 + total) % total);
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="cl-nav cl-next"
                aria-label="Next"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen((open + 1) % total);
                }}
              >
                ›
              </button>
            </>
          )}

          <figure className="cl-figure" onClick={(e) => e.stopPropagation()}>
            <img src={imageUrl(current.image)} alt={current.title} />
            <figcaption>
              <strong>{current.title}</strong>
              <small>{[current.role, current.year].filter(Boolean).join(" · ")}</small>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}