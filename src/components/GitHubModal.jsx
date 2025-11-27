import React, { useState, useEffect } from 'react'
import { Modal, Button } from 'react-bootstrap'
import '../styles/GitHubModal.css'

function GitHubModal({ show, handleClose }) {
  const [githubData, setGithubData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Récupérer les données GitHub une seule fois au chargement
    fetch('https://api.github.com/users/github-john-doe')
      .then(response => response.json())
      .then(data => {
        setGithubData(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Erreur lors de la récupération des données GitHub:', error)
        setLoading(false)
      })
  }, [])

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Profil GitHub</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {loading ? (
          <div className="text-center p-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Chargement...</span>
            </div>
          </div>
        ) : githubData ? (
          <div className="github-profile">
            <div className="text-center mb-4">
              <img 
                src={githubData.avatar_url} 
                alt={githubData.name} 
                className="rounded-circle mb-3"
                width="150"
                height="150"
              />
              <h3>{githubData.name || githubData.login}</h3>
              <p className="text-muted">@{githubData.login}</p>
            </div>
            
            {githubData.bio && (
              <p className="mb-3"><strong>Bio:</strong> {githubData.bio}</p>
            )}
            
            <div className="row text-center mb-3">
              <div className="col-4">
                <h5>{githubData.public_repos}</h5>
                <small className="text-muted">Repositories</small>
              </div>
              <div className="col-4">
                <h5>{githubData.followers}</h5>
                <small className="text-muted">Followers</small>
              </div>
              <div className="col-4">
                <h5>{githubData.following}</h5>
                <small className="text-muted">Following</small>
              </div>
            </div>

            {githubData.location && (
              <p><i className="bi bi-geo-alt"></i> {githubData.location}</p>
            )}
            
            {githubData.blog && (
              <p><i className="bi bi-link-45deg"></i> <a href={githubData.blog} target="_blank" rel="noopener noreferrer">{githubData.blog}</a></p>
            )}
            
            <div className="text-center mt-3">
              <a 
                href={githubData.html_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-dark"
              >
                <i className="bi bi-github me-2"></i>
                Voir le profil GitHub
              </a>
            </div>
          </div>
        ) : (
          <p className="text-center">Impossible de charger les données GitHub.</p>
        )}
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

