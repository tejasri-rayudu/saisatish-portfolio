// Turns a normal YouTube or Vimeo link into a link that can be embedded
const toEmbed = (url) => {
  if (!url) return "";
  try {
    const u = new URL(url);
    const host = u.hostname.replace("www.", "");

    if (host === "youtu.be") {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
      if (u.pathname.startsWith("/embed/")) return url;
    }
    if (host === "vimeo.com") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      if (id) return `https://player.vimeo.com/video/${id}`;
    }
    if (host === "player.vimeo.com") return url;
  } catch {
    return "";
  }
  return "";
};

export default function VideoPlayer({ url, title = "Project video" }) {
  const src = toEmbed(url);
  if (!src) return null;

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "16 / 9",
        borderRadius: "20px",
        overflow: "hidden",
        border: "1px solid var(--line)",
        background: "#000",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
      }}
    >
      <iframe
        src={src}
        title={title}
        style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
      />
    </div>
  );
}