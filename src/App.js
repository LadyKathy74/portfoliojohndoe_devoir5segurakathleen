import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navig from "./components/Navig";
import Home from "./pages/Home";
import MentionsLegales from "./pages/MentionsLegales";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Portfolio from "./pages/Portfolio";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Navig />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/mentionslegales" element={<MentionsLegales />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<div>Page non trouvée</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
export default App;
