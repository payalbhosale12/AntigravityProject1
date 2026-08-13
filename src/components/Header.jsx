import { useState, useEffect } from 'react'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Calculator', href: '#calculator' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ]

  const closeMobile = () => setMobileOpen(false)

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container container">
        <a href="#hero" className="header-logo">
          Rent<span>Book</span>
        </a>

        <nav className="header-nav">
          <ul className="header-nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="header-nav-link">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="header-cta btn btn-primary">Get a Quote</a>

        <button
          className="header-mobile-toggle"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
          </svg>
        </button>

        <div className={`header-mobile-menu ${mobileOpen ? 'open' : ''}`}>
          <button className="header-mobile-close" onClick={closeMobile} aria-label="Close menu">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="header-mobile-nav-link"
              onClick={closeMobile}
            >
              {link.label}
            </a>
          ))}

          <a href="#contact" className="header-mobile-cta btn btn-primary btn-lg" onClick={closeMobile}>
            Get a Quote
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
