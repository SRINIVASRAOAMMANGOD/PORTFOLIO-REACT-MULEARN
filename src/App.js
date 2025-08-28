import React, { useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Technology from "./components/Technology";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // Set default theme like your original: <html data-theme="dark">
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
  }, []);

  return (
    <>
      <Navbar />
      <About />
      <Projects />
      <Experience />
      <Technology />
      <Certifications />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
