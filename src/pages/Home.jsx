import { useState } from 'react'
import { Container, Row, Col, Button, ProgressBar } from 'react-bootstrap'
import GitHubModal from '../components/GitHubModal'

function Home() {
  const [showModal, setShowModal] = useState(false)

  const handleClose = () => setShowModal(false)
  const handleShow = () => setShowModal(true)

  const skills = [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 80 },
    { name: 'Bootstrap', level: 90 },
    { name: 'PHP', level: 75 },
    { name: 'Node.js', level: 70 },
  ]

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072')`,
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="display-3 fw-bold mb-3">Bonjour, je suis John DOE</h1>
          <h2 className="h4 mb-4">Développeur Web Full Stack</h2>
          <Button variant="primary" size="lg" onClick={handleShow}>
            En savoir plus
          </Button>
        </div>
      </div>

      {/* À propos */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000"
                alt="John DOE"
                className="profile-img fade-in"
              />
            </Col>
            <Col md={6}>
              <h2 className="mb-4">À propos de moi</h2>
              <p>
                Passionné par le développement web, je suis actuellement en formation au CEF
                (Centre Européen de Formation) pour devenir développeur web full stack.
              </p>
              <p>
                Je maîtrise les technologies front-end (HTML, CSS, JavaScript, React) et back-end
                (PHP, Node.js, bases de données). Mon objectif est de créer des applications web
                modernes, performantes et accessibles.
              </p>
              <p>
                Je recherche actuellement une alternance pour mettre en pratique mes compétences
                et continuer à apprendre dans un environnement professionnel stimulant.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Compétences */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5">Mes compétences</h2>
          <Row>
            <Col lg={8} className="mx-auto">
              {skills.map((skill, index) => (
                <div key={index} className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="fw-bold">{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <ProgressBar
                    now={skill.level}
                    variant="primary"
                    animated
                    striped
                  />
                </div>
              ))}
            </Col>
          </Row>
        </Container>
      </section>

      {/* Modale GitHub */}
      <GitHubModal show={showModal} handleClose={handleClose} />
    </>
  )
}

export default Home

