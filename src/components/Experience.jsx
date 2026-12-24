function ExperienceCard({ experience }) {
  return <article className="experience-item">
    <div className={`experience-marker ${experience.company === "HubSpot" ? "hubspot-marker" : ""}`}><img src={experience.logo} alt={`${experience.company} logo`} /></div>
    <div className="experience-card">
      <div className="experience-card-header">
        <div>
          <h3>{experience.title}</h3>
          <p className="experience-company">{experience.company}</p>
        </div>
        <p className="experience-date">{experience.dates}</p>
      </div>
      <ul>{experience.bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}</ul>
    </div>
  </article>;
}

function Experience({ experiences }) {
  return <section className="exp experience-section" id="exp-scroll"><div className="container"><div className="center-text"><h2 id="text-title" className="exp-title">Experience</h2><p className="experience-intro">A selection of roles where I have built products, solved complex problems, and worked with great teams.</p></div><div className="experience-timeline" id="exp-wrap">{experiences.map((experience) => <ExperienceCard key={`${experience.company}-${experience.dates}`} experience={experience} />)}</div><hr /></div></section>;
}

export default Experience;
