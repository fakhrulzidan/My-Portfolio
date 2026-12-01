import { useEffect, useState } from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/AboutMe";
import Portfolio from "./components/Portofolio";
import Certification from "./components/Certification";
import Footer from "./components/Footer";
import Experience from "./components/Experience";

function App() {
  const [theme, setTheme] = useState("editorial");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="portfolio-shell">
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Portfolio />
        <Certification />
      </main>
      <Footer />
    </div>
  );
}

export default App;
