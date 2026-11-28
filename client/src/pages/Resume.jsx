import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle.jsx";
import "./Resume.css";

export default function Resume() {
  // The file inside client/public
  const file = "/resume.pdf";

  const facts = ["VFX Prep Lead", "7+ years", "Prep · Paint · Roto", "Nuke · Silhouette · Mocha Pro"];

  return (
    <main className="page resume">
      <div className="container">
        <SectionTitle
          title="My"
          highlight="resume"
          text="Experience, skills and the films I have worked on. Download a copy to keep."
        />

        <div className="resume-bar">
          <div className="resume-facts">
            {facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>

          <div className="resume-actions">
            <a
              href={file}
              download="Sai-Satish-Kumar-Resume.pdf"
              className="btn btn-primary"
            >
              Download PDF
            </a>
            <a
              href={file}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Open full screen
            </a>
          </div>
        </div>

        {/* The resume, shown inside a glowing frame */}
        <div className="resume-viewer">
          <div className="resume-frame">
            <iframe
              src={`${file}#toolbar=0&navpanes=0&view=FitH`}
              title="Sai Satish Kumar resume"
            />
          </div>
        </div>

        {/* Phones cannot show a PDF inside a page, so they get buttons instead */}
        <div className="resume-mobile">
          <p>Tap a button to read the resume.</p>
          <a href={file} target="_blank" rel="noreferrer" className="btn btn-primary">
            Open resume
          </a>
        </div>

        <p className="resume-back">
          <Link to="/about">← Back to About</Link>
        </p>
      </div>
    </main>
  );
}