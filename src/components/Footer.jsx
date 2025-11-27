import React from 'react'
import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>John Doe</h3>
            <p>40 rue Laure Diebold<br />
               69009 Lyon, France<br />
               Tél: 06 20 30 40 50</p>
            <p className="email">john.doe@gmail.com</p>
            <div className="social-icons">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer nofollow" aria-label="GitHub">
                <i className="bi bi-github"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer nofollow" aria-label="Twitter">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer nofollow" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Liens utiles</h3>
            <ul className="footer-links">
              <li><a href="/">Accueil</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/portfolio">Portfolio</a></li>
              <li><a href="/contact">Me contacter</a></li>
              <li><a href="/mentions-legales">Mentions légales</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Mes dernières réalisations</h3>
            <ul className="footer-links">
              <li><a href="#fresh-food">Fresh Food</a></li>
              <li><a href="#restaurant-akira">Restaurant Akira</a></li>
              <li><a href="#espace-bien-etre">Espace bien-être</a></li>
              <li><a href="#seo">SEO</a></li>
              <li><a href="#api">Création d'une API</a></li>
              <li><a href="#maquette">Maquette d'un site</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2025 John Doe. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

