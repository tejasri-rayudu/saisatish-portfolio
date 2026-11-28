import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import VideoPlayer from "../components/VideoPlayer.jsx";
import BeforeAfterSlider from "../components/BeforeAfterSlider.jsx";
import { fetchProject, imageUrl } from "../services/api.js";
import "./WorkDetails.css";

export default function WorkDetails() {
  const { slug } = useParams(); // the last part of the address, like "hero-roto"
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    window.scrollTo(0, 0);

    fetchProject(slug)
      .then(setProject)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <main className="page">
        <div className="container">
          <p className="works-note">Loading project...</p>
        </div>
      </main>
    );
  }

  if (notFound || !project) {
    return (
      <main className="page">
        <div className="container">
          <h1>Project not found</h1>
          <p className="works-note">
            This project may have been removed, or the server is not running.
          </p>
          <Link to="/works" className="btn btn-primary">
            Back to works
          </Link>
        </div>
      </main>
    );
  }

  const {
    title,
    category,
    role,
    year,
    description,
    tools = [],
    videoUrl,
    videoFile,
    beforeImage,
    afterImage,
    thumbnail,
    gallery = [],
  } = project;

  // The best picture to show when there is no video or slider
  const cover = thumbnail || afterImage || beforeImage || gallery[0] || "";
  const hasVideo = Boolean(videoFile || videoUrl);
  const hasSlider = Boolean(beforeImage && afterImage);
  const nothing = !hasVideo && !hasSlider && !cover && gallery.length === 0;

  return (
    <main className="page details">
      <div className="container">
        <Link to="/works" className="details-back">
          ← Back to works
        </Link>

        <header className="details-head">
          <span className="details-category">{category}</span>
          <h1>{title}</h1>
          <p className="details-meta">
            {[role, year].filter(Boolean).join(" · ")}
          </p>
        </header>

        <div className="details-layout">
          <div className="details-media">
            {/* An uploaded video file */}
            {videoFile && (
              <video
                className="details-video"
                src={imageUrl(videoFile)}
                poster={cover ? imageUrl(cover) : undefined}
                controls
                playsInline
                preload="metadata"
              />
            )}

            {/* A YouTube or Vimeo link */}
            <VideoPlayer url={videoUrl} title={title} />

            {/* Before and after slider */}
            <BeforeAfterSlider before={beforeImage} after={afterImage} />

            {/* The main picture, when there is no video or slider */}
            {!hasVideo && !hasSlider && cover && (
              <img className="details-cover" src={imageUrl(cover)} alt={title} />
            )}

            {nothing && (
              <div className={`details-empty details-${category?.toLowerCase()}`}>
                <span>Video and breakdown pictures coming soon</span>
              </div>
            )}

            {/* Breakdown pictures */}
            {gallery.length > 0 && (
              <div>
                <h3 className="details-sub">Breakdown pictures</h3>
                <div className="details-gallery">
                  {gallery.map((src, index) => (
                    <a key={src} href={imageUrl(src)} target="_blank" rel="noreferrer">
                      <img
                        src={imageUrl(src)}
                        alt={`${title} breakdown ${index + 1}`}
                        loading="lazy"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="details-info">
            <h3>About this project</h3>
            <p>{description || "Details will be added soon."}</p>

            {tools.length > 0 && (
              <>
                <h3>Tools used</h3>
                <div className="details-tools">
                  {tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </>
            )}

            <Link to="/contact" className="btn btn-primary">
              Work with me
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}