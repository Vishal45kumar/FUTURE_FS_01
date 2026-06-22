import Navbar from "./components/Navbar";
import ProcessRail from "./components/ProcessRail";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Stack from "./sections/Stack";
import Projects from "./sections/Projects";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <a href="#hero" className="visually-hidden">
        Skip to content
      </a>
      <Navbar />
      <ProcessRail />
      <main>
        <Hero />
        <Stack />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
