/*
  From Uiverse.io by narmesh_sah - https://uiverse.io/narmesh_sah/sour-swan-62
  MIT License, Copyright (c) narmesh_sah (Narmesh Kumar Sah)
*/
import { useState } from "react";

// Class names start with "dv-" so they cannot clash with other styles
const css = `
.dv-wrap { display: flex; justify-content: center; margin: -24px 0 -8px; }
.dv-card { position: relative; width: 320px; background: rgba(255, 255, 255, 0.9);
  -webkit-backdrop-filter: blur(48px); backdrop-filter: blur(48px); border-radius: 20px;
  padding: 2rem; box-shadow: 12px 12px 12px -20px rgba(0, 0, 0, 0.3);
  transform: perspective(1000px) scale(0.8); transform-style: preserve-3d; }
.dv-image { width: 100px; height: 100px; border-radius: 50%; background-color: #f0f2f5;
  margin: 0 auto 1rem; overflow: hidden; border: 3px solid white;
  box-shadow: 0px 0px 6px rgba(0, 0, 0, 0.6); display: flex; align-items: center;
  justify-content: center; }
.dv-image img { width: 100%; height: 100%; object-fit: cover; display: block; }
.dv-image::before { content: ""; position: absolute; left: 0; top: 0; width: 100%; height: 96px;
  background-color: #7d988a; border-radius: 20px 20px 0 0; z-index: -1; }
.dv-info { text-align: left; margin-bottom: 1.5rem; }
.dv-name { font-size: 1.5rem; font-weight: 600; color: #1a1a1a; margin-bottom: 0.25rem; }
.dv-title { font-size: 0.9rem; color: #666; margin-bottom: 0.5rem; }
.dv-bio { font-size: 0.85rem; color: #777; line-height: 1.4; margin-bottom: 1.5rem; }
.dv-social { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
.dv-btn { width: 40px; height: 40px; border-radius: 50%; border: none; background: #f0f2f5;
  cursor: pointer; transition: all 0.2s ease; display: flex; align-items: center;
  justify-content: center; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1); }
.dv-btn:hover { background: #e4e6e9; transform: translateY(-6px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15); }
.dv-btn svg { width: 20px; height: 20px; fill: #1a1a1a; transition: all 0.2s ease; }
.dv-btn:hover svg { fill: #0066ff; }
.dv-btn.linkedin:hover svg { fill: #0a66c2; }
.dv-btn.github:hover svg { fill: #333333; }
.dv-btn.mail:hover svg { fill: #ea4335; }
.dv-cta { display: block; width: 100%; padding: 0.8rem; border: none; border-radius: 10px;
  background: #7d988a; color: white; font-weight: 600; font-size: 1rem; text-align: center;
  text-decoration: none; cursor: pointer; transition: transform 0.2s, background 0.2s; }
.dv-cta:hover { background: #4d5d54; transform: translateY(-2px); }
.dv-stats { display: flex; justify-content: space-between; margin-top: 1rem; padding-top: 1rem;
  border-top: 1px solid #eee; }
.dv-stat { text-align: center; }
.dv-value { font-weight: 600; color: #1a1a1a; }
.dv-label { font-size: 0.8rem; color: #666; }
`;

// The original cartoon avatar, shown only if the photo file is missing
const Cartoon = () => (
  <svg fill="#000000" viewBox="0 0 64 64" height="70px" width="70px" xmlns="http://www.w3.org/2000/svg">
    <path d="M18,12c0-5.522,4.478-10,10-10h8c5.522,0,10,4.478,10,10v7c0-3.313-2.687-6-6-6h-6c-2.209,0-4-1.791-4-4 c0-0.553-0.447-1-1-1s-1,0.447-1,1c0,2.209-1.791,4-4,4c-3.313,0-6,2.687-6,6V12z" fill="#506C7F" />
    <path d="M62,60c0,1.104-0.896,2-2,2H4c-1.104,0-2-0.896-2-2v-8c0-1.104,0.447-2.104,1.172-2.828l-0.004-0.004 c4.148-3.343,8.896-5.964,14.046-7.714C20.869,45.467,26.117,48,31.973,48c5.862,0,11.115-2.538,14.771-6.56 c5.167,1.75,9.929,4.376,14.089,7.728l-0.004,0.004C61.553,49.896,62,50.896,62,52V60z" fill="#7d988a" />
    <path d="M32,42c-2.853,0-5.502-0.857-7.715-2.322c-1.675,0.283-3.325,0.638-4.934,1.097 C22.602,43.989,27.041,46,31.973,46c4.938,0,9.383-2.017,12.634-5.238c-1.595-0.454-3.231-0.803-4.892-1.084 C37.502,41.143,34.853,42,32,42z" fill="#F9EBB2" />
    <path d="M46,22h-1c-0.553,0-1-0.447-1-1v-1v-1c0-2.209-1.791-4-4-4h-6c-2.088,0-3.926-1.068-5-2.687 C27.926,13.932,26.088,15,24,15c-2.209,0-4,1.791-4,4v1v1c0,0.553-0.447,1-1,1h-1c-0.553,0-1,0.447-1,1v2c0,0.553,0.447,1,1,1h1 c0.553,0,1,0.447,1,1v1c0,6.627,5.373,12,12,12s12-5.373,12-12v-1c0-0.553,0.447-1,1-1h1c0.553,0,1-0.447,1-1v-2 C47,22.447,46.553,22,46,22z" fill="#F9EBB2" />
    <path d="M24.537,21.862c0.475,0.255,1.073,0.068,1.345-0.396C25.91,21.419,26.18,21,26.998,21 c0.808,0,1.096,0.436,1.111,0.458C28.287,21.803,28.637,22,28.999,22c0.154,0,0.311-0.035,0.457-0.111 c0.491-0.253,0.684-0.856,0.431-1.347C29.592,19.969,28.651,19,26.998,19c-1.691,0-2.618,0.983-2.9,1.564 C23.864,21.047,24.063,21.609,24.537,21.862z" fill="#242424" />
    <path d="M34.539,21.862c0.475,0.255,1.073,0.068,1.345-0.396C35.912,21.419,36.182,21,37,21 c0.808,0,1.096,0.436,1.111,0.458C38.289,21.803,38.639,22,39.001,22c0.154,0,0.311-0.035,0.457-0.111 c0.491-0.253,0.684-0.856,0.431-1.347C39.594,19.969,38.653,19,37,19c-1.691,0-2.618,0.983-2.9,1.564 C33.866,21.047,34.065,21.609,34.539,21.862z" fill="#242424" />
  </svg>
);

export default function DeveloperCard({ photo, email, linkedin, github }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const link = { target: "_blank", rel: "noreferrer" };

  return (
    <div className="dv-wrap">
      <style>{css}</style>
      <div className="dv-card">
        <div className="dv-image">
          {photo && !photoFailed ? (
            <img src={photo} alt="Biswajit Pattanaik" onError={() => setPhotoFailed(true)} />
          ) : (
            <Cartoon />
          )}
        </div>

        <div className="dv-info">
          <div className="dv-name">Biswajit Pattanaik</div>
          <div className="dv-title">@CortexAI Developer</div>
          <div className="dv-bio">
            Final-year ECE student building full-stack apps, AI tools and IoT
            systems. Creator of CortexAI.
          </div>
        </div>

        <div className="dv-social">
          <a className="dv-btn linkedin" href={linkedin} aria-label="LinkedIn" {...link}>
            <svg viewBox="0 0 24 24">
              <path d="M22.23 0H1.77C.8 0 0 .8 0 1.77v20.46C0 23.2.8 24 1.77 24h20.46c.98 0 1.77-.8 1.77-1.77V1.77C24 .8 23.2 0 22.23 0zM7.27 20.1H3.65V9.24h3.62V20.1zM5.47 7.76h-.03c-1.22 0-2-.83-2-1.87 0-1.06.8-1.87 2.05-1.87 1.24 0 2 .8 2.02 1.87 0 1.04-.78 1.87-2.05 1.87zM20.34 20.1h-3.63v-5.8c0-1.45-.52-2.45-1.83-2.45-1 0-1.6.67-1.87 1.32-.1.23-.11.55-.11.88v6.05H9.28s.05-9.82 0-10.84h3.63v1.54a3.6 3.6 0 0 1 3.26-1.8c2.39 0 4.18 1.56 4.18 4.89v6.21z" />
            </svg>
          </a>
          <a className="dv-btn github" href={github} aria-label="GitHub" {...link}>
            <svg viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
          <a className="dv-btn mail" href={`mailto:${email}`} aria-label="Email">
            <svg viewBox="0 0 24 24">
              <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z" />
            </svg>
          </a>
        </div>

        <a className="dv-cta" href={`mailto:${email}`}>Email me</a>

        <div className="dv-stats">
          <div className="dv-stat">
            <div className="dv-value">5</div>
            <div className="dv-label">Services</div>
          </div>
          <div className="dv-stat">
            <div className="dv-value">6</div>
            <div className="dv-label">AI modes</div>
          </div>
          <div className="dv-stat">
            <div className="dv-value">IEEE</div>
            <div className="dv-label">Tech Spark 2.0</div>
          </div>
        </div>
      </div>
    </div>
  );
}
