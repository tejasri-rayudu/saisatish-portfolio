import { useEffect, useState } from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { fetchProjects } from "../services/api.js";
import "./Works.css";

const CATEGORIES = ["All", "Prep", "Paint", "Roto"];

export default function Works() {
  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ask the server for projects whenever the filter changes
  useEffect(() => {
    setLoading(true);
    setError("");

    fetchProjects({ category })
      .then(setProjects)
      .catch(() =>
        setError("Could not load projects. Make sure the server is running.")
      )
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <main className="page works">
      <div className="container">
        <SectionTitle
          title="Selected"
          highlight="work"
                    text="Prep, paint and roto work from recent projects. Click a project to see the details."
        />

        <div className="filters">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={c === category ? "filter active" : "filter"}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {loading && <p className="works-note">Loading projects...</p>}
        {error && <p className="works-note works-error">{error}</p>}

        {!loading && !error && projects.length === 0 && (
          <p className="works-note">No projects in this category yet.</p>
        )}

        <div className="works-grid">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
}