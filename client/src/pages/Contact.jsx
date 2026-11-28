import { useState } from "react";
import { sendContactMessage } from "../services/api.js";
import "./Contact.css";

export default function Contact() {
  /* ===== Change these to his real details ===== */
  const email = "saisatish.vfx@gmail.com";
  const socials = [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/satish-kumar-b8aa04293/", color: "#38bdf8" },
    { label: "Instagram", url: "https://www.instagram.com/saisatish.vfx/?hl=en", color: "#f472b6" },
  ];

  // The place on the map. Use the city, not a home address.
  const place = "Rajahmundry, Andhra Pradesh, India";
  const placeShort = "Rajahmundry, Andhra Pradesh";
  const zoom = 12; // 9 = wide area, 12 = city, 15 = close up
  /* ============================================= */

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    place
  )}&z=${zoom}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    place
  )}`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    place
  )}`;

  const needs = ["Prep", "Paint", "Roto", "Something else"];

  const empty = { name: "", email: "", subject: "", message: "" };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle, sending, sent or error
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      await sendContactMessage(form);
      setStatus("sent");
      setForm(empty);
    } catch (err) {
      setStatus("error");
      setFeedback(
        err.response?.data?.message ||
          "Could not send your message. Please try again."
      );
    }
  };

  return (
    <main className="page ct">
      <div className="container">
        {/* ----- Heading ----- */}
        <header className="ct-head">
          <span className="ct-tag">Contact</span>
          <h1>
            Let’s work <span>together</span>
          </h1>
          <p>
            Have a film, series or ad that needs clean prep, paint or roto? Tell
            me about it and I’ll reply within a day.
          </p>
        </header>

        {/* ----- Three info cards ----- */}
        <div className="ct-info">
          <div className="ct-card ct-card-blue">
            <span className="ct-icon ct-blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>
            <div className="ct-card-text">
              <small>Email</small>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
            <button type="button" className="ct-mini" onClick={copyEmail}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="ct-card ct-card-violet">
            <span className="ct-icon ct-violet">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
            </span>
            <div className="ct-card-text">
              <small>Based in</small>
              <strong>{placeShort}</strong>
            </div>
          </div>

          <div className="ct-card ct-card-green">
            <span className="ct-icon ct-green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <div className="ct-card-text">
              <small>Availability</small>
              <strong className="ct-live">
                <i /> Open · replies in 24 hours
              </strong>
            </div>
          </div>
        </div>

        {/* ----- Map on the left, message on the right ----- */}
        <div className="ct-main">
          {/* Map (left) */}
          <section className="ct-panel ct-map" aria-labelledby="ct-map-title">
            <div className="ct-map-top">
              <span className="ct-label">Location</span>
              <h2 id="ct-map-title">{placeShort}</h2>
            </div>

            <div className="ct-map-frame">
              <iframe
                title={`Map of ${placeShort}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="ct-map-actions">
              <a href={mapLink} target="_blank" rel="noreferrer" className="btn btn-outline">
                Open in Google Maps
              </a>
              <a href={directions} target="_blank" rel="noreferrer" className="btn btn-primary">
                Get directions
              </a>
            </div>
          </section>

          {/* Message form (right) */}
          <section className="ct-panel ct-form-panel" aria-labelledby="ct-form-title">
            {status === "sent" ? (
              <div className="ct-done" role="status">
                <svg viewBox="0 0 52 52" className="ct-check" aria-hidden="true">
                  <circle cx="26" cy="26" r="24" fill="none" />
                  <path d="M14 27l8 8 16-17" fill="none" />
                </svg>
                <h2>Message sent</h2>
                <p>Thank you. I’ll get back to you within a day.</p>
                <button
                  type="button"
                  className="btn btn-outline ct-again"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="ct-form">
                <h2 id="ct-form-title">Send me a message</h2>

                <div className="ct-field">
                  <span className="ct-label">What do you need?</span>
                  <div className="ct-chips">
                    {needs.map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={form.subject === `${n} work` ? "ct-chip on" : "ct-chip"}
                        onClick={() => setForm({ ...form, subject: `${n} work` })}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ct-row">
                  <label className="ct-field">
                    <span className="ct-label">Your name</span>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                  </label>

                  <label className="ct-field">
                    <span className="ct-label">Your email</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                </div>

                <label className="ct-field">
                  <span className="ct-label">Subject</span>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What is it about?"
                  />
                </label>

                <label className="ct-field">
                  <span className="ct-label">Message</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, the shots and the deadline"
                    rows="5"
                    required
                  />
                </label>

                <button
                  type="submit"
                  className="ct-send"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending..." : "Send message"}
                </button>

                {status === "error" && (
                  <p className="ct-error" role="alert">
                    {feedback}
                  </p>
                )}
              </form>
            )}
          </section>
        </div>

        {/* ----- Social links ----- */}
        <div className="ct-social">
          <span>Find me on</span>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              style={{ "--c": s.color }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}