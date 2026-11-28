import { useEffect, useRef } from "react";

// Pinned versions that are known to work together
const THREE_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js";
const VANTA_URL =
  "https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.birds.min.js";

// Loads a script file once and waits until it is ready
const loadScript = (src) =>
  new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true") return resolve();
      existing.addEventListener("load", resolve);
      existing.addEventListener("error", reject);
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error("Could not load " + src));
    document.body.appendChild(script);
  });

export default function ParticleField() {
  const boxRef = useRef(null);

  useEffect(() => {
    // Don't animate for people who turned off motion in their system
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let effect;
    let cancelled = false;

    (async () => {
      try {
        await loadScript(THREE_URL);
        await loadScript(VANTA_URL);
        if (cancelled || !window.VANTA || !boxRef.current) return;

        effect = window.VANTA.BIRDS({
          el: boxRef.current,
          THREE: window.THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1.0,
          scaleMobile: 1.0,

          // Colours: stronger, deeper pink and orange
          backgroundColor: 0x04152d,
          color1: 0xff0a78, // hot pink
          color2: 0xff7a00, // deep orange
          colorMode: "variance",

          // How the flock looks and behaves
          birdSize: 1.7, // bigger birds
          wingSpan: 26,
          speedLimit: 5,
          separation: 50,
          alignment: 45,
          cohesion: 35,
          quantity: 5, // most birds
        });
      } catch (error) {
        console.error("Birds background failed:", error);
      }
    })();

    return () => {
      cancelled = true;
      if (effect) effect.destroy();
    };
  }, []);

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
        // Makes the colours richer
        filter: "saturate(1.8) brightness(1.1) contrast(1.1)",
      }}
    />
  );
}