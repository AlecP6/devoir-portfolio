import React, { useState } from 'react'
import Header from '../components/Header'
import ContactForm from '../components/ContactForm'
import ContactInfo from '../components/ContactInfo'
import Footer from '../components/Footer'
import GitHubModal from '../components/GitHubModal'
import '../styles/Contact.css'

function Contact() {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="contact-page">
      <Header onLogoClick={() => setShowModal(true)} />
      
      <section className="contact-hero">
        <div className="container">
          <h1>Contact</h1>
          <p className="contact-subtitle">
            Pour me contacter en vue d'un entretien ou d'une future collaboration, 
            merci de remplir le formulaire de contact
          </p>
          <div className="title-underline"></div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>

      <Footer />
      <GitHubModal show={showModal} handleClose={() => setShowModal(false)} />
    </div>
  )
}

export default Contact

