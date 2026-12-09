import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import Home from './pages/Home'
import useCurrentUser from './hooks/useCurrentUser'
import { Terms, Privacy, Developer } from './pages/LegalPages'

const navCss = `
.pill { position: fixed; top: 10px; left: 50%; translate: -50% 0; z-index: 40;
  display: flex; gap: 4px; padding: 5px; white-space: nowrap; border-radius: 99px;
  border: 1.5px solid transparent;
  background: linear-gradient(#111118, #111118) padding-box,
    linear-gradient(90deg, #22d3ee, #818cf8, #e879f9, #22d3ee) border-box;
  background-size: 100% 100%, 300% 100%;
  box-shadow: 0 8px 30px #6366f166;
  animation: pill-glow 4s linear infinite, pill-in .8s ease both; }
.pill a { padding: 6px 14px; border-radius: 99px; font-size: 12px; font-weight: 600;
  color: #e5e7eb; transition: .25s; }
.pill a:hover { color: #fff; transform: translateY(-2px);
  background: linear-gradient(90deg, #6366f1, #a855f7); box-shadow: 0 4px 16px #a855f7aa; }
@media (max-width: 700px) { .pill { top: 58px; } .pill a { padding: 5px 8px; font-size: 11px; } }
@keyframes pill-glow { to { background-position: 0 0, 300% 0; } }
@keyframes pill-in { from { opacity: 0; transform: translateY(-20px); } }
`

function App() {
  useCurrentUser()

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={
          <>
            <Home />
            <style>{navCss}</style>
            <nav className="pill">
              <Link to="/terms">📜 Terms</Link>
              <Link to="/privacy">🔒 Privacy</Link>
              <Link to="/developer">👨‍💻 Developer</Link>
            </nav>
          </>
        } />
        <Route path='/terms' element={<Terms />} />
        <Route path='/privacy' element={<Privacy />} />
        <Route path='/developer' element={<Developer />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
