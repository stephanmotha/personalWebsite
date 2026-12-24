function ExperienceCard({ experience }) {
  const markerClass = experience.company === "HubSpot" ? "hubspot-marker" : "";

  return (
    <article className="experience-item">
      <div className={`experience-marker ${markerClass}`}>
        <img src={experience.logo} alt={`${experience.company} logo`} />
      </div>
      <div className="experience-card">
        <div className="experience-card-header">
          <div>
            <h3>{experience.title}</h3>
            <p className="experience-company">
              {experience.company} · {experience.location}
            </p>
          </div>
          <p className="experience-date">{experience.dates}</p>
        </div>
        <ul>
          {experience.bullets.map((bullet, index) => (
            <li key={index}>{bullet}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Experience({ experiences }) {
  return (
    <section className="exp experience-section" id="exp-scroll">
      <div className="container">
        <div className="center-text">
          <h2 id="text-title" className="exp-title">
            Experience
          </h2>
        </div>
        <div className="experience-timeline" id="exp-wrap">
          {experiences.map((experience) => (
            <ExperienceCard
              key={`${experience.company}-${experience.dates}`}
              experience={experience}
            />
          ))}
        </div>
        <hr />
      </div>
    </section>
  );
}

export default Experience;
