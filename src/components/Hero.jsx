import heroImg from '../assets/hero-laptops.jpg'

function Hero() {
  return (
    <section className="hero section-padding" id="hero">
      <div className="hero-container container">
        <div className="hero-content">
          <span className="hero-label">✦ Trusted by 500+ businesses</span>
          <h1 className="hero-title">
            Rent <span>Premium</span> Laptops<br />
            for Work, Events &amp; Teams
          </h1>
          <p className="hero-subtitle">
            From daily stand-ups to year-long projects — get the exact laptops you need,
            delivered to your door, without the upfront cost of buying.
          </p>
          <div className="hero-actions">
            <a href="#pricing" className="btn btn-primary btn-lg">Browse Plans</a>
            <a href="#contact" className="btn btn-outline btn-lg">Get a Quote</a>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
              <span>500+ Laptops</span>
            </div>
            <div className="hero-trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
              </svg>
              <span>Same-Day Delivery</span>
            </div>
            <div className="hero-trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
              </svg>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroImg} alt="Premium laptops from Dell, MacBook and Lenovo available for rent" className="hero-image" />
        </div>
      </div>
    </section>
  )
}

export default Hero
