import { useEffect, useState } from "react";

const letters = "CortexAI".split("");

// Stars that rush toward the screen
const stars = Array.from({ length: 70 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 61) % 100}%`,
  animationDelay: `${-(i % 20) / 10}s`,
}));

const css = `
.pl { position: fixed; inset: 0; z-index: 9999; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 36px; overflow: hidden;
  background: radial-gradient(circle at 50% 45%, #241a5e, #07071a 65%);
  transition: opacity .7s, transform .7s, visibility .7s; }
.pl.hide { opacity: 0; visibility: hidden; transform: scale(2); }
.pl-word { display: flex; perspective: 600px; }
.pl-word span { display: inline-block; font: 900 clamp(40px, 11vw, 96px) sans-serif;
  color: #fff; text-shadow: 0 1px #a5b4fc, 0 2px #818cf8, 0 3px #6366f1,
  0 4px #4f46e5, 0 5px #4338ca, 0 6px #3730a3, 0 14px 30px #7c3aed;
  animation: pl-in 1s cubic-bezier(.2, 1.4, .4, 1) both,
    pl-wave 1.4s ease-in-out infinite; }
.pl-bar { width: min(300px, 70vw); height: 5px; border-radius: 5px;
  background: #ffffff1a; overflow: hidden; }
.pl-bar div { height: 100%; transform-origin: left;
  background: linear-gradient(90deg, #22d3ee, #818cf8, #c084fc);
  animation: pl-fill 2.8s ease-out both; }
.pl-stars { position: absolute; inset: 0; perspective: 400px; transform-style: preserve-3d; }
.pl-stars i { position: absolute; width: 3px; height: 3px; border-radius: 50%;
  background: #c4b5fd; box-shadow: 0 0 8px #818cf8; animation: pl-warp 2s linear infinite; }
.pl-ring { position: absolute; width: min(520px, 90vw); aspect-ratio: 1; border-radius: 50%;
  border: 2px solid transparent; border-top-color: #22d3ee; border-bottom-color: #c084fc;
  filter: drop-shadow(0 0 10px #818cf8); animation: pl-orbit 2.4s linear infinite; }
.pl-ring.two { animation-duration: 3.2s; animation-direction: reverse; scale: .75; }
.pl-word, .pl-bar, .pl-num { position: relative; }
.pl-num { color: #c4b5fd; font: 700 18px sans-serif; }
@keyframes pl-warp { from { opacity: 0; transform: translateZ(-600px); }
  to { opacity: 1; transform: translateZ(350px); } }
@keyframes pl-orbit { from { transform: rotateX(70deg) rotateY(15deg) rotateZ(0); }
  to { transform: rotateX(70deg) rotateY(15deg) rotateZ(360deg); } }
@keyframes pl-in {
  from { opacity: 0; transform: translate3d(0, 120px, -600px) rotateX(-180deg) rotateY(90deg); }
  to { opacity: 1; transform: none; } }
@keyframes pl-wave {
  0%, 60%, 100% { translate: 0 0; rotate: y 0deg; }
  30% { translate: 0 -18px; rotate: y 360deg; } }
@keyframes pl-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@media (prefers-reduced-motion: reduce) { .pl * { animation: none !important; } }
`;

export default function Preloader() {
  const [hide, setHide] = useState(false);

  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const counter = setInterval(() => setPercent((p) => Math.min(p + 2, 100)), 56);
    const timer = setTimeout(() => setHide(true), 3200);
    return () => {
      clearTimeout(timer);
      clearInterval(counter);
    };
  }, []);

  return (
    <div className={`pl ${hide ? "hide" : ""}`} aria-hidden={hide}>
      <style>{css}</style>
      <div className="pl-stars">
        {stars.map((style, i) => <i key={i} style={style} />)}
      </div>
      <div className="pl-ring" />
      <div className="pl-ring two" />
      <div className="pl-word">
        {letters.map((letter, i) => (
          <span
            key={i}
            style={{ animationDelay: `${i * 0.12}s, ${1.2 + i * 0.1}s` }}
          >
            {letter}
          </span>
        ))}
      </div>
      <div className="pl-bar"><div /></div>
      <div className="pl-num">{percent}%</div>
    </div>
  );
}
