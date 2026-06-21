import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound__inner">
        <h1 className="notfound__code">404</h1>
        <p className="notfound__text">Page not found</p>
        <Link className="notfound__link" to="/">
          Back to dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFound
