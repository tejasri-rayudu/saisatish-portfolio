import { useRef } from "react";
import "./TiltCard.css";

// Wrap any card in <TiltCard> and it turns towards the cursor.
// max = how far it can turn, in degrees (bigger = stronger tilt)
export default function TiltCard({
  as: Tag = "div",
  className = "",
  max = 14,
  children,
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0 on the left, 1 on the right
    const y = (e.clientY - rect.top) / rect.height; // 0 at the top, 1 at the bottom

    el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <Tag
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}