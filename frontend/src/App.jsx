import { useState } from "react"
import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import Home from './pages/Home'
import useCurrentUser from './hooks/useCurrentUser'
import { Terms, Privacy, Developer } from './pages/LegalPages'

const menuCss = `
.mn-btn { position: fixed; top: 10px; right: 12px; z-index: 42; width: 38px; height: 38px;
  border-radius: 12px; border: 1px solid #ffffff14; background: #17181f; color: #e5e7eb;
  font-size: 20px; cursor: pointer; }
.mn-back { position: fixed; inset: 0; z-index: 40; background: #00000066; }
.mn { position: fixed; top: 56px; right: 12px; z-index: 41; width: min(250px, 80vw);
  padding: 6px; border-radius: 18px; background: #1a1b23f2; backdrop-filter: blur(20px);
  border: 1px solid #ffffff17; box-shadow: 0 20px 50px #000000aa;
  transform-origin: top right; animation: mn-in .2s ease both; }
.mn a { display: block; padding: 12px 14px; border-radius: 12px; color: #f3f4f6;
  font-size: 14px; font-weight: 500; }
.mn a:hover, .mn a:active { background: #ffffff12; }
.mn small { display: block; margin-top: 2px; color: #8b8d98; font-weight: 400; }
@keyframes mn-in { from { opacity: 0; transform: scale(.92) translateY(-6px); } }
`

function Menu() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <style>{menuCss}</style>
      <button className="mn-btn" aria-label="More options" aria-expanded={open}
        onClick={() => setOpen(!open)}>
        {open ? "✕" : "⋯"}
      </button>
      {open && (
        <>
          <div className="mn-back" onClick={() => setOpen(false)} />
          <nav className="mn">
            <Link to="/terms">Terms<small>Rules for using CortexAI</small></Link>
            <Link to="/privacy">Privacy<small>How your data is used</small></Link>
            <Link to="/developer">Developer<small>About Biswajit</small></Link>
          </nav>
        </>
      )}
    </>
  )
}

function App() {
  useCurrentUser()

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<><Home /><Menu /></>} />
        <Route path='/terms' element={<Terms />} />
        <Route path='/privacy' element={<Privacy />} />
        <Route path='/developer' element={<Developer />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
