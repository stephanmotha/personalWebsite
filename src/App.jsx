import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import PhotoGallery from "./components/PhotoGallery";
import Footer from "./components/Footer";
import { experiences, projects } from "./data/portfolioData";

function App() {
  return <>
    <Navbar />
    <main id="home-scroll">
      <Hero />
      <About />
      <Experience experiences={experiences} />
      <Projects projects={projects} />
      <PhotoGallery />
    </main>
    <Footer />
  </>;
}

export default App;
