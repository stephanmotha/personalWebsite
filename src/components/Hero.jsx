function Hero() {
  const scrollToAbout = () => document.getElementById("about-scroll")?.scrollIntoView({ behavior: "smooth" });

  return <section className="hero">
    <picture><source media="(min-width: 900px)" srcSet="/pics/jay-mantri-TFyi0QOx08c-unsplash.jpg" /><source media="(min-width: 700px)" srcSet="/pics/croatia1.JPG" /><source media="(min-width: 500px)" srcSet="/pics/italy1.JPG" /><img src="/pics/alberta2.jpg" alt="Mountain landscape" className="img-fluid" /></picture>
    <div className="hero-text p-5"><h1 className="name">Stephan Motha</h1><h4 className="program">Computer Science Specialist | University of Toronto</h4><button type="button" className="btn btn-outline-light" onClick={scrollToAbout}>Continue</button></div>
  </section>;
}

export default Hero;
