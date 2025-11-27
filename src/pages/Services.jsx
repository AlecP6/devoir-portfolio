import React, { useState } from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import ServiceCard from '../components/ServiceCard'
import Footer from '../components/Footer'
import GitHubModal from '../components/GitHubModal'
import '../styles/Services.css'

function Services() {
  const [showModal, setShowModal] = useState(false)
  const services = [
    {
      icon: 'bi-brush',
      title: 'UX Design',
      description: "L'UX Design est une discipline qui consiste à concevoir des produits (sites web, applications mobiles, logiciels, objets connectés, etc.) en plaçant l'utilisateur au centre des préoccupations. L'objectif est de rendre l'expérience utilisateur la plus fluide et agréable possible."
    },
    {
      icon: 'bi-code-slash',
      title: 'Développement web',
      description: "Le développement web consiste à créer des sites internet en utilisant des langages de programmation (HTML, CSS, JavaScript, PHP, etc.) et des frameworks (Bootstrap, React, Angular, etc.)."
    },
    {
      icon: 'bi-search',
      title: 'Référencement',
      description: "Le référencement naturel (SEO) est une technique qui consiste à optimiser un site web pour le faire remonter dans les résultats des moteurs de recherche (Google, Bing, Yahoo, etc.). L'objectif est d'attirer un maximum de visiteurs qualifiés sur le site."
    }
  ]

  return (
    <div className="services-page">
      <Header onLogoClick={() => setShowModal(true)} />
      <Banner title="Services" />
      
      <section className="services-section">
        <div className="container">
          <div className="services-header">
            <h1>Mon offre de services</h1>
            <p className="services-subtitle">Voici les prestations sur lesquelles je peux intervenir</p>
            <div className="title-underline"></div>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <GitHubModal show={showModal} handleClose={() => setShowModal(false)} />
    </div>
  )
}

export default Services

