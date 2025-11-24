import { useState, useEffect } from 'react'
import { Modal, Button, Spinner } from 'react-bootstrap'

function GitHubModal({ show, handleClose }) {
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Récupérer les données une seule fois au chargement du composant
    const fetchGitHubData = async () => {
      try {
        const response = await fetch('https://api.github.com/users/github-john-doe')
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des données')
        }
        const data = await response.json()
        setUserData(data)
        setLoading(false)
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }

    if (show && !userData && !error) {
      fetchGitHubData()
    }
  }, [show, userData, error])

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Profil GitHub</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Chargement...</span>
            </Spinner>
          </div>
        ) : error ? (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        ) : userData ? (
          <div className="row">
            <div className="col-md-4 text-center mb-3">
              <img
                src={userData.avatar_url}
                alt={userData.name || userData.login}
                className="img-fluid rounded-circle"
                style={{ maxWidth: '200px' }}
              />
            </div>
            <div className="col-md-8">
              <h4>{userData.name || userData.login}</h4>
              {userData.bio && <p className="text-muted">{userData.bio}</p>}
              <ul className="list-unstyled">
                <li className="mb-2">
                  <i className="bi bi-github me-2"></i>
                  <strong>Username:</strong> {userData.login}
                </li>
                {userData.location && (
                  <li className="mb-2">
                    <i className="bi bi-geo-alt-fill me-2"></i>
                    <strong>Localisation:</strong> {userData.location}
                  </li>
                )}
                {userData.company && (
                  <li className="mb-2">
                    <i className="bi bi-building me-2"></i>
                    <strong>Entreprise:</strong> {userData.company}
                  </li>
                )}
                {userData.blog && (
                  <li className="mb-2">
                    <i className="bi bi-link-45deg me-2"></i>
                    <strong>Site web:</strong>{' '}
                    <a href={userData.blog} target="_blank" rel="noopener noreferrer">
                      {userData.blog}
                    </a>
                  </li>
                )}
                <li className="mb-2">
                  <i className="bi bi-folder me-2"></i>
                  <strong>Dépôts publics:</strong> {userData.public_repos}
                </li>
                <li className="mb-2">
                  <i className="bi bi-people-fill me-2"></i>
                  <strong>Abonnés:</strong> {userData.followers} | <strong>Abonnements:</strong> {userData.following}
                </li>
                <li className="mb-2">
                  <i className="bi bi-calendar3 me-2"></i>
                  <strong>Membre depuis:</strong> {new Date(userData.created_at).toLocaleDateString('fr-FR')}
                </li>
              </ul>
              <a
                href={userData.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-3"
              >
                <i className="bi bi-github me-2"></i>
                Voir le profil GitHub
              </a>
            </div>
          </div>
        ) : null}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Fermer
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default GitHubModal

