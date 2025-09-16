import React from "react";
import { Navbar, Nav, Container, Image } from "react-bootstrap";
import { NavLink, useLocation } from "react-router-dom";
import profileLogo from "../assets/anonym2.png";

function Navig() {
  const location = useLocation();

  const styles = {
    navbar: {
      backgroundColor: "#343a40", // Bootstrap $gray-800
      fontFamily: "'Nunito Sans', sans-serif",
    },
    brandText: {
      fontWeight: 600,
      color: "#ffffff",
      textTransform: "uppercase",
    },
    navLink: {
      textDecoration: "none",
      color: "#ffffff",
      textTransform: "uppercase",
      transition: "color 0.3s ease, text-decoration 0.3s ease",
      marginLeft: "1rem",
      fontWeight: 400,
    },
    activeLink: {
      fontWeight: 600,
      textDecoration: "underline",
      color: "#0d6efd", // Couleur primaire Bootstrap pour lien actif
    },
    image: {
      width: 40,
      height: 40,
      marginRight: "0.5rem",
    },
    toggle: {
      filter: "invert(100%)", // Icône hamburger blanche
    },
  };

  const links = [
    { path: "/", label: "HOME", exact: true },
    { path: "/services", label: "SERVICES" },
    { path: "/portfolio", label: "PORTFOLIO" },
    { path: "/mentionslegales", label: "MENTIONS LEGALES" },
    { path: "/contact", label: "CONTACT" },
  ];

  return (
    <Navbar expand="lg" style={styles.navbar} sticky="top">
      <Container>
        {/* Logo + Nom */}
        <Navbar.Brand as={NavLink} to="/" className="d-flex align-items-center">
          <Image
            src={profileLogo}
            roundedCircle
            alt="Logo John Doe"
            style={styles.image}
          />
          <span style={styles.brandText}>John Doe</span>
        </Navbar.Brand>

        {/* Menu hamburger */}
        <Navbar.Toggle aria-controls="navbar-nav" style={styles.toggle} />

        {/* Liens de navigation */}
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            {links.map((link, index) => {
              const isActive = location.pathname === link.path;
              return (
                <NavLink
                  key={index}
                  to={link.path}
                  style={isActive ? styles.activeLink : styles.navLink}
                  end={link.exact}
                >
                  {link.label}
                </NavLink>
              );
            })}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navig;
