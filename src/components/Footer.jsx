function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__brand">Go Business</span>

        <nav className="footer__nav" aria-label="Footer">
          <a className="footer__link" href="#about">
            About
          </a>
          <a className="footer__link" href="#contact">
            Contact
          </a>
          <a className="footer__link" href="#privacy">
            Privacy
          </a>
          <a className="footer__link" href="#terms">
            Terms
          </a>
        </nav>

        <span className="footer__copy">© 2024 Go Business Inc.</span>
      </div>
    </footer>
  )
}

export default Footer
