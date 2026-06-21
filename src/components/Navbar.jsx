import { Link, useNavigate } from 'react-router-dom'
import { clearToken } from '../api/client.js'

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    clearToken()
    navigate('/login')
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link className="navbar__brand" to="/" aria-label="Go to dashboard home">
          Go Business
        </Link>

        <nav className="navbar__nav" aria-label="Primary">
          <Link className="navbar__link" to="/">
            Home
          </Link>
        </nav>

        <div className="navbar__actions">
          <button type="button" className="btn btn--primary navbar__cta">
            Try for free
          </button>
          <button
            type="button"
            className="btn btn--ghost navbar__logout"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
