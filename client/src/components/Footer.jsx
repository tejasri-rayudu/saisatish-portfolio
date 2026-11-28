import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const name = "Sai Satish Kumar";
  const email = "saisatish.vfx@gmail.com";

  // Replace these with his real profile links
  const socials = [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/satish-kumar-b8aa04293/" },
    { label: "Instagram", url: "https://www.instagram.com/saisatish.vfx/?hl=en" },
    
  ];

  const links = [
    { to: "/works", label: "Works" },
    { to: "/credits", label: "Credits" },
    { to: "/about", label: "About" },
    { to: "/resume", label: "Resume" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h4>{name}</h4>
          <p>
            VFX Prep Lead &amp; Senior Prep Artist. Clean plates, paint and roto
            for films and series.
          </p>
          <span className="footer-live">
            <i /> Open to new projects
          </span>
        </div>

        <div>
          <h5>Quick links</h5>
          <nav className="footer-links">
            {links.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h5>Connect with me</h5>
          <div className="footer-socials">
            {socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
            <a href={`mailto:${email}`}>Email</a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} All rights reserved | Made with ❤️ by{" "}
          {name}
        </p>
      </div>
    </footer>
  );
}