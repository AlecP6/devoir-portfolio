import React from 'react'
import '../styles/Hero.css'

function Hero({ onShowModal }) {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Bonjour, je suis John Doe</h1>
        <h2>Développeur web full stack</h2>
        <button className="btn btn-primary btn-lg" onClick={onShowModal}>
          En savoir plus
        </button>
      </div>
    </section>
  )
}

export default Hero

