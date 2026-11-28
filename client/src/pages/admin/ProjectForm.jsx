import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  createProject,
  fetchProject,
  imageUrl,
  updateProject,
  uploadImage,
} from "../../services/api.js";
import "./Admin.css";

const empty = {
  title: "",
  category: "Prep",
  role: "",
  year: "",
  description: "",
  tools: "",
  videoUrl: "",
  videoFile: "",
  featured: false,
  thumbnail: "",
  beforeImage: "",
  afterImage: "",
  gallery: [],
};

// A box to pick one picture, with a preview
function ImageField({ label, hint, value, uploading, onPick }) {
  return (
    <div className="admin-upload">
      <label>
        {label}
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp, image/gif"
          onChange={(e) => e.target.files[0] && onPick(e.target.files[0])}
        />
      </label>
      {hint && <p className="admin-hint">{hint}</p>}
      {uploading && <p className="admin-hint">Uploading...</p>}
      {value && !uploading && <img src={imageUrl(value)} alt="Preview" />}
    </div>
  );
}

export default function ProjectForm() {
  const { slug } = useParams(); // empty when adding a new project
  const editing = Boolean(slug);
  const navigate = useNavigate();

  const [form, setForm] = useState(empty);
  const [id, setId] = useState(null);
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState("");
  const [error, setError] = useState("");

  // When editing, load the project and fill the form
  useEffect(() => {
    if (!editing) return;
    fetchProject(slug)
      .then((p) => {
        setId(p._id);
        setForm({
          title: p.title || "",
          category: p.category || "Prep",
          role: p.role || "",
          year: p.year || "",
          description: p.description || "",
          tools: (p.tools || []).join(", "),
          videoUrl: p.videoUrl || "",
          videoFile: p.videoFile || "",
          featured: Boolean(p.featured),
          thumbnail: p.thumbnail || "",
          beforeImage: p.beforeImage || "",
          afterImage: p.afterImage || "",
          gallery: p.gallery || [],
        });
      })
      .catch(() => setError("Could not load this project."))
      .finally(() => setLoading(false));
  }, [editing, slug]);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const uploadError = (err) =>
    setError(
      err.response?.data?.message ||
        "Could not upload the file. Check the file type and size."
    );

  // Upload one file (picture or video) and save its address in the form
  const pickFile = async (field, file) => {
    setUploading(field);
    setError("");
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, [field]: url }));
    } catch (err) {
      uploadError(err);
    } finally {
      setUploading("");
    }
  };

  // Upload several breakdown pictures one after another
  const pickGallery = async (files) => {
    setUploading("gallery");
    setError("");
    try {
      for (const file of Array.from(files)) {
        const url = await uploadImage(file);
        setForm((f) => ({ ...f, gallery: [...f.gallery, url] }));
      }
    } catch (err) {
      uploadError(err);
    } finally {
      setUploading("");
    }
  };

  const removeGallery = (index) =>
    setForm({ ...form, gallery: form.gallery.filter((_, i) => i !== index) });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      title: form.title,
      category: form.category,
      role: form.role,
      year: form.year ? Number(form.year) : null,
      description: form.description,
      tools: form.tools
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      videoUrl: form.videoUrl,
      videoFile: form.videoFile,
      featured: form.featured,
      thumbnail: form.thumbnail,
      beforeImage: form.beforeImage,
      afterImage: form.afterImage,
      gallery: form.gallery,
    };

    try {
      if (editing) await updateProject(id, payload);
      else await createProject(payload);
      navigate("/admin");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not save the project. Make sure the server is running."
      );
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="page">
        <div className="container">
          <p className="works-note">Loading project...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">
        <Link to="/admin" className="details-back">
          ← Back to dashboard
        </Link>

        <div className="admin-head">
          <h1>
            {editing ? "Edit" : "Add"} <span>project</span>
          </h1>
        </div>

        <form className="admin-form" onSubmit={submit}>
          <label>
            Title
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={change}
              placeholder="Name of the project"
              required
            />
          </label>

          <div className="admin-grid-2">
            <label>
              Category
              <select name="category" value={form.category} onChange={change}>
                <option>Prep</option>
                <option>Roto</option>
                <option>Paint</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Year
              <input
                type="number"
                name="year"
                value={form.year}
                onChange={change}
                placeholder="2026"
              />
            </label>
          </div>

          <label>
            My role
            <input
              type="text"
              name="role"
              value={form.role}
              onChange={change}
              placeholder="Prep Artist"
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={change}
              placeholder="What was the shot, and what did you do?"
            />
          </label>

          <label>
            Tools used
            <input
              type="text"
              name="tools"
              value={form.tools}
              onChange={change}
              placeholder="Nuke, Silhouette, Mocha Pro"
            />
          </label>
          <p className="admin-hint" style={{ marginTop: "-0.6rem" }}>
            Separate the tools with commas.
          </p>

          <ImageField
            label="Main picture (shown on the project card)"
            hint="A wide picture works best."
            value={form.thumbnail}
            uploading={uploading === "thumbnail"}
            onPick={(file) => pickFile("thumbnail", file)}
          />

          {/* ----- Video ----- */}
          <label>
            Video link (YouTube or Vimeo)
            <input
              type="url"
              name="videoUrl"
              value={form.videoUrl}
              onChange={change}
              placeholder="https://www.youtube.com/watch?v=..."
            />
          </label>
          <p className="admin-hint" style={{ marginTop: "-0.6rem" }}>
            Best option for the live website. Upload the video to YouTube as
            “Unlisted”, then paste its link here.
          </p>

          <div className="admin-upload">
            <label>
              Or upload a video file
              <input
                type="file"
                accept="video/mp4, video/webm, video/quicktime"
                onChange={(e) =>
                  e.target.files[0] && pickFile("videoFile", e.target.files[0])
                }
              />
            </label>
            <p className="admin-hint">
              MP4, WEBM or MOV, up to 200 MB. Big files take a while to upload.
            </p>
            {uploading === "videoFile" && (
              <p className="admin-hint">Uploading the video, please wait...</p>
            )}
            {form.videoFile && uploading !== "videoFile" && (
              <>
                <video src={imageUrl(form.videoFile)} controls preload="metadata" />
                <button
                  type="button"
                  className="admin-small danger"
                  style={{ justifySelf: "start" }}
                  onClick={() => setForm({ ...form, videoFile: "" })}
                >
                  Remove video
                </button>
              </>
            )}
          </div>

          {/* ----- Before and after ----- */}
          <ImageField
            label="Before picture (the original shot)"
            hint="Add both the before and the after picture to show the comparison slider."
            value={form.beforeImage}
            uploading={uploading === "beforeImage"}
            onPick={(file) => pickFile("beforeImage", file)}
          />

          <ImageField
            label="After picture (the finished work)"
            value={form.afterImage}
            uploading={uploading === "afterImage"}
            onPick={(file) => pickFile("afterImage", file)}
          />

          {/* ----- Breakdown pictures ----- */}
          <div className="admin-upload">
            <label>
              Breakdown pictures
              <input
                type="file"
                accept="image/png, image/jpeg, image/webp, image/gif"
                multiple
                onChange={(e) => {
                  if (e.target.files.length) pickGallery(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>
            <p className="admin-hint">
              You can pick several pictures at once, and add more later.
            </p>
            {uploading === "gallery" && <p className="admin-hint">Uploading...</p>}

            {form.gallery.length > 0 && (
              <div className="admin-gallery">
                {form.gallery.map((src, index) => (
                  <div key={src} className="admin-thumb">
                    <img src={imageUrl(src)} alt={`Breakdown ${index + 1}`} />
                    <button
                      type="button"
                      onClick={() => removeGallery(index)}
                      aria-label="Remove picture"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <label className="admin-check">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={change}
            />
            Feature this project
          </label>

          {error && (
            <p className="admin-note bad" role="alert">
              {error}
            </p>
          )}

          <div className="admin-form-actions">
            <button
              type="submit"
              className="btn btn-primary admin-btn"
              disabled={saving || Boolean(uploading)}
            >
              {saving ? "Saving..." : editing ? "Save changes" : "Add project"}
            </button>
            <Link to="/admin" className="btn btn-outline">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}