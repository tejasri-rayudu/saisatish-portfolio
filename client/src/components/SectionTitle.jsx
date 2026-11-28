import "./SectionTitle.css";

// Example: <SectionTitle title="Selected" highlight="work" text="Recent projects" />
export default function SectionTitle({ title, highlight, text }) {
  return (
    <div className="section-title">
      <h2>
        {title} {highlight && <span>{highlight}</span>}
      </h2>
      {text && <p>{text}</p>}
    </div>
  );
}