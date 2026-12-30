function Projects({ projects }) {
  return (
    <section className="projects" id="projects-scroll">
      <div className="container">
        <h2 className="project-title" id="text-title">
          Projects
        </h2>
        <div className="row justify-content-around" id="projects">
          {projects.map((project) => (
            <div
              className="card"
              style={{ width: "17rem" }}
              key={project.title}
            >
              <img
                src={project.image}
                className="card-img-bottom"
                alt=""
                id="beats"
              />
              <div className="card-body shadow">
                <h5 className="card-title" id="project-title">
                  {project.title}
                </h5>
                <p className="card-text" id="project-text">
                  {project.text}
                  <br />
                  <a
                    href={project.repository ?? "https://github.com/stephanmotha"}
                    aria-label={project.repository ? project.title + " on GitHub" : "GitHub profile"}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i
                      className="fa fa-github icon-large"
                      aria-hidden="true"
                      id="git"
                    />
                  </a>
                </p>
              </div>
            </div>
          ))}
        </div>
        <hr />
      </div>
    </section>
  );
}

export default Projects;
