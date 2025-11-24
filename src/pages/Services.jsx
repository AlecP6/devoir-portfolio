import { Container, Row, Col, Card } from 'react-bootstrap'

function Services() {
  const services = [
    {
      icon: 'bi-brush',
      title: 'UX Design',
      description:
        "L'UX Design est une discipline qui consiste à concevoir des produits (sites web, applications mobiles, logiciels) en plaçant l'utilisateur au centre des préoccupations. L'objectif est de rendre l'expérience utilisateur la plus fluide et agréable possible.",
    },
    {
      icon: 'bi-code-slash',
      title: 'Développement Web',
      description:
        'Le développement web consiste à créer des sites internet et des applications web. Cela inclut la conception, le développement front-end et back-end, ainsi que la maintenance et l\'optimisation des performances.',
    },
    {
      icon: 'bi-bar-chart-line',
      title: 'Référencement (SEO)',
      description:
        "Le référencement naturel (SEO) est l'ensemble des techniques qui permettent d'améliorer la visibilité d'un site web dans les résultats des moteurs de recherche. Un bon référencement augmente le trafic organique et la notoriété en ligne.",
    },
  ]

  return (
    <>
      {/* En-tête de page */}
      <div className="bg-primary text-white py-5">
        <Container>
          <h1 className="display-4 text-center">Mes Services</h1>
          <p className="lead text-center">
            Découvrez les services que je propose pour donner vie à vos projets
          </p>
        </Container>
      </div>

      {/* Grille de services */}
      <section className="py-5">
        <Container>
          <Row className="g-4">
            {services.map((service, index) => (
              <Col key={index} md={4}>
                <Card className="h-100 text-center border-0 shadow-sm">
                  <Card.Body className="d-flex flex-column">
                    <div className="mb-3">
                      <i
                        className={`${service.icon} text-primary`}
                        style={{ fontSize: '4rem' }}
                      ></i>
                    </div>
                    <Card.Title className="h4 mb-3">{service.title}</Card.Title>
                    <Card.Text className="flex-grow-1">{service.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Section complémentaire */}
      <section className="py-5 bg-light">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h2 className="mb-4">Une approche personnalisée</h2>
              <p className="lead">
                Chaque projet est unique et mérite une attention particulière. Je m'engage à
                comprendre vos besoins et vos objectifs pour vous proposer des solutions sur mesure,
                adaptées à votre budget et à vos délais.
              </p>
              <p>
                Que vous soyez une entreprise, une association ou un particulier, je serai ravi
                de collaborer avec vous pour concrétiser vos idées et développer votre présence
                en ligne.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Services

