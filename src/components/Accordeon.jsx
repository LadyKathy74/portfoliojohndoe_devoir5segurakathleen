import React from "react";
import Accordion from "react-bootstrap/Accordion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";

function FlushExample() {
  return (
    <div
      style={{
        border: "3px solid #dee2e6", // Contour gris clair
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)", // Ombre subtile
        padding: "0px",
        backgroundColor: "#fff",
      }}
    >
      <Accordion defaultActiveKey="0" flush>
        {/* Volet 1 : Éditeur du site */}
        <Accordion.Item eventKey="0">
          <Accordion.Header>Éditeur du site</Accordion.Header>
          <Accordion.Body>
            <h5 className="mb-3">John Doe</h5>

            <p>
              <FontAwesomeIcon
                icon={faMapMarkerAlt}
                className="me-2 text-primary"
              />
              40 rue Laure Diebold, 69009 Lyon, France
            </p>

            <p>
              <FontAwesomeIcon icon={faPhone} className="me-2 text-primary" />
              06 10 20 30 40
            </p>

            <p>
              <FontAwesomeIcon
                icon={faEnvelope}
                className="me-2 text-primary"
              />
              john.doe@gmail.com
            </p>
          </Accordion.Body>
        </Accordion.Item>

        {/* Volet 2 : Développement Web */}
        <Accordion.Item eventKey="1">
          <Accordion.Header>Hébergeur</Accordion.Header>
          <Accordion.Body>
            <h5 className="mb-3">alwaysdata</h5>

            <p>
              <FontAwesomeIcon
                icon={faMapMarkerAlt}
                className="me-2 text-primary"
              />
              91 rue du Faubourg Saint-Honoré, 75008 Paris
            </p>

            <p>
              <FontAwesomeIcon icon={faGlobe} className="me-2 text-primary" />
              <a
                href="https://www.alwaysdata.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-decoration-none"
              >
                www.alwaysdata.com
              </a>
            </p>
          </Accordion.Body>
        </Accordion.Item>

        {/* Volet 3 : Référencement (SEO) */}
        <Accordion.Item eventKey="2">
          <Accordion.Header>Crédits </Accordion.Header>
          <Accordion.Body>
            <p>
              Ce site a été réalisé par John Doe, étudiant au{" "}
              <span style={{ color: "#0d6efd", textDecoration: "underline" }}>
                Centre Européen de formation.
              </span>
            </p>
            <p>
              <em>
                Les images utilisées sur ce site sont libres de droits et ont
                été obtenues sur le site{" "}
                <span style={{ color: "#0d6efd", textDecoration: "underline" }}>
                  Pixabay
                </span>
                .
              </em>
            </p>
            <p>
              <em>
                La favicon de ce site a été fournie par{" "}
                <a
                  href="https://www.flaticon.com/de/kostenlose-icons/john-doe"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#0d6efd",
                    textDecoration: "underline",
                    fontStyle: "italic",
                  }}
                >
                  John Doe Icons erstellt von Freepik-Favicon
                </a>
                .
              </em>
            </p>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}

export default FlushExample;
