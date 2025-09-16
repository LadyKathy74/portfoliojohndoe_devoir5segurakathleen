import React from "react";
import CardProjets from "../components/CardProjets";

function Portfolio() {
  const styles = {
    container: {
      padding: "2rem",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      textAlign: "center",
      marginBottom: "1rem",
      fontSize: "2.5rem",
      fontWeight: "bold",
    },
    paragraph: {
      textAlign: "center",
      maxWidth: "700px",
      margin: "0 auto",
      fontSize: "1.1rem",
      color: "#555",
    },
    blueLine: {
      width: "120px",
      height: "4px",
      backgroundColor: "#007bff",
      margin: "1.5rem auto",
      borderRadius: "2px",
    },
    cardSection: {
      marginTop: "2rem",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Portfolio</h1>

      <p style={styles.paragraph}>
        Découvrez une sélection de mes projets récents, illustrant mes
        compétences en développement web, design d’interface et créativité
        technique. Chaque carte représente une étape de mon parcours.
      </p>

      <div style={styles.blueLine} />

      <div style={styles.cardSection}>
        <CardProjets />
      </div>
    </div>
  );
}

export default Portfolio;
