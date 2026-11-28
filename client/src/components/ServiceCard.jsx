import TiltCard from "./TiltCard.jsx";

export default function ServiceCard({ icon, title, text, points = [], tone = "roto" }) {
  return (
    <TiltCard as="article" className={`service-card service-${tone}`} max={12}>
      <span className="service-icon tilt-z3">{icon}</span>
      <h3 className="tilt-z2">{title}</h3>
      <p className="tilt-z1">{text}</p>

      {points.length > 0 && (
        <ul className="tilt-z1">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </TiltCard>
  );
}