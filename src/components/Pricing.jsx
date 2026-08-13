function Pricing({ onSelectPlan }) {
  const plans = [
    {
      id: 'budget',
      name: 'Budget Tier',
      price: 4999,
      period: 'month',
      models: 'Dell Latitude, Acer Aspire',
      specs: [
        '8GB DDR4 RAM',
        '256GB NVMe SSD',
        '14" HD Display',
        'Intel Core i5 (or equivalent)',
        'Windows 10/11 Pro'
      ],
      features: [
        'Free Doorstep Delivery',
        'Next-Business-Day Support',
        'Basic Insurance Coverage'
      ],
      featured: false,
      btnClass: 'btn-outline'
    },
    {
      id: 'standard',
      name: 'Standard Tier',
      price: 8999,
      period: 'month',
      models: 'HP EliteBook, Lenovo ThinkPad',
      specs: [
        '16GB DDR4 RAM',
        '512GB NVMe SSD',
        '14" Full HD IPS Display',
        'Intel Core i7 (or equivalent)',
        'Windows 11 Pro / Ubuntu'
      ],
      features: [
        'Free Delivery & Pickup',
        'Priority Phone & Email Support',
        'Full Accidental Damage Insurance',
        'Custom Pre-configured Setup'
      ],
      featured: true,
      btnClass: 'btn-primary'
    },
    {
      id: 'premium',
      name: 'Premium Tier',
      price: 14999,
      period: 'month',
      models: 'MacBook Air/Pro, ASUS ZenBook',
      specs: [
        '16GB Unified / DDR5 RAM',
        '512GB Ultra-Fast SSD',
        '13"-15" Retina / OLED Display',
        'Apple M-series / Intel Core i9',
        'macOS / Windows 11 Pro'
      ],
      features: [
        'Everything in Standard',
        'Dedicated Account Manager',
        'Same-Day Hardware Replacement',
        'Custom Software & Security Setup'
      ],
      featured: false,
      btnClass: 'btn-outline'
    }
  ]

  return (
    <section className="pricing section-padding" id="pricing">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Pricing Plans</span>
          <h2 className="section-title">Flexible Plans for Every Budget</h2>
          <p className="section-subtitle">
            Scale your team with enterprise-grade hardware. Rent by the month with no long-term commitment.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.featured ? 'featured' : ''}`}
            >
              {plan.featured && <div className="pricing-badge">Most Popular</div>}
              
              <div className="pricing-header">
                <h3 className="pricing-tier">{plan.name}</h3>
                <p className="pricing-models">{plan.models}</p>
                <div className="pricing-price">
                  ₹{plan.price.toLocaleString('en-IN')}
                  <span className="pricing-period">/{plan.period}</span>
                </div>
              </div>

              <ul className="pricing-specs">
                <li className="pricing-spec-title" style={{ fontWeight: 'bold', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-primary)' }}>Hardware Specifications</li>
                {plan.specs.map((spec) => (
                  <li key={spec} className="pricing-spec-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>{spec}</span>
                  </li>
                ))}

                <li className="pricing-spec-title" style={{ fontWeight: 'bold', marginBlock: '1rem 0.5rem', fontSize: '0.9rem', color: 'var(--color-primary)' }}>Rental Inclusions</li>
                {plan.features.map((feature) => (
                  <li key={feature} className="pricing-spec-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--color-accent)' }}>
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`btn ${plan.btnClass} pricing-card-cta`}
                onClick={() => onSelectPlan(plan.id)}
              >
                Select {plan.name.split(' ')[0]} Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
