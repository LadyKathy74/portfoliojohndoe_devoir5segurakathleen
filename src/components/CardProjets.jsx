import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

// Importation directe des images
import freshFood from "../assets/fresh-food.jpg";
import restaurantJaponais from "../assets/restaurant-japonais.jpg";
import espaceBienEtre from "../assets/espace-bien-etre.jpg";
import seo from "../assets/seo.jpg";
import code from "../assets/coder.jpg";
import screens from "../assets/screens.jpg";

function CardProjets() {
  const cardsData = [
    {
      title: "Fresh Food",
      text: "Site de vente en ligne de produits frais.",
      img: freshFood,
      updated: "Site réalisé avec PHP et MySQL",
    },
    {
      title: "Restaurant Akira",
      text: "Site de restaurant japonais.",
      img: restaurantJaponais,
      updated: "Site réalisé avec WordPress",
    },
    {
      title: "Espace Bien-être",
      text: "Site de détente et de bien-être.",
      img: espaceBienEtre,
      updated: "Site réalisé avec Laravel",
    },
    {
      title: "SEO",
      text: "Amélioration du référencement d'un site e-commerce.",
      img: seo,
      updated: "Utilisation d'outils SEO",
    },
    {
      title: "Création d'une API",
      text: "API RESTful publique pour développeurs.",
      img: code,
      updated: "Développée avec PHP Symfony",
    },
    {
      title: "Maquette Web",
      text: "Prototype interactif d’un site web.",
      img: screens,
      updated: "Réalisé avec Figma",
    },
  ];

  return (
    <Row xs={1} sm={2} md={3} className="g-4">
      {cardsData.map((card, index) => (
        <Col key={index} className="d-flex">
          <Card
            style={{
              flex: 1,
              height: "100%",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            <Card.Img variant="top" src={card.img} alt={card.title} />
            <Card.Body>
              <Card.Title>{card.title}</Card.Title>
              <Card.Text>{card.text}</Card.Text>
              <Button variant="primary">Voir plus</Button>
            </Card.Body>
            <Card.Footer>
              <small className="text-muted">{card.updated}</small>
            </Card.Footer>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default CardProjets;
