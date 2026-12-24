function About() {
  return (
    <section className="about" id="about-scroll">
      <div className="container">
        <hr />
        <div className="about-layout">
          <div className="about-profile">
            <div className="about-image-frame">
              <img src="/pics/Cropped_Image.png" alt="Stephan Motha" id="pp" />
            </div>
            <p className="about-caption">Salesforce · San Francisco</p>
          </div>
          <div className="about-content">
            {/* <p className="about-eyebrow">A little about me</p> */}
            <h2 className="about-title" id="text-title">
              About Me
            </h2>
            <p id="text">
              Hey, I’m Stephan, a software engineer currently working full-time
              at Salesforce in San Francisco. I studied Computer Science at the
              University of Toronto and previously interned at Salesforce,
              HubSpot, and PagerDuty. 
              <br></br>
              <br></br>
              I’ve worked across the stack, building
              customer-facing features, event-driven services, and
              cross-platform integrations. I’m particularly interested in
              backend engineering and distributed systems, and I enjoy
              combining strong engineering fundamentals with a product mindset
              to build scalable systems and thoughtful user experiences.
            </p>
          </div>
        </div>
        <hr />
      </div>
    </section>
  );
}

export default About;
