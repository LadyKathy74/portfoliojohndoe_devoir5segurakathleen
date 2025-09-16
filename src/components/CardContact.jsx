// CardContact.jsx
import React, { useState } from "react";
import {
  Form,
  Button,
  FloatingLabel,
  Card,
  Row,
  Col,
  Container,
} from "react-bootstrap";
import {
  FaUser,
  FaHome,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function CardContact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    comments: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Nom requis";
    if (!formData.email.trim()) newErrors.email = "Email requis";
    if (!formData.phone.trim()) newErrors.phone = "Numéro requis";
    if (!formData.subject.trim()) newErrors.subject = "Sujet requis";
    if (!formData.comments.trim()) newErrors.comments = "Commentaire requis";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      console.log("Formulaire soumis :", formData);
      // Intégration API ou logique d'envoi ici
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <Container style={{ marginTop: "2rem" }}>
      <Card style={{ padding: "2rem" }}>
        <Row>
          {/* Colonne 1 : Formulaire */}
          <Col xs={12} md={6}>
            <h4 className="text-center mb-2">Formulaire de contact</h4>
            <hr style={{ borderTop: "2px solid #f8f9fa" }} />

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="name">
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  isInvalid={!!errors.name}
                  placeholder="Votre nom"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  isInvalid={!!errors.email}
                  placeholder="Votre adresse email"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="phone">
                <Form.Control
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  isInvalid={!!errors.phone}
                  placeholder="Votre numéro de téléphone"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.phone}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3" controlId="subject">
                <Form.Control
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  isInvalid={!!errors.subject}
                  placeholder="Sujet"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.subject}
                </Form.Control.Feedback>
              </Form.Group>

              <FloatingLabel controlId="comments" label="" className="mb-3">
                <Form.Control
                  as="textarea"
                  name="comments"
                  placeholder="Écrire votre message"
                  style={{ height: "120px" }}
                  value={formData.comments}
                  onChange={handleChange}
                  isInvalid={!!errors.comments}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.comments}
                </Form.Control.Feedback>
              </FloatingLabel>

              <div className="d-grid">
                <Button type="submit">Envoyer</Button>
              </div>
            </Form>
          </Col>

          {/* Colonne 2 : Coordonnées */}
          <Col xs={12} md={6}>
            <h4 className="text-center mb-2">Mes Coordonnées</h4>
            <hr style={{ borderTop: "2px solid #007bff" }} />

            <div className="mt-3">
              <h5>
                <FaUser className="me-2" />
                John Doe
              </h5>
              <p>
                <FaHome className="me-2" />
                40 rue Laure Diebold
              </p>
              <p>
                <FaMapMarkerAlt className="me-2" />
                69009 Lyon, France
              </p>
              <p>
                <FaPhoneAlt className="me-2" />
                06 10 20 30 40
              </p>
              <p>
                <FaEnvelope className="me-2" />
                john.doe@gmail.com
              </p>
            </div>

            <div className="mt-4">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=40+rue+Laure+Diebold,+69009+Lyon,+France&output=embed"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}

export default CardContact;
