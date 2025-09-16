import React from "react";
import Hero from "../components/Hero";
import ModalGithub from "../components/ModalGithub";
import CardHome from "../components/CardHome";
import "./home.css";

function Home() {
  return (
    <div>
      <Hero />
      <section>
        <CardHome />
      </section>
      <ModalGithub />
    </div>
  );
}

export default Home;
