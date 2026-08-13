import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Calculator from './components/Calculator'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Modal from './components/Modal'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')

  const handleFormSuccess = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Calculator />
        <Pricing onSelectPlan={handleSelectPlan} />
        <Testimonials />
        <FAQ />
        <Contact 
          selectedPlan={selectedPlan} 
          onFormSuccess={handleFormSuccess} 
        />
      </main>
      <Footer />
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <div className="modal-success-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="modal-title">Enquiry Submitted!</h3>
        <p className="modal-text">
          Thank you for your interest in RentBook. Our team will review your
          requirements and get back to you within 2 business hours.
        </p>
        <button className="btn btn-primary btn-lg" onClick={handleCloseModal} style={{marginTop: '1.5rem', width: '100%'}}>
          Got it, thanks!
        </button>
      </Modal>
    </>
  )
}

export default App
