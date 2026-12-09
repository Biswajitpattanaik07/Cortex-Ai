import { useEffect, useState } from "react";

// Points spread evenly on a sphere (the "AI brain")
const dots = Array.from({ length: 90 }, (_, i) => {
  const lat = (Math.asin(-1 + (2 * i + 1) / 90) * 180) / Math.PI;
  const lon = (i * 137.5) % 360;
  return `rotateY(${lon}deg) rotateX(${lat}deg) translateZ(100px)`;
});

const faces = [
  "rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)",
  "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)",
];

const css = `
.pl { position: fixed; inset: 0; z-index: 9999; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 70px; overflow: hidden;
  background: radial-gradient(circle at 50% 42%, #241a5e, #07071a 65%);
  transition: opacity .7s, transform .7s, visibility .7s; }
.pl.hide { opacity: 0; visibility: hidden; transform: scale(1.6); }
.pl-scene { width: 240px; height: 240px; perspective: 700px; }
.pl-scene div, .pl-scene i { position: absolute; transform-style: preserve-3d; }
.pl-world { inset: 0; animation: pl-world 7s linear infinite; }
.pl-dot { left: 117px; top: 117px; width: 6px; height: 6px; border-radius: 50%;
  background: #a5b4fc; box-shadow: 0 0 8px #818cf8; }
.pl-cube { left: 90px; top: 90px; width: 60px; height: 60px;
  animation: pl-cube 2.4s linear infinite; }
.pl-cube i { inset: 0; border: 1px solid #e9d5ff; background: #7c3aed66;
  box-shadow: inset 0 0 18px #c084fc; }
.pl-ring { inset: -20px; border-radius: 50%; border: 2px solid transparent;
  border-top-color: #22d3ee; border-bottom-color: #c084fc;
  animation: pl-ring 2s linear infinite; }
.pl h1 { margin: 0; font-size: 34px; font-weight: 800; color: #fff;
  text-shadow: 0 1px #818cf8, 0 2px #6366f1, 0 3px #4f46e5, 0 4px #4338ca,
  0 10px 24px #6366f1; animation: pl-float 2s ease-in-out infinite; }
@keyframes pl-world { from { transform: rotateX(-18deg) rotateY(0); }
  to { transform: rotateX(-18deg) rotateY(360deg); } }
@keyframes pl-cube { to { transform: rotateX(360deg) rotateY(-360deg); } }
@keyframes pl-ring { from { transform: rotateX(72deg) rotateZ(0); }
  to { transform: rotateX(72deg) rotateZ(360deg); } }
@keyframes pl-float { 50% { transform: translateY(-8px); } }
@media (prefers-reduced-motion: reduce) { .pl * { animation: none !important; } }
`;

export default function Preloader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHide(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`pl ${hide ? "hide" : ""}`} aria-hidden={hide}>
      <style>{css}</style>
      <div className="pl-scene">
        <div className="pl-world">
          {dots.map((transform, i) => (
            <i key={i} className="pl-dot" style={{ transform }} />
          ))}
          <div className="pl-cube">
            {faces.map((f) => (
              <i key={f} style={{ transform: `${f} translateZ(30px)` }} />
            ))}
          </div>
        </div>
        <div className="pl-ring" />
      </div>
      <h1>CortexAI</h1>
    </div>
  );
}
