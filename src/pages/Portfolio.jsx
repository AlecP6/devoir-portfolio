import { Container, Row, Col, Card, Button } from 'react-bootstrap'

function Portfolio() {
  const projects = [
    {
      title: 'Fresh Food',
      image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1000',
      description:
        'Site de vente en ligne de produits frais et bio. Développé avec React et une API REST pour la gestion des commandes.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      link: '#',
    },
    {
      title: 'Restaurant Akira',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000',
      description:
        'Site vitrine pour un restaurant japonais avec système de réservation en ligne et menu interactif.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: '#',
    },
    {
      title: 'Espace bien-être',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000',
      description:
        'Plateforme de réservation pour un centre de bien-être proposant massages, soins et yoga.',
      technologies: ['React', 'Bootstrap', 'Firebase'],
      link: '#',
    },
    {
      title: 'Portfolio Photographe',
      image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?q=80&w=1000',
      description:
        'Site portfolio pour un photographe professionnel avec galerie d\'images et système de contact.',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      link: '#',
    },
    {
      title: 'Application Météo',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1000',
      description:
        'Application web de prévisions météorologiques utilisant une API externe pour obtenir les données en temps réel.',
      technologies: ['React', 'API REST', 'Bootstrap'],
      link: '#',
    },
    {
      title: 'Site E-commerce',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1000',
      description:
        'Boutique en ligne complète avec panier, paiement sécurisé et gestion des stocks en temps réel.',
      technologies: ['React', 'Node.js', 'Stripe', 'PostgreSQL'],
      link: '#',
    },
  ]

  return (
    <>
      {/* En-tête de page */}
      <div className="bg-primary text-white py-5">
        <Container>
          <h1 className="display-4 text-center">Mon Portfolio</h1>
          <p className="lead text-center">
            Découvrez mes dernières réalisations et projets
          </p>
        </Container>
      </div>

      {/* Grille de projets */}
      <section className="py-5">
        <Container>
          <Row className="g-4">
            {projects.map((project, index) => (
              <Col key={index} md={6} lg={4}>
                <Card className="h-100 border-0 shadow-sm">
                  <Card.Img
                    variant="top"
                    src={project.image}
                    alt={project.title}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="h4">{project.title}</Card.Title>
                    <Card.Text className="flex-grow-1">{project.description}</Card.Text>
                    <div className="mb-3">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="badge bg-secondary me-1 mb-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Button variant="primary" href={project.link}>
                      Voir le projet
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Call to action */}
      <section className="py-5 bg-light">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h2 className="mb-4">Vous avez un projet en tête ?</h2>
              <p className="lead mb-4">
                N'hésitez pas à me contacter pour discuter de votre projet. Je serai ravi de
                vous accompagner dans sa réalisation.
              </p>
              <Button variant="primary" size="lg" href="/contact">
                Me contacter
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Portfolio

