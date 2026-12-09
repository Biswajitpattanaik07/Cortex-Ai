import { useEffect, useState } from "react";

const css = `
.pl { position: fixed; inset: 0; z-index: 9999; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 44px; overflow: hidden; background: #05050a;
  transition: opacity .7s, transform .7s, visibility .7s; }
.pl.hide { opacity: 0; visibility: hidden; transform: scale(1.4); }
.pl-orb { position: relative; width: 170px; height: 170px;
  animation: pl-pop 1s cubic-bezier(.2, 1.5, .4, 1) both; }
.pl-orb i { position: absolute; inset: 0; mix-blend-mode: screen; filter: blur(6px);
  border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%;
  background: linear-gradient(135deg, #22d3ee, #6366f1 60%, transparent);
  animation: pl-spin 3s linear infinite; }
.pl-orb i:nth-child(2) { background: linear-gradient(45deg, #ec4899, #8b5cf6 55%, transparent);
  animation-duration: 2.2s; animation-direction: reverse; }
.pl-orb i:nth-child(3) { background: linear-gradient(220deg, #f59e0b, #d946ef 45%, transparent);
  animation-duration: 4s; }
.pl-orb::before { content: ""; position: absolute; inset: -30px; border-radius: 50%;
  background: #7c3aed; filter: blur(60px); animation: pl-breathe 1.6s ease-in-out infinite; }
.pl-orb::after { content: "✦"; position: absolute; inset: 0; display: grid; place-items: center;
  font-size: 54px; color: #fff; text-shadow: 0 0 20px #fff;
  animation: pl-twinkle 1.6s ease-in-out infinite; }
.pl-name { margin: 0; font: 700 clamp(34px, 10vw, 54px) -apple-system, "Segoe UI", sans-serif;
  letter-spacing: -0.03em; color: transparent;
  background: linear-gradient(100deg, #64748b 20%, #fff 40%, #c4b5fd 50%, #64748b 70%) 0 / 250%;
  -webkit-background-clip: text; background-clip: text;
  animation: pl-shine 1.8s linear infinite, pl-up .9s .3s ease both; }
@keyframes pl-spin { 50% { border-radius: 60% 40% 35% 65% / 55% 62% 38% 45%; scale: 1.12; }
  to { rotate: 360deg; } }
@keyframes pl-pop { from { opacity: 0; transform: scale(0) rotate(-180deg); } }
@keyframes pl-breathe { 50% { opacity: .35; scale: 1.25; } }
@keyframes pl-twinkle { 50% { scale: .7; rotate: 90deg; } }
@keyframes pl-shine { to { background-position: -250%; } }
@keyframes pl-up { from { opacity: 0; transform: translateY(30px); } }
@media (prefers-reduced-motion: reduce) { .pl *, .pl *::before, .pl *::after { animation: none !important; } }
`;

export default function Preloader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHide(true), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`pl ${hide ? "hide" : ""}`} aria-hidden={hide}>
      <style>{css}</style>
      <div className="pl-orb"><i /><i /><i /></div>
      <h1 className="pl-name">CortexAI</h1>
    </div>
  );
}
