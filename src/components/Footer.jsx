import { Link } from 'react-router-dom'
import { Container, Row, Col } from 'react-bootstrap'

function Footer() {
  return (
    <footer className="py-4 mt-auto">
      <Container>
        <Row>
          <Col md={4} className="mb-3 mb-md-0">
            <h5>John DOE</h5>
            <p className="mb-2">
              <i className="bi bi-geo-alt-fill me-2"></i>
              40 Rue Laure Diebold, 69009 Lyon, France
            </p>
            <p className="mb-2">
              <i className="bi bi-telephone-fill me-2"></i>
              +33 6 20 30 40 50
            </p>
            <div className="mt-3">
              <a
                href="https://github.com/github-john-doe"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="social-icon me-3"
                aria-label="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="social-icon me-3"
                aria-label="Twitter"
              >
                <i className="bi bi-twitter"></i>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </Col>
          <Col md={4} className="mb-3 mb-md-0">
            <h5>Liens utiles</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/">Accueil</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/portfolio">Réalisations</Link>
              </li>
              <li>
                <Link to="/contact">Me contacter</Link>
              </li>
              <li>
                <Link to="/mentions-legales">Mentions légales</Link>
              </li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Mes dernières réalisations</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/portfolio">Fresh Food</Link>
              </li>
              <li>
                <Link to="/portfolio">Restaurant Akira</Link>
              </li>
              <li>
                <Link to="/portfolio">Espace bien-être</Link>
              </li>
            </ul>
          </Col>
        </Row>
        <Row className="mt-4">
          <Col className="text-center">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} John DOE. Tous droits réservés.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer

