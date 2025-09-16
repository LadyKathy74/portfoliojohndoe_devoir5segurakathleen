import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: "#343a40",
      color: "#ffffff",
      padding: "2rem 0",
      fontFamily: "'Nunito Sans', sans-serif",
      fontSize: "0.9rem",
    },
    heading: {
      textTransform: "uppercase",
      fontWeight: 600,
      marginBottom: "1rem",
      fontSize: "0.8rem",
    },
    link: {
      color: "#ffffff",
      textDecoration: "none",
      fontWeight: 600,
      display: "inline-block",
      marginBottom: "0.5rem",
      transition: "text-decoration 0.3s ease",
    },
    icon: {
      color: "#6c757d",
      marginRight: "1rem",
      transition: "color 0.3s ease",
    },
    iconContainer: {
      display: "inline-block",
      flexDirection: "row", // ← alignement horizontal
      marginTop: "1rem",
    },
  };

  return (
    <footer style={styles.footer}>
      <Container>
        <Row>
          {/* Colonne 1 : Infos perso */}
          <Col md={4}>
            <h5 style={styles.heading}>John Doe</h5>
            <p>
              40 rue Laure Diebold
              <br />
              69009 Lyon
              <br />
              john.doe@email.com
            </p>
            <div style={styles.iconContainer}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                style={styles.icon}
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                style={styles.icon}
              >
                <FaTwitter size={24} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                style={styles.icon}
              >
                <FaInstagram size={24} />
              </a>
            </div>
          </Col>

          {/* Colonne 2 : Liens utiles */}
          <Col md={4}>
            <h5 style={styles.heading}>Liens utiles</h5>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              {[
                "HOME",
                "SERVICES",
                "PORTFOLIO",
                "CONTACT",
                "MENTIONS LEGALES",
              ].map((page, i) => (
                <li key={i}>
                  <a
                    href={`/${page.toLowerCase().replace(/\s/g, "-")}`}
                    style={styles.link}
                    onMouseEnter={(e) =>
                      (e.target.style.textDecoration = "underline")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.textDecoration = "none")
                    }
                  >
                    {page}
                  </a>
                </li>
              ))}
            </ul>
          </Col>

          {/* Colonne 3 : Réalisations */}
          <Col md={4}>
            <h5 style={styles.heading}>Mes dernières réalisations</h5>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              {[
                "FRESH FOOD",
                "RESTAURANT AKIRA",
                "ESPACE BIEN-ÊTRE",
                "SEO",
                "CRÉATION D'UNE API",
                "MAQUETTE D'UN SITE WEB",
              ].map((project, i) => (
                <li key={i} style={{ marginBottom: "0.5rem", fontWeight: 600 }}>
                  {project}
                </li>
              ))}
            </ul>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
