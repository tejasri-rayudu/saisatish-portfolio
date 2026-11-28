import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CreditsList from "../components/CreditsList.jsx";
import TiltCard from "../components/TiltCard.jsx";
import "./About.css";

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fades its content in when it scrolls into view
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || reduceMotion()) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`ab-reveal ${shown ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// A number that counts up when it scrolls into view
function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || reduceMotion()) {
      setN(to);
      return;
    }

    let raf;
    const run = () => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function About() {
  const name = "Sai Satish Kumar";
  const photoPosition = "center top";

  const bio = [
    "I’m a VFX Prep Lead and Senior Prep Artist with more than seven years of experience preparing shots for compositing. I started as a VFX artist in Rajahmundry and have since worked at studios in Hyderabad, Bangalore and Chennai.",
    "I have worked on international films, web series and big Indian productions. I deliver clean plates and passouts that compositors can start on straight away, I review other artists’ work, and I always keep to strict delivery dates.",
  ];

  const stats = [
    { to: 7, suffix: "+", label: "Years of experience" },
    { to: 50, suffix: "+", label: "Shots delivered" },
    { to: 10, suffix: "+", label: "Projects completed" },
  ];

  const skills = [
    {
      title: "Prep",
      tone: "prep",
      text: "Clean plates, cleanup and passouts that give compositors a solid, problem-free start on every shot.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 13l9 5 9-5" />
        </svg>
      ),
    },
    {
      title: "Paint",
      tone: "paint",
      text: "Wire and rig removal, frame-by-frame paint, texture reconstruction and background restoration.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 3l2 2-9.5 9.5-2-2z" />
          <path d="M9.5 12.5C6.5 12 4 14 4 17c0 1.3-.6 2.3-1.5 3 3.5.9 7.5-.3 7.5-3.5" />
        </svg>
      ),
    },
    {
      title: "Roto",
      tone: "roto",
      text: "Accurate rotoscoping, keying and 2D tracking for characters, props and complex edges.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19C4 9 11 5 20 6" />
          <rect x="2" y="17" width="4" height="4" rx="1" />
          <rect x="18" y="4" width="4" height="4" rx="1" />
          <path d="M9 14l5-5" />
        </svg>
      ),
    },
  ];

  const studios = [
    "VFX Pick Studio",
    "People Media Factory",
    "Atomic Arts",
    "Imageryfx",
    "VEVO FX Studios",
  ];

  const career = [
    {
      when: "Apr 2026 – Present",
      role: "Senior Paint & Prep Artist",
      place: "VFX Pick Studio, Chennai",
      text: "High-end paint, wire and rig removal, and background restoration on feature film and episodic shots.",
    },
    {
      when: "Oct 2024 – Mar 2026",
      role: "VFX Prep Lead",
      place: "People Media Factory",
      text: "Led shot preparation across film projects, reviewed artists’ work and gave feedback, and delivered clean plates and passouts for compositing.",
    },
    {
      when: "1 year",
      role: "VFX Prep & Paint / Senior Artist",
      place: "Atomic Arts, Bangalore",
      text: "Paint, cleanup, tracking and object removal for international feature films and OTT platforms.",
    },
    {
      when: "3 years",
      role: "Paint Artist",
      place: "Imageryfx Pvt. Ltd., Hyderabad",
      text: "Wire removal, frame-by-frame paint cleanup, texture reconstruction and plate preparation.",
    },
    {
      when: "1 year",
      role: "VFX Artist",
      place: "VEVO FX Studios, Rajahmundry",
      text: "Rotoscoping, keying, 2D tracking and basic compositing for regional movies.",
    },
  ];

  const software = ["Foundry Nuke", "Silhouette", "Mocha Pro", "Boujou", "Adobe Photoshop"];

  const specialities = [
    "Prep & Cleanup",
    "Wire / Rig Removal",
    "Rotoscoping",
    "Keying",
    "2D / 3D Tracking",
    "Matte Painting",
    "Texture Painting",
    "Color Grading",
    "Basic Compositing",
  ];

  const languages = ["English", "Telugu", "Hindi"];

  return (
    <main className="page about">
      <div className="container">
        {/* ----- Heading ----- */}
        <header className="ab-head">
          <span className="ab-tag">About me</span>
          <h1>
            Making difficult shots look <span>effortless</span>
          </h1>
          <p>The person behind the shots.</p>
        </header>

        {/* ----- Photo and bio ----- */}
        <div className="ab-top">
          <Reveal>
            <TiltCard className="ab-photo" max={14}>
              <img
                className="tilt-z2"
                src="/images/profile.jpg"
                alt={name}
                style={{ objectPosition: photoPosition }}
              />
              <span className="ab-badge ab-b1 tilt-z3">VFX Prep Lead</span>
              <span className="ab-badge ab-b2 tilt-z3">
                <b>7+</b> years
              </span>
              <span className="ab-badge ab-b3 tilt-z3">
                <i /> Open to work
              </span>
            </TiltCard>
          </Reveal>

          <Reveal delay={120} className="ab-bio">
            <h2>
              Hi, I’m <span>{name}</span>
            </h2>
            {bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="ab-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <strong>
                    <Counter to={s.to} suffix={s.suffix} />
                  </strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <div className="ab-buttons">
              <Link to="/contact" className="btn btn-primary">
                Get In Touch
              </Link>
              <Link to="/resume" className="btn btn-outline">
                View Resume
              </Link>
            </div>
          </Reveal>
        </div>

        {/* ----- What I do ----- */}
        <Reveal>
          <h2 className="ab-h2">
            What I <span>do</span>
          </h2>
        </Reveal>
        <div className="ab-skills">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={i * 110}>
              <TiltCard className={`ab-sk ab-sk-${s.tone}`} max={12}>
                <span className="ab-sk-icon tilt-z3">{s.icon}</span>
                <h3 className="tilt-z2">{s.title}</h3>
                <p className="tilt-z1">{s.text}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* ----- Studios ----- */}
        <Reveal>
          <h2 className="ab-h2">
            Studios I’ve <span>worked with</span>
          </h2>
          <div className="ab-studios">
            {studios.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </Reveal>

        {/* ----- Journey ----- */}
        <Reveal>
          <h2 className="ab-h2">
            My <span>journey</span>
          </h2>
        </Reveal>
        <div className="ab-timeline">
          {career.map((c, i) => (
            <Reveal key={c.role + c.when} delay={i * 80}>
              <article className="ab-tl">
                <span className="ab-tl-when">
                  {c.when}
                  {i === 0 && <em>Current</em>}
                </span>
                <h3>{c.role}</h3>
                <strong>{c.place}</strong>
                <p>{c.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* ----- Toolbox ----- */}
        <Reveal>
          <h2 className="ab-h2">
            My <span>toolbox</span>
          </h2>
          <div className="ab-tools">
            <small>Software</small>
            <div className="ab-chips ab-chips-blue">
              {software.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <small>Specialities</small>
            <div className="ab-chips ab-chips-violet">
              {specialities.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <small>Languages</small>
            <div className="ab-chips ab-chips-pink">
              {languages.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ----- Credits ----- */}
        <Reveal>
          <h2 className="ab-h2">
            Worked <span>on</span>
          </h2>
        </Reveal>
        <CreditsList />
        <p className="ab-more">
          <Link to="/credits">See all credits →</Link>
        </p>

        {/* ----- Closing panel ----- */}
        <Reveal>
          <div className="ab-cta">
            <h2>Have a shot that needs a clean start?</h2>
            <p>Send me the details and I’ll reply within a day.</p>
            <Link to="/contact" className="btn btn-primary">
              Let’s work together
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}