import { useState } from 'react'
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const [validated, setValidated] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget

    if (form.checkValidity() === false) {
      e.stopPropagation()
      setValidated(true)
    } else {
      // Ici, vous pouvez ajouter la logique d'envoi du formulaire
      console.log('Formulaire soumis:', formData)
      setShowSuccess(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      })
      setValidated(false)

      // Masquer le message de succès après 5 secondes
      setTimeout(() => {
        setShowSuccess(false)
      }, 5000)
    }
  }

  return (
    <>
      {/* En-tête de page */}
      <div className="bg-primary text-white py-5">
        <Container>
          <h1 className="display-4 text-center">Me Contacter</h1>
          <p className="lead text-center">
            N'hésitez pas à me contacter pour toute demande d'information
          </p>
        </Container>
      </div>

      {/* Formulaire et coordonnées */}
      <section className="py-5">
        <Container>
          <Row>
            {/* Formulaire de contact */}
            <Col lg={6} className="mb-4 mb-lg-0">
              <h2 className="mb-4">Formulaire de contact</h2>
              {showSuccess && (
                <Alert variant="success" dismissible onClose={() => setShowSuccess(false)}>
                  <i className="bi bi-check-circle-fill me-2"></i>
                  Votre message a été envoyé avec succès !
                </Alert>
              )}
              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="name">
                  <Form.Label>Nom complet *</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                  />
                  <Form.Control.Feedback type="invalid">
                    Veuillez entrer votre nom.
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Adresse email *</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre.email@exemple.com"
                  />
                  <Form.Control.Feedback type="invalid">
                    Veuillez entrer une adresse email valide.
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="phone">
                  <Form.Label>Numéro de téléphone *</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="06 12 34 56 78"
                  />
                  <Form.Control.Feedback type="invalid">
                    Veuillez entrer votre numéro de téléphone.
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="subject">
                  <Form.Label>Sujet *</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Objet de votre message"
                  />
                  <Form.Control.Feedback type="invalid">
                    Veuillez entrer un sujet.
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3" controlId="message">
                  <Form.Label>Message *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Votre message"
                  />
                  <Form.Control.Feedback type="invalid">
                    Veuillez entrer votre message.
                  </Form.Control.Feedback>
                </Form.Group>

                <Button variant="primary" type="submit" size="lg">
                  <i className="bi bi-send me-2"></i>
                  Envoyer
                </Button>
              </Form>
            </Col>

            {/* Coordonnées */}
            <Col lg={6}>
              <h2 className="mb-4">Mes coordonnées</h2>
              <div className="mb-4">
                <h5>
                  <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                  Adresse
                </h5>
                <p className="ms-4">40 Rue Laure Diebold, 69009 Lyon, France</p>
              </div>

              <div className="mb-4">
                <h5>
                  <i className="bi bi-telephone-fill text-primary me-2"></i>
                  Téléphone
                </h5>
                <p className="ms-4">
                  <a href="tel:+33620304050" className="text-decoration-none">
                    +33 6 20 30 40 50
                  </a>
                </p>
              </div>

              <div className="mb-4">
                <h5>
                  <i className="bi bi-envelope-fill text-primary me-2"></i>
                  Email
                </h5>
                <p className="ms-4">
                  <a href="mailto:john.doe@example.com" className="text-decoration-none">
                    john.doe@example.com
                  </a>
                </p>
              </div>

              {/* Google Map */}
              <div className="map-container mt-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.626965754607!2d4.796403976583826!3d45.778381671078976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb65edac5b3f%3A0xe01c47049cb2e2b9!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                  width="100%"
                  height="300"
                  style={{ border: 0, borderRadius: '10px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation de John DOE"
                ></iframe>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Contact

