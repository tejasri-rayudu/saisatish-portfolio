import { Link } from "react-router-dom";
import ParticleField from "./ParticleField.jsx";
import "./HeroVideo.css";

export default function HeroVideo() {
  const name = "Sai Satish Kumar";
  const role = "VFX Prep Lead & Senior Prep Artist";
  const intro =
    "I prepare shots for compositing with clean plates, wire and rig removal, paint and roto. I have worked on international films, web series and big Indian productions.";

  // Which part of the photo stays visible when it is cropped.
  // Try: "center top", "center center" or "center 30%"
  const photoPosition = "center top";

  // The two skill cards (the blue style is "roto", the pink style is "paint")
  const skills = [
    {
      name: "Prep",
      note: "Clean plates and cleanup",
      tone: "roto",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 13l9 5 9-5" />
        </svg>
      ),
    },
    {
      name: "Paint",
      note: "Wire and rig removal",
      tone: "paint",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 3l2 2-9.5 9.5-2-2z" />
          <path d="M9.5 12.5C6.5 12 4 14 4 17c0 1.3-.6 2.3-1.5 3 3.5.9 7.5-.3 7.5-3.5" />
        </svg>
      ),
    },
  ];

  const stats = [
    { value: "7+", label: "Years of experience" },
    { value: "50+", label: "Shots delivered" },
    { value: "10+", label: "Projects completed" },
  ];

  return (
    <section className="hero">
      {/* Background video (optional): put hero-reel.mp4 in public/videos */}
      <video
        className="hero-video"
        src="/videos/hero-reel.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="hero-overlay" />
      <div className="hero-glow" />
      <ParticleField />

      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-skills">
            {skills.map((s) => (
              <div key={s.name} className={`hero-skill hero-skill-${s.tone}`}>
                <span className="hero-skill-icon">{s.icon}</span>
                <span className="hero-skill-text">
                  <strong>{s.name}</strong>
                  <small>{s.note}</small>
                </span>
              </div>
            ))}
          </div>

          <h1>
            Hello 👋 I’m <span>{name}</span>
          </h1>
          <h2 className="hero-role">{role}</h2>
          <p>{intro}</p>

          <div className="hero-buttons">
            <Link to="/works" className="btn btn-primary">
              View My Works
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Get In Touch
            </Link>
          </div>

          <div className="hero-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Photo: public/images/profile.jpg */}
        <div className="hero-photo">
          <div className="hero-photo-frame">
            <img
              src="/images/profile.jpg"
              alt={`${name}, ${role}`}
              style={{ objectPosition: photoPosition }}
            />
          </div>
          <div className="hero-badge">
            <i /> Available for work
          </div>
        </div>
      </div>
    </section>
  );
}