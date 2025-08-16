import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A modern personal portfolio built with React & Bootstrap 5.",
      image: "./anna1.jpg",
      demoLink: "#",
      githubLink: "#",
    },
    {
      title: "Hospital Management",
      description: "Fully functional hospital management system with appointments & records.",
      image: "./anil2.jpg",
      demoLink: "#",
      githubLink: "#",
    },
  ];

  return (
    <section id="projects" className="projects-section py-5">
      <div className="container">
        <h2 className="fw-bold text-center text-white mb-5">🚀 Projects</h2>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div key={index} className="col-sm-6 col-lg-4">
              <div className="card project-card shadow-lg border-0 h-100">
                <div className="project-img-wrapper">
                  <img
                    src={project.image}
                    className="card-img-top"
                    alt={project.title}
                  />
                  <div className="overlay">
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-sm me-2"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-light btn-sm"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
                <div className="card-body bg-dark text-white">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text text-muted">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
