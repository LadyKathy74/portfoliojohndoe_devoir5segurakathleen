import React from "react";
import { Container } from "react-bootstrap";
import Accordeon from "../components/Accordeon"; // Assure-toi que le chemin est correct

const MentionsLegales = () => {
  return (
    <Container className="my-5">
      {/* Titre */}
      <h1 className="text-center mb-3">Mentions Légales</h1>

      {/* Ligne bleue */}
      <div
        style={{
          height: "4px",
          backgroundColor: "#0d6efd",
          width: "80px",
          margin: "0 auto 30px",
        }}
      ></div>

      {/* Paragraphe de présentation */}
      <p className="text-muted text-center mb-5">
        Cette page regroupe les informations légales concernant l'utilisation de
        ce site. Elle vise à garantir la transparence et à informer les
        utilisateurs de leurs droits et responsabilités.
      </p>

      {/* Accordéon */}
      <Accordeon />
    </Container>
  );
};

export default MentionsLegales;
