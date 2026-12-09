import { useEffect, useState } from "react";

const css = `
.pl { position: fixed; inset: 0; z-index: 9999; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 34px; background: #000;
  transition: opacity .8s ease, visibility .8s; }
.pl.hide { opacity: 0; visibility: hidden; }
.pl-word { display: flex; perspective: 800px;
  font: 600 clamp(40px, 9vw, 76px) -apple-system, "SF Pro Display", "Segoe UI", sans-serif;
  letter-spacing: -0.03em; }
.pl-word span { color: #f5f5f7;
  animation: pl-in 1.1s cubic-bezier(.16, 1, .3, 1) both; }
.pl-bar { width: 180px; height: 3px; border-radius: 3px; background: #2c2c2e; overflow: hidden; }
.pl-bar div { height: 100%; background: #f5f5f7; transform-origin: left;
  animation: pl-fill 2s .5s cubic-bezier(.65, 0, .35, 1) both; }
@keyframes pl-in {
  from { opacity: 0; filter: blur(14px); transform: translateY(28px) rotateX(-70deg); }
  to { opacity: 1; filter: blur(0); transform: none; } }
@keyframes pl-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@media (prefers-reduced-motion: reduce) { .pl * { animation: none !important; } }
`;

export default function Preloader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHide(true), 2700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`pl ${hide ? "hide" : ""}`} aria-hidden={hide}>
      <style>{css}</style>
      <div className="pl-word">
        {"CortexAI".split("").map((letter, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.07}s` }}>
            {letter}
          </span>
        ))}
      </div>
      <div className="pl-bar"><div /></div>
    </div>
  );
}
