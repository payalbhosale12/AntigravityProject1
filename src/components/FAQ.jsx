import { useState } from 'react'

const faqItems = [
  {
    question: "What is the minimum rental period?",
    answer: "Our minimum rental period is just 1 day. Whether you need laptops for a single-day workshop or a year-long project, we've got you covered with daily, weekly, and monthly plans."
  },
  {
    question: "What laptop brands do you offer?",
    answer: "We offer a wide selection including Dell Latitude, HP EliteBook, Lenovo ThinkPad, ASUS ZenBook, Acer Aspire, and Apple MacBook Air/Pro. Each comes fully configured and ready to use."
  },
  {
    question: "Do you offer delivery and pickup?",
    answer: "Yes! We provide free doorstep delivery and pickup across all major cities in India. Same-day delivery is available for orders placed before 2 PM in select metro cities."
  },
  {
    question: "What happens if a laptop gets damaged?",
    answer: "All our rental plans include basic insurance coverage. For accidental damage, we offer full insurance add-ons. Simply report the issue and we'll arrange a replacement within 24 hours."
  },
  {
    question: "Can I upgrade or extend my rental?",
    answer: "Absolutely. You can upgrade your laptop tier or extend your rental duration at any time. Just contact your account manager or use our self-service portal."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit/debit cards, UPI, net banking, and corporate purchase orders. For bulk orders, we also offer flexible payment terms with NET 30 invoicing."
  },
  {
    question: "Do you provide technical support?",
    answer: "Yes, all plans include technical support. Budget plans get email support, Standard plans get priority phone and email support, and Premium plans get a dedicated account manager plus 24/7 support."
  },
  {
    question: "Is there a discount for bulk orders?",
    answer: "Yes! Orders of 10+ laptops get 10% off, 25+ laptops get 15% off, and 50+ laptops get 20% off. Contact us for custom enterprise pricing on larger orders."
  }
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq section-padding" id="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Frequently Asked Questions</span>
          <h2 className="section-title">Got Questions? We Have Answers</h2>
          <p className="section-subtitle">
            Find answers to common queries about our rental process, devices, terms, and support.
          </p>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={index} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{item.question}</span>
                  <svg
                    className="faq-chevron"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div className="faq-answer">
                  <p className="faq-answer-text">{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ
