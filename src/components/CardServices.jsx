import React from "react";
import { Card, Row, Col, Container } from "react-bootstrap";
import icon1 from "../assets/brush.svg";
import icon2 from "../assets/code-slash.svg";
import icon3 from "../assets/search.svg";

const cardsData = [
  {
    title: "UX Design",
    text: "Un bon UX Design peut transformer une application complexe en une expérience fluide, réduire les taux d'abandon, augmenter la satisfaction client et renforcer la fidélité. C'est un levier stratégique autant qu'un atout créatif.",
    icon: icon1,
  },
  {
    title: "Développement web",
    text: "Le développement web est un domaine dynamique, où les technologies évoluent rapidement. Un bon développeur est curieux, rigoureux et toujours prêt à apprendre. Il ne se contente pas de coder : il résout des problèmes, améliore des expériences, et donne vie aux idées.",
    icon: icon2,
  },
  {
    title: "Référencement",
    text: "Le référencement naturel, ou SEO (Search Engine Optimization), regroupe l'ensemble des techniques visant à améliorer la visibilité d'un site web sur les moteurs de recherche comme Google. L'objectif est simple : apparaître dans les premiers résultats lorsqu'un utilisateur effectue une recherche liée à ton activité.",
    icon: icon3,
  },
];

const CardServices = () => {
  return (
    <Container className="my-4">
      <Row className="g-4 justify-content-center">
        {cardsData.map((card, idx) => (
          <Col key={idx} xs={12} md={4}>
            <Card className="h-100 text-center shadow-sm">
              <Card.Body>
                <div className="mb-3">
                  <img
                    src={card.icon}
                    alt={`Icone ${idx + 1}`}
                    style={{
                      width: "40px",
                      height: "40px",
                      filter:
                        "invert(34%) sepia(98%) saturate(747%) hue-rotate(190deg) brightness(95%) contrast(90%)",
                    }}
                  />
                </div>
                <Card.Title style={{ fontWeight: "bold" }}>
                  {card.title}
                </Card.Title>
                <Card.Text>{card.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default CardServices;
