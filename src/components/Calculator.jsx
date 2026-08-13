import { useState } from 'react'

const pricingData = {
  budget: {
    daily: 299,
    weekly: 1499,
    monthly: 4999,
    name: 'Budget Tier'
  },
  standard: {
    daily: 499,
    weekly: 2499,
    monthly: 8999,
    name: 'Standard Tier'
  },
  premium: {
    daily: 799,
    weekly: 3999,
    monthly: 14999,
    name: 'Premium Tier'
  }
}

function Calculator() {
  const [tier, setTier] = useState('standard')
  const [duration, setDuration] = useState('monthly')
  const [quantity, setQuantity] = useState(5)

  const pricePerUnit = pricingData[tier][duration]
  const totalPrice = pricePerUnit * quantity

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      // We can trigger smooth scroll
      contactSection.scrollIntoView({ behavior: 'smooth' })
      
      // Attempt to pre-fill the form by dispatching a custom event or changing query/hash
      // We can also let the user fill in the values, but if we have the inputs we can select them
      const brandSelect = document.getElementById('laptop-brand')
      const typeSelect = document.getElementById('laptop-type')
      const durationSelect = document.getElementById('rental-duration')
      const quantityInput = document.getElementById('quantity')

      if (typeSelect) {
        typeSelect.value = tier.charAt(0).toUpperCase() + tier.slice(1)
        typeSelect.dispatchEvent(new Event('change', { bubbles: true }))
      }
      if (durationSelect) {
        durationSelect.value = duration.charAt(0).toUpperCase() + duration.slice(1)
        durationSelect.dispatchEvent(new Event('change', { bubbles: true }))
      }
      if (quantityInput) {
        quantityInput.value = quantity
        quantityInput.dispatchEvent(new Event('change', { bubbles: true }))
      }
    }
  }

  return (
    <section className="calculator section-padding" id="calculator">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Cost Estimator</span>
          <h2 className="section-title">Calculate Your Rental Cost</h2>
          <p className="section-subtitle">
            Get an instant estimate based on your preferred configuration, quantity, and rental duration.
          </p>
        </div>

        <div className="calculator-card">
          <div className="calculator-body">
            <div className="calculator-controls">
              <div className="calculator-group">
                <label className="calculator-group-label">Choose Laptop Tier</label>
                <div className="calculator-toggle-group">
                  <button
                    className={`calculator-toggle-btn ${tier === 'budget' ? 'active' : ''}`}
                    onClick={() => setTier('budget')}
                  >
                    Budget
                  </button>
                  <button
                    className={`calculator-toggle-btn ${tier === 'standard' ? 'active' : ''}`}
                    onClick={() => setTier('standard')}
                  >
                    Standard
                  </button>
                  <button
                    className={`calculator-toggle-btn ${tier === 'premium' ? 'active' : ''}`}
                    onClick={() => setTier('premium')}
                  >
                    Premium
                  </button>
                </div>
              </div>

              <div className="calculator-group">
                <label className="calculator-group-label">Rental Period</label>
                <div className="calculator-toggle-group">
                  <button
                    className={`calculator-toggle-btn ${duration === 'daily' ? 'active' : ''}`}
                    onClick={() => setDuration('daily')}
                  >
                    Daily
                  </button>
                  <button
                    className={`calculator-toggle-btn ${duration === 'weekly' ? 'active' : ''}`}
                    onClick={() => setDuration('weekly')}
                  >
                    Weekly
                  </button>
                  <button
                    className={`calculator-toggle-btn ${duration === 'monthly' ? 'active' : ''}`}
                    onClick={() => setDuration('monthly')}
                  >
                    Monthly
                  </button>
                </div>
              </div>

              <div className="calculator-group">
                <label className="calculator-group-label" htmlFor="calc-quantity">
                  Quantity: <span className="calculator-quantity-value">{quantity} {quantity === 1 ? 'Unit' : 'Units'}</span>
                </label>
                <div className="calculator-slider-container">
                  <input
                    type="range"
                    id="calc-quantity"
                    className="calculator-slider"
                    min="1"
                    max="50"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                  />
                  <div className="calculator-quantity-display">
                    <span>1</span>
                    <span>10</span>
                    <span>20</span>
                    <span>30</span>
                    <span>40</span>
                    <span>50</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="calculator-result">
              <h3 className="calculator-result-label">Estimated Total Price</h3>
              <div className="calculator-total">
                ₹{totalPrice.toLocaleString('en-IN')}
                <span>/{duration === 'daily' ? 'day' : duration === 'weekly' ? 'week' : 'month'}</span>
              </div>
              
              <ul className="calculator-breakdown">
                <li>
                  <span>Laptop Tier</span>
                  <span>{pricingData[tier].name}</span>
                </li>
                <li>
                  <span>Base Rate</span>
                  <span>₹{pricePerUnit.toLocaleString('en-IN')} / {duration.replace('ly', '')}</span>
                </li>
                <li>
                  <span>Quantity</span>
                  <span>{quantity} {quantity === 1 ? 'laptop' : 'laptops'}</span>
                </li>
                <li>
                  <span>Inclusions</span>
                  <span>Delivery &amp; basic support</span>
                </li>
              </ul>

              <button className="btn btn-primary btn-lg calculator-result-cta" onClick={handleScrollToContact}>
                Get Quote for This
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Calculator
