function Hero() {
  const scrollToExperience = () => {
    document
      .getElementById("exp-scroll")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <picture>
        <source
          media="(min-width: 900px)"
          srcSet="/pics/jay-mantri-TFyi0QOx08c-unsplash.jpg"
        />
        <source media="(min-width: 700px)" srcSet="/pics/croatia1.JPG" />
        <source media="(min-width: 500px)" srcSet="/pics/italy1.JPG" />
        <img
          src="/pics/alberta2.jpg"
          alt="Mountain landscape"
          className="img-fluid"
        />
      </picture>
      <div className="hero-text">
        <h1 className="name">Stephan Motha</h1>
        <p className="hero-eyebrow">Software Engineer</p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-outline-light"
            onClick={scrollToExperience}
          >
            Explore my experience
          </button>
        </div>
      </div>
      <div className="hero-scroll-cue" aria-hidden="true">
        <span />
        Scroll to explore
      </div>
    </section>
  );
}

export default Hero;
