import React from "react";
import { Container, Image } from "react-bootstrap";
import CardServices from "../components/CardServices";
import banner from "../assets/banner.jpg";

const Services = () => {
  return (
    <>
      {/* Bannière */}
      <Container fluid className="p-0">
        <Image
          src={banner}
          alt="Bannière"
          className="img-fluid w-100"
          style={{ maxHeight: "300px", objectFit: "cover" }}
        />
      </Container>

      {/* Contenu principal */}
      <Container className="my-5">
        <h1 className="text-center mb-3">Nos Services</h1>

        <div
          style={{
            height: "4px",
            backgroundColor: "#0d6efd",
            width: "80px",
            margin: "0 auto 30px",
          }}
        ></div>

        <p className="text-muted text-center mb-5">
          Découvrez nos prestations pensées pour répondre à vos besoins en
          design, développement web et stratégie digitale. Chaque service est
          conçu pour vous accompagner vers le succès.
        </p>

        <CardServices />
      </Container>
    </>
  );
};

export default Services;
