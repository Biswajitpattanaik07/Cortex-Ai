import { useEffect, useState } from "react";

const nodes = [[100,20],[169,60],[169,140],[100,180],[31,140],[31,60]];

const css = `
.pl { position: fixed; inset: 0; z-index: 9999; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 22px;
  background: radial-gradient(circle at 50% 42%, #1e1b4b, #0d0f14 60%);
  transition: opacity .6s, transform .6s, visibility .6s; }
.pl.hide { opacity: 0; visibility: hidden; transform: scale(1.08); }
.pl svg { width: 180px; height: 180px; overflow: visible;
  filter: drop-shadow(0 0 10px #6366f1); }
.pl line, .pl polygon { stroke: #818cf8; stroke-width: 1.5; fill: none;
  stroke-dasharray: 100; animation: draw 1.6s ease-in-out infinite alternate; }
.pl .node { fill: #c4b5fd; animation: blink 1.2s ease-in-out infinite; }
.pl .core { fill: #7c3aed; transform-origin: center; animation: beat 1.2s ease-in-out infinite; }
.pl h1 { margin: 0; font-size: 28px; font-weight: 700; color: transparent;
  background: linear-gradient(90deg, #818cf8, #fff, #a78bfa, #818cf8) 0 / 300%;
  -webkit-background-clip: text; background-clip: text; animation: shine 2.4s linear infinite; }
.pl-bar { width: 180px; height: 4px; border-radius: 4px; background: #ffffff14; overflow: hidden; }
.pl-bar div { height: 100%; background: linear-gradient(90deg, #6366f1, #c084fc);
  transform-origin: left; animation: fill 2.4s ease-out forwards; }
@keyframes draw { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
@keyframes blink { 50% { opacity: .25; } }
@keyframes beat { 50% { transform: scale(1.35); } }
@keyframes shine { to { background-position: 300%; } }
@keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@media (prefers-reduced-motion: reduce) { .pl * { animation: none !important; } }
`;

export default function Preloader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHide(true), 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`pl ${hide ? "hide" : ""}`} aria-hidden={hide}>
      <style>{css}</style>
      <svg viewBox="0 0 200 200">
        <polygon points={nodes.join(" ")} pathLength="100" />
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <line x1="100" y1="100" x2={x} y2={y} pathLength="100"
              style={{ animationDelay: `${i * 0.15}s` }} />
            <circle className="node" cx={x} cy={y} r="7"
              style={{ animationDelay: `${i * 0.2}s` }} />
          </g>
        ))}
        <circle className="core" cx="100" cy="100" r="16" />
      </svg>
      <h1>CortexAI</h1>
      <div className="pl-bar"><div /></div>
    </div>
  );
}
