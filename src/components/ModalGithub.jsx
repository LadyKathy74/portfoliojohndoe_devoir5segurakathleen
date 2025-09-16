import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faBook,
  faUsers,
  faUserPlus,
  
} from "@fortawesome/free-solid-svg-icons";

const ModalGithub = ({ isOpen, onClose, closeBtnRef }) => {
  const user = {
    login: "github-john-doe",
    avatar_url: "https://avatars.githubusercontent.com/u/19842736?v=4",
    html_url: "https://github.com/github-john-doe",
    name: "John Doe",
    bio: "As we all know, John Doe's identity is unknown.\nI just wanted to contribute without being known.",
    public_repos: 1,
    followers: 16,
    following: 0,
    created_at: "2016-06-09T17:14:00Z",
    updated_at: "2023-11-23T19:48:23Z",
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={styles.overlay}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profileTitle"
    >
      <div style={styles.modal}>
        <div style={styles.header}>
          <h5 style={styles.modalTitle}>Mon profil Github</h5>
          <div style={styles.separator}></div>
        </div>

        <div style={styles.content}>
          <div style={styles.column}>
            <img src={user.avatar_url} alt={user.name} style={styles.avatar} />
          </div>
          <div style={styles.column}>
            <h2 id="profileTitle" style={styles.title}>
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.nameLink}
              >
                {user.name}
              </a>
            </h2>
            <p style={styles.bio}>{user.bio}</p>
            <p style={styles.infoItem}>
              <FontAwesomeIcon icon={faUser} style={styles.icon} />
              <strong>Nom d'utilisateur :</strong> {user.login}
            </p>
            <p style={styles.infoItem}>
              <FontAwesomeIcon icon={faBook} style={styles.icon} />
              <strong>Repos publics :</strong> {user.public_repos}
            </p>
            <p style={styles.infoItem}>
              <FontAwesomeIcon icon={faUsers} style={styles.icon} />
              <strong>Followers :</strong> {user.followers}
            </p>
            <p style={styles.infoItem}>
              <FontAwesomeIcon icon={faUserPlus} style={styles.icon} />
              <strong>Following :</strong> {user.following}
            </p>
          </div>
        </div>

        <div style={styles.footer}>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            style={styles.closeButton}
            aria-label="Fermer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    padding: "1rem",
  },
  modal: {
    background: "#212529",
    padding: "2rem",
    borderRadius: "10px",
    maxWidth: "700px",
    width: "100%",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'Nunito Sans', sans-serif",
  },
  header: {
    marginBottom: "1rem",
  },
  modalTitle: {
    fontSize: "1.5rem",
    margin: 0,
  },
  separator: {
    marginTop: "0.5rem",
    borderBottom: "1px solid rgba(255, 255, 255, 0.3)",
  },
  content: {
    display: "flex",
    gap: "2rem",
    flexWrap: "wrap",
  },
  column: {
    flex: "1 1 300px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  avatar: {
    width: "100%",
    height: "auto",
    borderRadius: "0",
    objectFit: "cover",
    alignSelf: "center",
  },
  title: {
    marginBottom: "0.5rem",
  },
  nameLink: {
    color: "#0dcaf0",
    textDecoration: "underline",
  },
  bio: {
    fontStyle: "italic",
    whiteSpace: "pre-line",
    marginBottom: "1rem",
  },
  infoItem: {
    borderBottom: "1px solid rgba(255, 255, 255, 0.3)",
    paddingBottom: "0.5rem",
    marginBottom: "0.5rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  icon: {
    color: "#0dcaf0",
    minWidth: "20px",
  },
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    paddingTop: "1rem",
    borderTop: "1px solid rgba(255, 255, 255, 0.2)",
    marginTop: "2rem",
  },
  closeButton: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    cursor: "pointer",
  },
};

export default ModalGithub;
