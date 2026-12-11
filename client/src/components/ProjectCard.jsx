import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { imageUrl } from "../services/api.js";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  const { slug, title, category, role, year, tools = [] } = project;
  const [broken, setBroken] = useState(false); // true when the picture file is missing

  // The best picture to show on the card
  const thumbnail =
    project.thumbnail ||
    project.afterImage ||
    project.beforeImage ||
    (project.gallery && project.gallery[0]) ||
    "";

  const showImage = Boolean(thumbnail) && !broken;

  const cardRef = useRef(null);

  // Turns the card towards the cursor and moves the shine
  const handleMove = (e) => {
    if (e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    el.style.setProperty("--ry", `${(x - 0.5) * 20}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 20}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };

  // Brings the card back to flat when the cursor leaves
  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <Link
      ref={cardRef}
      to={`/works/${slug}`}
      className="pcard"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div
        className={`pcard-media pcard-${(category || "Other").toLowerCase()}`}
        style={
          showImage ? { "--img": `url("${imageUrl(thumbnail)}")` } : undefined
        }
      >
        {showImage ? (
          <img
            src={imageUrl(thumbnail)}
            alt={title}
            loading="lazy"
            onError={() => setBroken(true)}
          />
        ) : (
          <span className="pcard-placeholder">{title}</span>
        )}
      </div>

      <span className="pcard-category">{category}</span>

      <div className="pcard-body">
        <h3>{title}</h3>
        <p className="pcard-meta">
          {[role, year].filter(Boolean).join(" · ")}
        </p>

        {tools.length > 0 && (
          <div className="pcard-tools">
            {tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}