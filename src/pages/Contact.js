import React from "react";
import { Container } from "react-bootstrap";
import CardContact from "../components/CardContact"; // adapte le chemin si besoin

const Contact = () => {
  return (
    <Container className="my-5">
      {/* Titre */}
      <h1 className="text-center mb-3">Contact</h1>

      {/* Paragraphe d’introduction */}
      <p className="text-muted text-center mb-4">
        Vous souhaitez collaborer avec John Doe ou simplement en savoir plus sur
        ses services ? N'hésitez pas à le contacter via le formulaire ci-dessous
        ou directement par ses coordonnées.
      </p>

      {/* Ligne bleue */}
      <div
        style={{
          height: "4px",
          backgroundColor: "#0d6efd",
          width: "60%",
          margin: "0 auto ",
        }}
      ></div>

      {/* Carte de contact */}
      <CardContact />
    </Container>
  );
};

export default Contact;
