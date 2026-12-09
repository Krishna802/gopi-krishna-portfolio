import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

import Hero from "./sections/hero";
import About from "./sections/about";
import Skills from "./sections/skills";
import Experience from "./sections/experience";
import Education from "./sections/education";
import Projects from "./sections/projects";
import Certifications from "./sections/certifications";
import Contact from "./sections/contact";

function App() {
  // Load previously selected theme
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "dark";
  });

  // Apply theme globally
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Toggle theme
  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      <CustomCursor />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        {/* <Education /> */}
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;