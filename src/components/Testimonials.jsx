import { useState, useEffect, useRef } from 'react'

const testimonials = [
  {
    text: "RentBook made our corporate training seamless. 50 laptops delivered and set up in a single day.",
    author: "Priya Sharma",
    role: "HR Director, TechCorp India",
    rating: 5
  },
  {
    text: "The flexibility to scale up and down saved us thousands. Perfect for our seasonal hiring.",
    author: "Rahul Mehta",
    role: "CTO, StartupHub",
    rating: 5
  },
  {
    text: "Premium MacBooks for our design team at a fraction of the purchase cost. Outstanding service.",
    author: "Ananya Patel",
    role: "Creative Director, DesignStudio",
    rating: 5
  },
  {
    text: "24/7 support means zero downtime. RentBook is now our go-to for all tech events.",
    author: "Vikram Singh",
    role: "Event Manager, EventPro",
    rating: 4
  },
  {
    text: "Bulk pricing and dedicated account management made the entire process effortless.",
    author: "Meera Krishnan",
    role: "Procurement Lead, GlobalFinance",
    rating: 5
  }
]

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(3)
  const [isHovered, setIsHovered] = useState(false)
  const timerRef = useRef(null)

  // Update items per page based on responsive breakpoints
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1)
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2)
      } else {
        setItemsPerPage(3)
      }
    }

    handleResize() // Initial check
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxIndex = testimonials.length - itemsPerPage

  // Reset index if it exceeds maxIndex due to resizing
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(Math.max(0, maxIndex))
    }
  }, [itemsPerPage, currentIndex, maxIndex])

  // Auto advance
  useEffect(() => {
    if (isHovered) {
      if (timerRef.current) clearInterval(timerRef.current)
      return
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= maxIndex) {
          return 0
        }
        return prev + 1
      })
    }, 5000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isHovered, maxIndex])

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        className={`testimonial-star ${i < rating ? 'filled' : ''}`}
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={i < rating ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))
  }

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
  }

  // Calculate transform percentage
  // Each card is sized by flex: 0 0 calc(...) inside App.css, and there is gap: var(--space-6) (24px)
  // To avoid complex math with css calc in javascript, we can shift the track using translateX
  // On mobile: itemsPerPage = 1, shift is 100% per index (adjusted for gaps)
  // A clean way is to set transform: translateX(-${currentIndex * (100 / itemsPerPage)}%) and handle gaps in CSS
  // Since we have gap: 24px, the actual shift is:
  // translateX(calc(-${currentIndex} * (100% / ${itemsPerPage}) - ${currentIndex * 8}px)) approx.
  // Let's do a clean inline style shift
  const translateX = currentIndex * (100 / itemsPerPage)

  return (
    <section className="testimonials section-padding" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Client Stories</span>
          <h2 className="section-title">Trusted by Scaling Businesses</h2>
          <p className="section-subtitle">
            See how organizations across India scale their tech requirements effortlessly with RentBook.
          </p>
        </div>

        <div
          className="testimonials-carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className="testimonials-track"
            style={{
              transform: `translateX(-${translateX}%)`,
              transition: 'transform 0.5s ease-in-out'
            }}
          >
            {testimonials.map((t, index) => (
              <div className="testimonial-card" key={index}>
                <div className="testimonial-stars">{renderStars(t.rating)}</div>
                <blockquote className="testimonial-text">"{t.text}"</blockquote>
                <div className="testimonial-author">
                  <div className="testimonial-author-placeholder">
                    {getInitials(t.author)}
                  </div>
                  <div className="testimonial-author-info">
                    <p className="testimonial-author-name">{t.author}</p>
                    <p className="testimonial-author-role">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-controls">
          <button onClick={handlePrev} aria-label="Previous testimonials">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          
          <div className="testimonials-dots">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                className={`testimonials-dot ${currentIndex === i ? 'active' : ''}`}
                onClick={() => setCurrentIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button onClick={handleNext} aria-label="Next testimonials">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
