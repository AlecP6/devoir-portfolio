import React, { useState } from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import ProjectCard from '../components/ProjectCard'
import Footer from '../components/Footer'
import GitHubModal from '../components/GitHubModal'
import '../styles/Portfolio.css'

function Portfolio() {
  const [showModal, setShowModal] = useState(false)
  const projects = [
    {
      image: '/images/fresh-food.jpg',
      title: 'Fresh Food',
      description: 'Site de vente de produits frais en ligne',
      technologies: 'Site réalisé avec PHP et MySQL',
      link: '#'
    },
    {
      image: '/images/restaurant-akira.jpg',
      title: 'Restaurant Akira',
      description: 'Site de vente de produits frais en ligne',
      technologies: 'Site réalisé avec WordPress',
      link: '#'
    },
    {
      image: '/images/espace-bien-etre.jpg',
      title: 'Espace bien-être',
      description: 'Site de vente de produits frais en ligne',
      technologies: 'Site réalisé avec LARAVEL',
      link: '#'
    },
    {
      image: '/images/seo.jpg',
      title: 'SEO',
      description: 'Amélioration du référencement d\'un site e-commerce',
      technologies: 'Utilisation des outils SEO',
      link: '#'
    },
    {
      image: '/images/api.jpg',
      title: 'Création d\'une API',
      description: 'Création d\'une API RESTFULL publique',
      technologies: 'PHP - SYMFONY',
      link: '#'
    },
    {
      image: '/images/maquette.jpg',
      title: 'Maquette d\'un site web',
      description: 'Création du prototype d\'un site',
      technologies: 'Réalisé avec FIGMA',
      link: '#'
    }
  ]

  return (
    <div className="portfolio-page">
      <Header onLogoClick={() => setShowModal(true)} />
      <Banner title="Portfolio" image="/images/banner-portfolio.jpg" />
      
      <section className="portfolio-section">
        <div className="container">
          <div className="portfolio-header">
            <h1>Portfolio</h1>
            <p className="portfolio-subtitle">Voici quelques-unes de mes réalisations</p>
            <div className="title-underline"></div>
          </div>

          <div className="portfolio-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                image={project.image}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                link={project.link}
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

export default Portfolio

