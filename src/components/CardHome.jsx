import React from "react";
import { Container, Row, Col, Card, ProgressBar } from "react-bootstrap";
import profileImage from "../assets/john-doe-about.jpg";

function CardHome() {
  const skills = [
    { label: "HTML5", value: 90, variant: "success" },
    { label: "CSS3", value: 85, variant: "info" },
    { label: "JavaScript", value: 75, variant: "warning" },
    { label: "React", value: 60, variant: "danger" },
    { label: "Bootstrap", value: 55, variant: "primary" },
  ];

  const styles = {
    container: {
      marginTop: "3rem",
      fontFamily: "'Nunito Sans', sans-serif",
    },
    card: {
      border: "1px solid #d3d3d3",
      borderRadius: "12px",
      backgroundColor: "#ffffff",
      boxShadow: "3px 3px 6px rgba(0, 0, 0, 0.06)",
      padding: "2rem",
      marginBottom: "3rem",
    },
    cardHover: {
      backgroundColor: "#efefef",
      boxShadow: "5px 5px 10px rgba(0, 0, 0, 0.1)",
      borderColor: "#c0c0c0",
    },
    sectionTitle: {
      fontWeight: 600,
      textTransform: "uppercase",
      textAlign: "left",
      marginBottom: "1rem",
    },
    divider: {
      borderTop: "3px solid #0d6efd",
      width: "100%",
      marginBottom: "1rem",
    },
    image: {
      borderRadius: "8px",
      marginBottom: "1rem",
      width: "100%",
      height: "auto",
      objectFit: "cover",
    },
    skillBlock: {
      marginBottom: "1rem",
    },
    skillLabel: {
      fontWeight: "bold",
      textAlign: "left",
      display: "block",
      marginBottom: "0.25rem",
    },
  };

  return (
    <Container style={styles.container}>
      <Card
        style={styles.card}
        onMouseEnter={(e) =>
          Object.assign(e.currentTarget.style, styles.cardHover)
        }
        onMouseLeave={(e) => Object.assign(e.currentTarget.style, styles.card)}
      >
        <Card.Body>
          <Row>
            {/* À propos */}
            <Col xs={12} md={6}>
              <h3 style={styles.sectionTitle}>À propos</h3>
              <hr style={styles.divider} />
              <Card.Img
                variant="top"
                src={profileImage}
                alt="Photo de John Doe"
                style={styles.image}
              />
              <Card.Text style={{ textAlign: "justify" }}>
                Je suis <strong>John Doe</strong>, développeur web passionné par
                la création d'expériences numériques modernes, intuitives et
                accessibles. Diplômé en informatique avec une spécialisation en
                front-end, j'ai acquis une solide maîtrise de technologies comme{" "}
                <strong>React</strong>, <strong>JavaScript</strong>,
                <strong> HTML5</strong> et <strong>CSS3</strong>. J'aime
                concevoir des interfaces élégantes et performantes, tout en
                collaborant avec des équipes pluridisciplinaires. Ce qui me
                motive, c'est de transformer des idées en solutions concrètes
                qui ont du sens.
              </Card.Text>
            </Col>

            {/* Compétences */}
            <Col xs={12} md={6}>
              <h3 style={styles.sectionTitle}>Mes compétences</h3>
              <hr style={styles.divider} />
              {skills.map((skill, index) => (
                <div style={styles.skillBlock} key={index}>
                  <span style={styles.skillLabel}>
                    {skill.label} — {skill.value}%
                  </span>
                  <ProgressBar variant={skill.variant} now={skill.value} />
                </div>
              ))}
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default CardHome;
