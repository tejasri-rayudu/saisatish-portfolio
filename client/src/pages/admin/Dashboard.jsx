import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import {
  createCredit,
  deleteCredit,
  deleteMessage,
  deleteProject,
  fetchCredits,
  fetchMessages,
  fetchProjects,
  imageUrl,
  updateCredit,
  uploadImage,
} from "../../services/api.js";
import "./Admin.css";

const emptyCredit = { title: "", type: "Film", role: "", year: "" };

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState("projects");
  const [projects, setProjects] = useState([]);
  const [credits, setCredits] = useState([]);
  const [messages, setMessages] = useState([]);
  const [creditForm, setCreditForm] = useState(emptyCredit);
  const [creditImage, setCreditImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [note, setNote] = useState({ type: "", text: "" });

  const show = (type, text) => setNote({ type, text });

  // Load everything when the page opens
  const loadAll = () =>
    Promise.all([fetchProjects(), fetchCredits(), fetchMessages()])
      .then(([p, c, m]) => {
        setProjects(p);
        setCredits(c);
        setMessages(m);
      })
      .catch(() => show("bad", "Could not load data. Is the server running?"));

  useEffect(() => {
    loadAll();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  /* ---------- Projects ---------- */
  const removeProject = async (project) => {
    if (!window.confirm(`Delete the project "${project.title}"?`)) return;
    try {
      await deleteProject(project._id);
      setProjects(projects.filter((p) => p._id !== project._id));
      show("ok", "Project deleted.");
    } catch {
      show("bad", "Could not delete the project.");
    }
  };

  /* ---------- Credits ---------- */
  // Upload the picture chosen in the "add credit" form
  const pickCreditImage = async (file) => {
    setUploading(true);
    try {
      setCreditImage(await uploadImage(file));
    } catch {
      show("bad", "Could not upload the picture. Use a JPG, PNG or WEBP file.");
    } finally {
      setUploading(false);
    }
  };

  const addCredit = async (e) => {
    e.preventDefault();
    try {
      const saved = await createCredit({
        ...creditForm,
        year: creditForm.year ? Number(creditForm.year) : undefined,
        image: creditImage,
      });
      setCredits([saved, ...credits]);
      setCreditForm(emptyCredit);
      setCreditImage("");
      show("ok", "Credit added.");
    } catch {
      show("bad", "Could not add the credit.");
    }
  };

  // Add or change the picture of a credit that already exists
  const changeCreditImage = async (credit, file) => {
    try {
      const url = await uploadImage(file);
      const saved = await updateCredit(credit._id, { image: url });
      setCredits(credits.map((c) => (c._id === credit._id ? saved : c)));
      show("ok", "Picture saved.");
    } catch {
      show("bad", "Could not save the picture.");
    }
  };

  const removeCredit = async (credit) => {
    if (!window.confirm(`Delete the credit "${credit.title}"?`)) return;
    try {
      await deleteCredit(credit._id);
      setCredits(credits.filter((c) => c._id !== credit._id));
      show("ok", "Credit deleted.");
    } catch {
      show("bad", "Could not delete the credit.");
    }
  };

  /* ---------- Messages ---------- */
  const removeMessage = async (msg) => {
    if (!window.confirm(`Delete the message from ${msg.name}?`)) return;
    try {
      await deleteMessage(msg._id);
      setMessages(messages.filter((m) => m._id !== msg._id));
      show("ok", "Message deleted.");
    } catch {
      show("bad", "Could not delete the message.");
    }
  };

  const tabs = [
    { id: "projects", label: `Projects (${projects.length})` },
    { id: "credits", label: `Credits (${credits.length})` },
    { id: "messages", label: `Messages (${messages.length})` },
  ];

  return (
    <main className="page">
      <div className="container">
        <div className="admin-head">
          <div>
            <h1>
              Admin <span>dashboard</span>
            </h1>
            <p>Signed in as {user?.email}</p>
          </div>
          <div className="admin-actions">
            <Link to="/" className="admin-small">
              View website
            </Link>
            <button className="admin-small danger" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        </div>

        <div className="admin-tabs">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={tab === t.id ? "admin-tab active" : "admin-tab"}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {note.text && (
          <p className={`admin-note ${note.type}`} role="status" style={{ marginBottom: "1.25rem" }}>
            {note.text}
          </p>
        )}

        {/* ----- Projects tab ----- */}
        {tab === "projects" && (
          <section>
            <div className="admin-toolbar">
              <h2>Your projects</h2>
              <Link to="/admin/projects/new" className="btn btn-primary">
                + Add project
              </Link>
            </div>

            {projects.length === 0 && (
              <p className="admin-empty">No projects yet. Click “Add project”.</p>
            )}

            <div className="admin-list">
              {projects.map((p) => (
                <div key={p._id} className="admin-row">
                  <div>
                    <strong>{p.title}</strong>
                    <small>
                      <span className="admin-badge">{p.category}</span>
                      {[p.role, p.year].filter(Boolean).join(" · ")}
                    </small>
                  </div>
                  <div className="admin-row-actions">
                    <Link to={`/admin/projects/${p.slug}`} className="admin-small">
                      Edit
                    </Link>
                    <button className="admin-small danger" onClick={() => removeProject(p)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ----- Credits tab ----- */}
        {tab === "credits" && (
          <section>
            <div className="admin-toolbar">
              <h2>Films, series and ads</h2>
            </div>

            <form className="admin-credit-form" onSubmit={addCredit}>
              <label>
                Title
                <input
                  type="text"
                  value={creditForm.title}
                  onChange={(e) => setCreditForm({ ...creditForm, title: e.target.value })}
                  placeholder="Name of the film"
                  required
                />
              </label>
              <label>
                Type
                <select
                  value={creditForm.type}
                  onChange={(e) => setCreditForm({ ...creditForm, type: e.target.value })}
                >
                  <option>Film</option>
                  <option>Series</option>
                  <option>Ad</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                My role
                <input
                  type="text"
                  value={creditForm.role}
                  onChange={(e) => setCreditForm({ ...creditForm, role: e.target.value })}
                  placeholder="Prep Team Lead"
                />
              </label>
              <label>
                Year
                <input
                  type="number"
                  value={creditForm.year}
                  onChange={(e) => setCreditForm({ ...creditForm, year: e.target.value })}
                  placeholder="2026"
                />
              </label>
              <button
                type="submit"
                className="btn btn-primary admin-btn"
                disabled={uploading}
              >
                Add credit
              </button>

              <label className="admin-credit-file">
                Poster or credits picture (optional)
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={(e) => e.target.files[0] && pickCreditImage(e.target.files[0])}
                />
              </label>
              {uploading && <p className="admin-hint admin-credit-file">Uploading...</p>}
              {creditImage && !uploading && (
                <img className="admin-row-thumb admin-credit-file" src={imageUrl(creditImage)} alt="Preview" />
              )}
            </form>

            {credits.length === 0 && <p className="admin-empty">No credits yet.</p>}

            <div className="admin-list">
              {credits.map((c) => (
                <div key={c._id} className="admin-row">
                  <div className="admin-row-main">
                    {c.image && (
                      <img className="admin-row-thumb" src={imageUrl(c.image)} alt={c.title} />
                    )}
                    <div>
                      <strong>{c.title}</strong>
                      <small>
                        <span className="admin-badge">{c.type}</span>
                        {[c.role, c.year].filter(Boolean).join(" · ")}
                      </small>
                    </div>
                  </div>
                  <div className="admin-row-actions">
                    <label className="admin-small">
                      {c.image ? "Change picture" : "Add picture"}
                      <input
                        type="file"
                        hidden
                        accept="image/png, image/jpeg, image/webp"
                        onChange={(e) => {
                          if (e.target.files[0]) changeCreditImage(c, e.target.files[0]);
                          e.target.value = "";
                        }}
                      />
                    </label>
                    <button className="admin-small danger" onClick={() => removeCredit(c)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ----- Messages tab ----- */}
        {tab === "messages" && (
          <section>
            <div className="admin-toolbar">
              <h2>Messages from the contact form</h2>
            </div>

            {messages.length === 0 && <p className="admin-empty">No messages yet.</p>}

            <div className="admin-list">
              {messages.map((m) => (
                <article key={m._id} className="admin-message">
                  <header>
                    <div>
                      <strong>{m.name}</strong>
                      <a href={`mailto:${m.email}`}>{m.email}</a>
                      <small>{new Date(m.createdAt).toLocaleString()}</small>
                    </div>
                    <button className="admin-small danger" onClick={() => removeMessage(m)}>
                      Delete
                    </button>
                  </header>
                  {m.subject && (
                    <p style={{ fontWeight: 700, marginBottom: "0.4rem" }}>{m.subject}</p>
                  )}
                  <p>{m.message}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}