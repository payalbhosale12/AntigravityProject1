import { useState, useEffect } from 'react'

const initialFormState = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  brand: '',
  laptopType: '',
  duration: '',
  quantity: 1,
  startDate: '',
  requirements: ''
}

function Contact({ selectedPlan, onFormSuccess }) {
  const [formData, setFormData] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [today, setToday] = useState('')

  // Set minimum date for the date picker (today)
  useEffect(() => {
    const date = new Date()
    const yyyy = date.getFullYear()
    const mm = String(date.getMonth() + 1).padStart(2, '0')
    const dd = String(date.getDate()).padStart(2, '0')
    setToday(`${yyyy}-${mm}-${dd}`)
  }, [])

  // Sync selectedPlan prop with form field
  useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({
        ...prev,
        laptopType: selectedPlan.charAt(0).toUpperCase() + selectedPlan.slice(1)
      }))
      // Clear error for laptopType if it was set
      setErrors((prev) => ({ ...prev, laptopType: '' }))
    }
  }, [selectedPlan])

  const validateField = (name, value) => {
    let error = ''
    switch (name) {
      case 'fullName':
        if (!value.trim()) {
          error = 'Full Name is required'
        } else if (value.trim().length < 2) {
          error = 'Name must be at least 2 characters'
        }
        break
      case 'email':
        if (!value.trim()) {
          error = 'Email Address is required'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Enter a valid email address'
        }
        break
      case 'phone':
        if (!value.trim()) {
          error = 'Phone Number is required'
        } else if (!/^[6-9]\d{9}$/.test(value.replace(/\s+/g, ''))) {
          error = 'Enter a valid 10-digit mobile number'
        }
        break
      case 'brand':
        if (!value) {
          error = 'Please select a laptop brand'
        }
        break
      case 'laptopType':
        if (!value) {
          error = 'Please select a laptop type'
        }
        break
      case 'duration':
        if (!value) {
          error = 'Please select a rental duration'
        }
        break
      case 'quantity':
        const qty = parseInt(value)
        if (!value) {
          error = 'Quantity is required'
        } else if (isNaN(qty) || qty < 1 || qty > 100) {
          error = 'Quantity must be between 1 and 100'
        }
        break
      case 'startDate':
        if (!value) {
          error = 'Start date is required'
        } else if (new Date(value) < new Date(today)) {
          error = 'Start date cannot be in the past'
        }
        break
      default:
        break
    }
    return error
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Clear error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    const error = validateField(name, value)
    setErrors((prev) => ({ ...prev, [name]: error }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validate all fields
    const newErrors = {}
    Object.keys(initialFormState).forEach((key) => {
      const error = validateField(key, formData[key])
      if (error) {
        newErrors[key] = error
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      // Scroll to the first error input
      const firstErrorKey = Object.keys(newErrors)[0]
      const errorEl = document.getElementsByName(firstErrorKey)[0]
      if (errorEl) {
        errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
        errorEl.focus()
      }
      return
    }

    setIsSubmitting(true)

    try {
      // Send submission to Formspree using the placeholder form ID
      const response = await fetch('https://formspree.io/f/xyzgvqkw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        onFormSuccess()
        setFormData(initialFormState)
        setErrors({})
      } else {
        alert('There was a problem submitting your form. Please try again.')
      }
    } catch (error) {
      console.error('Submission error:', error)
      alert('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="contact section-padding" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Get in Touch</span>
          <h2 className="section-title">Request a Custom Quote</h2>
          <p className="section-subtitle">
            Fill out the form below, and our rental team will get back to you with pricing options within 2 business hours.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-form-section">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">
                  Full Name <span className="form-required">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  className={`form-input ${errors.fullName ? 'error' : ''}`}
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email Address <span className="form-required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="john@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">
                  Phone Number <span className="form-required">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="company">Company Name</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="form-input"
                  placeholder="Tech Solutions Ltd"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="laptop-brand">
                  Preferred Brand <span className="form-required">*</span>
                </label>
                <select
                  id="laptop-brand"
                  name="brand"
                  className={`form-select ${errors.brand ? 'error' : ''}`}
                  value={formData.brand}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                >
                  <option value="">Select Brand</option>
                  <option value="Dell">Dell</option>
                  <option value="HP">HP</option>
                  <option value="Lenovo">Lenovo</option>
                  <option value="ASUS">ASUS</option>
                  <option value="Acer">Acer</option>
                  <option value="MacBook">Apple MacBook</option>
                </select>
                {errors.brand && <span className="form-error">{errors.brand}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="laptop-type">
                  Laptop Tier <span className="form-required">*</span>
                </label>
                <select
                  id="laptop-type"
                  name="laptopType"
                  className={`form-select ${errors.laptopType ? 'error' : ''}`}
                  value={formData.laptopType}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                >
                  <option value="">Select Tier</option>
                  <option value="Budget">Budget Tier</option>
                  <option value="Standard">Standard Tier</option>
                  <option value="Premium">Premium Tier</option>
                </select>
                {errors.laptopType && <span className="form-error">{errors.laptopType}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="rental-duration">
                  Rental Duration <span className="form-required">*</span>
                </label>
                <select
                  id="rental-duration"
                  name="duration"
                  className={`form-select ${errors.duration ? 'error' : ''}`}
                  value={formData.duration}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                >
                  <option value="">Select Period</option>
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                </select>
                {errors.duration && <span className="form-error">{errors.duration}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="quantity">
                  Quantity <span className="form-required">*</span>
                </label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  min="1"
                  max="100"
                  className={`form-input ${errors.quantity ? 'error' : ''}`}
                  value={formData.quantity}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {errors.quantity && <span className="form-error">{errors.quantity}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="startDate">
                  Start Date <span className="form-required">*</span>
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  min={today}
                  className={`form-input ${errors.startDate ? 'error' : ''}`}
                  value={formData.startDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
                {errors.startDate && <span className="form-error">{errors.startDate}</span>}
              </div>

              <div className="form-group full-width">
                <label className="form-label" htmlFor="requirements">
                  Additional Requirements (max 500 characters)
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  maxLength="500"
                  className="form-textarea"
                  placeholder="OS preference, pre-loaded software, logistics details..."
                  value={formData.requirements}
                  onChange={handleChange}
                ></textarea>
                <span className="form-char-count">
                  {formData.requirements.length}/500 characters
                </span>
              </div>

              <div className="form-group full-width">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg form-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner"></div>
                      <span>Submitting Quote...</span>
                    </>
                  ) : (
                    'Submit Enquiry'
                  )}
                </button>
              </div>
            </form>
          </div>

          <div className="contact-info">
            <h3>Direct Contact Details</h3>
            <p style={{ color: 'var(--color-text-light)', marginBottom: '2rem', lineHeight: 'var(--lh-relaxed)' }}>
              Prefer to connect directly? Reach out to us via phone or email, or visit our Bangalore office.
            </p>

            <div className="contact-info-card">
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="contact-info-content">
                  <h4 className="contact-info-label">Phone Support</h4>
                  <p className="contact-info-value">+91 98765 43210</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="contact-info-content">
                  <h4 className="contact-info-label">Email Address</h4>
                  <p className="contact-info-value">info@laptoprental.com</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="contact-info-content">
                  <h4 className="contact-info-label">Office Address</h4>
                  <p className="contact-info-value">
                    123 Tech Park, Koramangala,<br />
                    Bangalore, Karnataka 560001
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="contact-info-content">
                  <h4 className="contact-info-label">Business Hours</h4>
                  <p className="contact-info-value">Mon - Sat: 9:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
