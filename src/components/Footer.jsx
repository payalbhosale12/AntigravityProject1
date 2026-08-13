function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-container">
          <div className="footer-brand">
            <a href="#hero" className="header-logo">
              Rent<span>Book</span>
            </a>
            <p>
              Your trusted partner for flexible laptop rentals. Premium devices for businesses,
              events, and teams — delivered to your door.
            </p>
            <div className="footer-social">
              <a href="#" className="footer-social-link" aria-label="GitHub">
                <svg width="18" height="18"><use href="/icons.svg#github-icon" /></svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="X (Twitter)">
                <svg width="18" height="18"><use href="/icons.svg#x-icon" /></svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="Discord">
                <svg width="18" height="18"><use href="/icons.svg#discord-icon" /></svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="Bluesky">
                <svg width="18" height="18"><use href="/icons.svg#bluesky-icon" /></svg>
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h3 className="footer-column-title">Quick Links</h3>
            <ul>
              <li><a href="#features" className="footer-link">Features</a></li>
              <li><a href="#pricing" className="footer-link">Pricing</a></li>
              <li><a href="#calculator" className="footer-link">Calculator</a></li>
              <li><a href="#faq" className="footer-link">FAQ</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-column-title">Laptop Brands</h3>
            <ul>
              <li><span className="footer-link">Dell</span></li>
              <li><span className="footer-link">HP</span></li>
              <li><span className="footer-link">Lenovo</span></li>
              <li><span className="footer-link">ASUS</span></li>
              <li><span className="footer-link">Acer</span></li>
              <li><span className="footer-link">Apple MacBook</span></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-column-title">Contact Info</h3>
            <ul>
              <li><span className="footer-link">+91 98765 43210</span></li>
              <li><span className="footer-link">info@laptoprental.com</span></li>
              <li><span className="footer-link">123 Tech Park, Koramangala, Bangalore 560001</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom-text">&copy; 2026 RentBook. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
