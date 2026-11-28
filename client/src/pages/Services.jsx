import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import TiltCard from "../components/TiltCard.jsx";
import "./Services.css";

export default function Services() {
  // The two services. Change the words to your friend's real details.
    const services = [
    {
      title: "Prep",
      tone: "prep",
      text: "Clean plates and passouts that give compositors a solid start on every shot.",
      points: [
        "Shot preparation and cleanup",
        "Clean plates and passouts",
        "Reviewing other artists' work",
        "Strict delivery timelines",
      ],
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
      text: "Prep, paint and roto for films and series, delivered on time.",
      points: [
        "Wire and rig removal",
        "Object and element removal",
        "Texture reconstruction",
        "Background restoration",
      ],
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
      text: "Accurate mattes, keying and tracking that give compositors clean edges to work with.",
      points: [
        "Characters, hair and fine detail",
        "Keying",
        "2D tracking",
        "Clean, well-organised files",
      ],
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

  // The steps of a typical project
  const steps = [
    { title: "Brief", text: "We talk through the shots, the deadline and what you need." },
    { title: "Test", text: "I do a short test on one shot so you can approve the quality." },
    { title: "Deliver", text: "I work through the shots and send them for review in batches." },
    { title: "Revise", text: "I apply your notes quickly until the shots are approved." },
  ];

  return (
    <main className="page services">
      <div className="container">
        <SectionTitle
          title="What I"
          highlight="do"
          text="Two things, done very well: roto and paint for films, series and ads."
        />

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        <h2 className="services-heading">
          How I <span>work</span>
        </h2>
        <div className="steps">
          {steps.map((step, index) => (
            <TiltCard key={step.title} className="step" max={16}>
              <span className="step-number tilt-z3">{index + 1}</span>
              <h4 className="tilt-z2">{step.title}</h4>
              <p className="tilt-z1">{step.text}</p>
            </TiltCard>
          ))}
        </div>

        <TiltCard className="services-cta" max={6}>
          <h2 className="tilt-z2">Have a project in mind?</h2>
          <p className="tilt-z1">
            Send me a few details and I’ll get back to you within a day.
          </p>
          <Link to="/contact" className="btn btn-primary tilt-z3">
            Get In Touch
          </Link>
        </TiltCard>
      </div>
    </main>
  );
}