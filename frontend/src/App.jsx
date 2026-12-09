import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import Home from './pages/Home'
import useCurrentUser from './hooks/useCurrentUser'
import { Terms, Privacy, Developer } from './pages/LegalPages'

function App() {
  useCurrentUser()

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={
          <>
            <Home />
            <nav style={{ position: "fixed", right: 12, bottom: 3, zIndex: 40,
              display: "flex", gap: 12, fontSize: 11, color: "#9ca3af" }}>
              <Link to="/terms">Terms</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/developer">Developer</Link>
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
