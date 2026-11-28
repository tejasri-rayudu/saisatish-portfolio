import { useEffect, useState } from "react";
import { imageUrl } from "../services/api.js";

/* ===== Settings ===== */
const BOX_WIDTH = 16; // box shape: width ...
const BOX_HEIGHT = 9; // ... divided by height (16 and 9 = same as the video box)
const FIT = "cover"; // "cover" = picture fills the box, "contain" = whole picture shown
/* ==================== */

const css = `
.ba {
  position: relative;
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: #050b1c;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
  user-select: none;
  -webkit-user-select: none;
}

.ba:focus-within {
  outline: 3px solid #38bdf8;
  outline-offset: 3px;
}

.ba img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}

.ba-label {
  position: absolute;
  top: 1rem;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  background: rgba(4, 21, 45, 0.9);
  border: 1px solid transparent;
  font-size: 0.82rem;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #fff;
  pointer-events: none;
  backdrop-filter: blur(6px);
  transition: opacity 0.25s;
}

.ba-label i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.ba-before {
  left: 1rem;
  border-color: rgba(248, 113, 113, 0.7);
}

.ba-before i {
  background: #f87171;
  box-shadow: 0 0 10px #f87171;
}

.ba-after {
  right: 1rem;
  border-color: rgba(74, 222, 128, 0.7);
}

.ba-after i {
  background: #4ade80;
  box-shadow: 0 0 10px #4ade80;
}

.ba-line {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 2;
  width: 3px;
  background: #fff;
  transform: translateX(-50%);
  pointer-events: none;
  box-shadow: 0 0 0 1px rgba(4, 21, 45, 0.35), 0 0 18px rgba(56, 189, 248, 0.95);
}

.ba-handle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 58px;
  height: 58px;
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #fff;
  border: 4px solid #38bdf8;
  color: #04152d;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55);
  animation: ba-pulse 2s infinite;
}

.ba-handle svg {
  width: 34px;
  height: 34px;
}

.ba-touched .ba-handle {
  animation: none;
}

@keyframes ba-pulse {
  0% {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55), 0 0 0 0 rgba(56, 189, 248, 0.7);
  }
  70% {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55), 0 0 0 16px rgba(56, 189, 248, 0);
  }
  100% {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55), 0 0 0 0 rgba(56, 189, 248, 0);
  }
}

.ba-hint {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  z-index: 3;
  transform: translateX(-50%);
  padding: 0.4rem 1.1rem;
  border-radius: 999px;
  background: rgba(4, 21, 45, 0.9);
  border: 1px solid rgba(56, 189, 248, 0.45);
  color: #9defff;
  font-size: 0.85rem;
  font-weight: 600;
  pointer-events: none;
  transition: opacity 0.4s;
}

.ba-touched .ba-hint {
  opacity: 0;
}

.ba input {
  position: absolute;
  inset: 0;
  z-index: 4;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
}

@media (prefers-reduced-motion: reduce) {
  .ba-handle {
    animation: none;
  }
}
`;

export default function BeforeAfterSlider({ before, after }) {
  const [pos, setPos] = useState(50); // line position, 0 to 100
  const [touched, setTouched] = useState(false);

  // A short automatic sweep when the page opens, so people see it moves
  useEffect(() => {
    if (!before || !after || touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    const delay = 700;
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const t = (now - start - delay) / duration;
      if (t < 0) {
        frame = requestAnimationFrame(tick);
        return;
      }
      if (t >= 1) {
        setPos(50);
        return;
      }
      setPos(50 + Math.sin(t * Math.PI * 2) * 24);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [before, after, touched]);

  // Nothing to compare, so show nothing
  if (!before || !after) return null;

  return (
    <div
      className={`ba ${touched ? "ba-touched" : ""}`}
      style={{ aspectRatio: `${BOX_WIDTH} / ${BOX_HEIGHT}` }}
    >
      <style>{css}</style>

      <img
        src={imageUrl(after)}
        alt="After"
        draggable="false"
        style={{ objectFit: FIT }}
      />

      <img
        src={imageUrl(before)}
        alt="Before"
        draggable="false"
        style={{ objectFit: FIT, clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />

      <span className="ba-label ba-before" style={{ opacity: pos > 22 ? 1 : 0 }}>
        <i /> Before
      </span>
      <span className="ba-label ba-after" style={{ opacity: pos < 78 ? 1 : 0 }}>
        <i /> After
      </span>

      <div className="ba-line" style={{ left: `${pos}%` }}>
        <div className="ba-handle">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 7l-5 5 5 5" />
            <path d="M15 7l5 5-5 5" />
          </svg>
        </div>
      </div>

      <span className="ba-hint">Drag to compare</span>

      <input
        type="range"
        min="0"
        max="100"
        step="0.1"
        value={pos}
        onPointerDown={() => setTouched(true)}
        onKeyDown={() => setTouched(true)}
        onChange={(e) => {
          setTouched(true);
          setPos(Number(e.target.value));
        }}
        aria-label="Drag to compare before and after"
      />
    </div>
  );
}