import { Link, NavLink } from "react-router-dom";
import DeveloperCard from "../components/DeveloperCard";

// Change these to your own details
const EMAIL = "pattanaikbiswajit07@gmail.com";
const GITHUB = "https://github.com/Biswajitpattanaik07";
const LINKEDIN = "https://www.linkedin.com/in/biswajit-pattanaik-3586b82b3";
const PHOTO = "/developer.jpg"; // put your photo in frontend/public/developer.jpg

const ext = (url) => (
  <a href={url} target="_blank" rel="noreferrer" style={{ color: "#e8c766" }}>{url}</a>
);

const css = `
.lg { position: fixed; inset: 0; overflow-y: auto; background: #000; color: #f5f5f7;
  font-family: -apple-system, "SF Pro Display", "Segoe UI", sans-serif; }
.lg header { position: sticky; top: 0; z-index: 2; display: flex; flex-wrap: wrap; gap: 10px;
  justify-content: space-between; align-items: center; padding: 14px 20px;
  background: #000000b3; backdrop-filter: blur(20px); border-bottom: 1px solid #ffffff14; }
.lg header > a { font-weight: 600; }
.lg nav { display: flex; gap: 4px; padding: 4px; border-radius: 99px; background: #1c1c1e; }
.lg nav a { padding: 6px 14px; border-radius: 99px; font-size: 13px; color: #a1a1a6; }
.lg nav a.active { background: #f5f5f7; color: #000; }
.lg main { max-width: 720px; margin: 0 auto; padding: 64px 20px; animation: lg-in .7s ease both; }
.lg h1 { margin: 0 0 8px; font-size: clamp(34px, 7vw, 56px); font-weight: 700;
  letter-spacing: -0.03em; line-height: 1.1; }
.lg section { margin-top: 14px; padding: 22px 24px; border-radius: 18px; background: #111113;
  border: 1px solid #ffffff12; overflow-wrap: anywhere; }
.lg h2 { margin: 0 0 6px; font-size: 17px; font-weight: 600; }
.lg p { margin: 0; color: #a1a1a6; line-height: 1.7; }
@keyframes lg-in { from { opacity: 0; transform: translateY(16px); } }

.lg { background: radial-gradient(ellipse at top, #2a1f08, #0a0805 55%) #0a0805; color: #f7f1e1; }
.lg header { background: #0a0805cc; border-bottom: 1px solid #d4af3740; }
.lg header > a { color: #e8c766; }
.lg nav { background: #17120a; border: 1px solid #d4af3740; }
.lg nav a { color: #cbbd94; }
.lg nav a.active { background: linear-gradient(135deg, #f9e7a8, #c9971f); color: #1a1204; }
.lg h1 { background: linear-gradient(100deg, #b8860b, #fff3c4, #d4af37, #fff3c4, #b8860b) 0 / 250%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: lg-shine 6s linear infinite; }
.lg section { background: linear-gradient(145deg, #1a140a, #100d08); border: 1px solid #d4af3733;
  box-shadow: 0 10px 30px #00000080; transition: transform .3s, border-color .3s, box-shadow .3s; }
.lg section:hover { transform: translateY(-4px); border-color: #d4af37;
  box-shadow: 0 12px 34px #d4af3733; }
.lg h2 { color: #e8c766; }
.lg p { color: #cfc6ad; }
@keyframes lg-shine { to { background-position: 250%; } }
`;

function Page({ title, sections, subtitle = "Last updated: December 2026", children }) {
  return (
    <div className="lg">
      <style>{css}</style>
      <header>
        <Link to="/">Back to CortexAI</Link>
        <nav>
          <NavLink to="/terms">Terms</NavLink>
          <NavLink to="/privacy">Privacy</NavLink>
          <NavLink to="/developer">Developer</NavLink>
        </nav>
      </header>
      <main key={title}>
        <h1>{title}</h1>
        <p style={{ marginBottom: 36 }}>{subtitle}</p>
        {children}
        {sections.map(([heading, text]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
      </main>
    </div>
  );
}

export const Terms = () => (
  <Page title="Terms and Conditions" sections={[
    ["1. Acceptance", "These terms are an agreement between you and the developer of CortexAI. By signing in or using the service, you accept them and our Privacy Policy."],
    ["2. The service", "CortexAI is an AI assistant that helps with chat, code, documents, presentations, images and web search. Features may be added, changed or removed."],
    ["3. Eligibility and account", "You sign in with a Google account. Keep it secure. You are responsible for activity on your account. If you are under 18, use CortexAI only with permission from a parent or guardian."],
    ["4. Acceptable use", "Do not create illegal, hateful, sexual, deceptive or harmful content. Do not infringe others’ rights, attack the service, bypass limits or use automated tools to overload it."],
    ["5. Your content", "You keep your rights in what you type and upload. You allow us to process it so we can provide the service. You are responsible for having the right to share it."],
    ["6. AI output", "AI output can be wrong, incomplete or similar to what others receive. It is not legal, medical or financial advice. Check it before you use it."],
    ["7. Credits and payments", `Paid plans add credits that are used by AI features. Payments are handled by Razorpay. For failed payments, missing credits or refund requests, email ${EMAIL}.`],
    ["8. Suspension", "We may limit or close accounts that break these terms or put the service at risk."],
    ["9. Disclaimer and liability", "CortexAI is provided as is, without a promise of uninterrupted or error-free service. As far as the law allows, we are not liable for indirect losses from using it."],
    ["10. Changes and law", "We may update these terms and will change the date above. The laws of India apply."],
    ["11. Contact", EMAIL],
  ]} />
);

export const Privacy = () => (
  <Page title="Privacy Policy" sections={[
    ["1. Overview", "Your privacy matters. This policy explains what CortexAI collects, why, and the choices you have."],
    ["2. Information we collect", "Account details from Google (name, email, profile photo), your prompts, chats and uploads, your plan, credits and payment references, and technical logs such as request time and errors."],
    ["3. How we use it", "To sign you in, generate responses, save your history, manage credits, fix problems and prevent abuse."],
    ["4. Service providers", "We share data as needed with Firebase (sign-in), MongoDB (database), Vercel and Render (hosting), Razorpay (payments), and AI or search providers such as Google, Groq, Cloudflare and Tavily. Their own policies also apply."],
    ["5. Selling data", "We do not sell your personal data."],
    ["6. Cookies", "We use a cookie to keep you signed in. Blocking it will stop login from working."],
    ["7. Storage and security", "Data may be stored outside your country. We take reasonable steps to protect it, but no online service is completely secure."],
    ["8. Retention and your rights", `We keep data while your account is in use or as the law requires. To access, correct or delete your data, email ${EMAIL}.`],
    ["9. Children", "CortexAI is not meant for children under 13."],
    ["10. Changes and contact", `We may update this policy and will change the date above. Questions: ${EMAIL}.`],
  ]} />
);

export const Developer = () => (
  <Page title="Developer" subtitle="The person behind CortexAI" sections={[
    ["Project", "CortexAI, an AI assistant for chat, coding, PDF, PPT, images and search."],
    ["Built with", "React, Vite, Node.js, Express, MongoDB, Redis and Firebase."],
  ]}>
    <DeveloperCard photo={PHOTO} email={EMAIL} linkedin={LINKEDIN} github={GITHUB} />
  </Page>
);
