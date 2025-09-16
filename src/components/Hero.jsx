import React, { useState, useRef, useEffect } from "react";
import heroBg from "../assets/hero-bg.jpg";
import ModalGithub from "./ModalGithub"; // ✅ Corrigé ici

export default function HeroCombined() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const closeBtnRef = useRef(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    if (isModalOpen && closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
  }, [isModalOpen]);

  return (
    <header style={{ paddingLeft: 0, fontFamily: "'Nunito Sans', sans-serif" }}>
      <section
        className="p-5 text-center bg-image"
        style={{
          backgroundImage: `url(${heroBg})`,
          minHeight: "100vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className="mask"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            height: "100%",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: "10px",
            paddingBottom: "30px",
          }}
        >
          <div
            className="text-center"
            style={{
              fontFamily: "'Nunito Sans', sans-serif",
              textAlign: "center",
              color: "white",
              textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
            }}
          >
            <h1 className="mb-3">Bienvenue chez John Doe</h1>
            <h2 className="mb-4">Développeur web full stack</h2>
            <button
              className="btn btn-lg"
              onClick={openModal}
              aria-label="En savoir plus"
              style={{
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "1rem",
                padding: "0.75rem 1.5rem",
                fontSize: "1.1rem",
                cursor: "pointer",
                transition: "background-color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#c82333")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#dc3545")}
            >
              En savoir plus
            </button>
          </div>
        </div>
      </section>

      <ModalGithub
        isOpen={isModalOpen}
        onClose={closeModal}
        closeBtnRef={closeBtnRef}
      />
    </header>
  );
}
