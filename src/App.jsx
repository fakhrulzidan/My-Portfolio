import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import BackgroundDecor from "./components/BackgroundDecor";
import About from "./components/AboutMe";
import Portfolio from "./components/Portofolio";
import Certification from "./components/Certification";
import Footer from "./components/Footer";
import Experience from "./components/Experience";

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#030E21] overflow-hidden">
      <BackgroundDecor />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Portfolio />
      <Certification />
      <Footer />
    </div>
  );
}

export default App;
