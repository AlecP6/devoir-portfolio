import { useEffect } from 'react'
import { Container, Accordion } from 'react-bootstrap'

function LegalNotice() {
  useEffect(() => {
    // Empêcher l'indexation par les moteurs de recherche
    const metaRobots = document.createElement('meta')
    metaRobots.name = 'robots'
    metaRobots.content = 'noindex, nofollow'
    document.head.appendChild(metaRobots)

    return () => {
      document.head.removeChild(metaRobots)
    }
  }, [])

  return (
    <>
      {/* En-tête de page */}
      <div className="bg-primary text-white py-5">
        <Container>
          <h1 className="display-4 text-center">Mentions Légales</h1>
        </Container>
      </div>

      {/* Contenu accordéon */}
      <section className="py-5">
        <Container>
          <Accordion defaultActiveKey="0">
            <Accordion.Item eventKey="0">
              <Accordion.Header>
                <i className="bi bi-person-circle me-2"></i>
                Éditeur du site
              </Accordion.Header>
              <Accordion.Body>
                <h5>John DOE</h5>
                <p>
                  <strong>Adresse :</strong> 40 Rue Laure Diebold, 69009 Lyon, France
                  <br />
                  <strong>Téléphone :</strong> +33 6 20 30 40 50
                  <br />
                  <strong>Email :</strong>{' '}
                  <a href="mailto:john.doe@example.com">john.doe@example.com</a>
                </p>
                <p>
                  <strong>Statut :</strong> Étudiant en formation de développeur web
                  <br />
                  <strong>Établissement de formation :</strong> CEF (Centre Européen de Formation)
                </p>
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
              <Accordion.Header>
                <i className="bi bi-server me-2"></i>
                Hébergeur du site
              </Accordion.Header>
              <Accordion.Body>
                <h5>Netlify, Inc.</h5>
                <p>
                  <strong>Adresse :</strong> 2325 3rd Street, Suite 296, San Francisco, California 94107, USA
                  <br />
                  <strong>Site web :</strong>{' '}
                  <a
                    href="https://www.netlify.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.netlify.com
                  </a>
                </p>
                <p>
                  Netlify est une plateforme d'hébergement et de déploiement pour les applications web modernes.
                </p>
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2">
              <Accordion.Header>
                <i className="bi bi-award me-2"></i>
                Crédits
              </Accordion.Header>
              <Accordion.Body>
                <h5>Images</h5>
                <p>
                  Les images utilisées sur ce site sont des photos libres de droits provenant de :
                </p>
                <ul>
                  <li>
                    <a
                      href="https://pixabay.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Pixabay
                    </a>{' '}
                    - Banque d'images gratuites
                  </li>
                  <li>
                    <a
                      href="https://unsplash.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Unsplash
                    </a>{' '}
                    - Photos haute résolution gratuites
                  </li>
                </ul>

                <h5 className="mt-4">Icônes</h5>
                <p>
                  Les icônes utilisées proviennent de :
                </p>
                <ul>
                  <li>
                    <a
                      href="https://icons.getbootstrap.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Bootstrap Icons
                    </a>{' '}
                    - Bibliothèque d'icônes open source
                  </li>
                  <li>
                    <a
                      href="https://www.flaticon.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Flaticon
                    </a>{' '}
                    - Favicon
                  </li>
                </ul>

                <h5 className="mt-4">Technologies</h5>
                <ul>
                  <li>
                    <a
                      href="https://react.dev"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      React
                    </a>{' '}
                    - Bibliothèque JavaScript
                  </li>
                  <li>
                    <a
                      href="https://getbootstrap.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Bootstrap
                    </a>{' '}
                    - Framework CSS
                  </li>
                  <li>
                    <a
                      href="https://fonts.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Fonts
                    </a>{' '}
                    - Police Nunito Sans
                  </li>
                </ul>
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="3">
              <Accordion.Header>
                <i className="bi bi-shield-check me-2"></i>
                Propriété intellectuelle
              </Accordion.Header>
              <Accordion.Body>
                <p>
                  L'ensemble du contenu de ce site (textes, images, vidéos, etc.) est la propriété
                  de John DOE, sauf mention contraire.
                </p>
                <p>
                  Toute reproduction, distribution, modification ou utilisation du contenu sans
                  autorisation préalable est strictement interdite.
                </p>
                <p>
                  Ce site a été développé dans le cadre d'un projet pédagogique au CEF
                  (Centre Européen de Formation).
                </p>
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="4">
              <Accordion.Header>
                <i className="bi bi-lock me-2"></i>
                Protection des données
              </Accordion.Header>
              <Accordion.Body>
                <p>
                  Conformément à la loi « Informatique et Libertés » du 6 janvier 1978 modifiée
                  et au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un
                  droit d'accès, de rectification et de suppression des données vous concernant.
                </p>
                <p>
                  Les informations recueillies via le formulaire de contact sont destinées
                  uniquement à John DOE et ne seront en aucun cas transmises à des tiers.
                </p>
                <p>
                  Pour exercer vos droits, vous pouvez nous contacter à l'adresse suivante :{' '}
                  <a href="mailto:john.doe@example.com">john.doe@example.com</a>
                </p>
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="5">
              <Accordion.Header>
                <i className="bi bi-cookie me-2"></i>
                Cookies
              </Accordion.Header>
              <Accordion.Body>
                <p>
                  Ce site n'utilise pas de cookies de tracking ou de publicité. Seuls des cookies
                  techniques nécessaires au bon fonctionnement du site peuvent être utilisés.
                </p>
                <p>
                  Vous pouvez à tout moment désactiver les cookies depuis les paramètres de votre
                  navigateur.
                </p>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Container>
      </section>
    </>
  )
}

export default LegalNotice

