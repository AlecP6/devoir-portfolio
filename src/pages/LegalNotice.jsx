import React, { useState } from 'react'
import { Helmet } from 'react-helmet'
import Header from '../components/Header'
import Accordion from '../components/Accordion'
import Footer from '../components/Footer'
import GitHubModal from '../components/GitHubModal'
import '../styles/LegalNotice.css'

function LegalNotice() {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="legal-notice-page">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
        <title>Mentions légales - John Doe</title>
      </Helmet>
      <Header onLogoClick={() => setShowModal(true)} />
      
      <section className="legal-hero">
        <div className="container">
          <h1>Mentions légales</h1>
          <div className="title-underline"></div>
        </div>
      </section>

      <section className="legal-content">
        <div className="container">
          <div className="accordions-wrapper">
            <Accordion title="Éditeur du site" defaultOpen={true}>
              <div className="legal-section">
                <h3>John Doe</h3>
                <div className="info-item">
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>40 rue Laure Diebold</span>
                </div>
                <div className="info-item">
                  <i className="bi bi-geo-alt-fill"></i>
                  <span>69009 Lyon, France</span>
                </div>
                <div className="info-item">
                  <i className="bi bi-telephone-fill"></i>
                  <span>10 20 30 40 50</span>
                </div>
                <div className="info-item">
                  <i className="bi bi-envelope-fill"></i>
                  <span>john.doe@gmail.com</span>
                </div>
              </div>
            </Accordion>

            <Accordion title="Hébergeur">
              <div className="legal-section">
                <h3>alwaysdata</h3>
                <p>91 Rue du Faubourg Saint-Honoré, 75008 Paris</p>
                <div className="info-item">
                  <i className="bi bi-globe"></i>
                  <a href="https://www.alwaysdata.com" target="_blank" rel="noopener noreferrer">
                    www.alwaysdata.com
                  </a>
                </div>
              </div>
            </Accordion>

            <Accordion title="Crédits">
              <div className="legal-section">
                <h3>Crédits</h3>
                <p>
                  Ce site a été réalisé par Alexis Pinck, étudiant au{' '}
                  <a href="https://www.centre-europeen-formation.fr" target="_blank" rel="noopener noreferrer">
                    Centre Européen de formation
                  </a>.
                </p>
                <p className="credits-item">
                  <em>Les images utilisées sur ce site sont libres de droits et ont été obtenues sur le site{' '}
                  <a href="https://pixabay.com" target="_blank" rel="noopener noreferrer">
                    Pixabay
                  </a></em>
                </p>
                <p className="credits-item">
                  <em>La favicon de ce site a été fournie par{' '}
                  <a href="https://www.flaticon.com/free-icons/john-doe" target="_blank" rel="noopener noreferrer">
                    John doe Icons erstellt von Freepik - Flaticon
                  </a></em>
                </p>
              </div>
            </Accordion>
          </div>
        </div>
      </section>

      <Footer />
      <GitHubModal show={showModal} handleClose={() => setShowModal(false)} />
    </div>
  )
}

export default LegalNotice

