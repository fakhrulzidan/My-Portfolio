import { useState } from "react";
import projects from "../data/Project";
import ProjectModal from "./ProjectModal";

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="portfolio" className="content-section project-showcase">
      <div className="section-wrap">
        <header className="section-head">
          <h2>Selected work across web, mobile, and applied research.</h2>
          <p>
            Projects built around clear user flows, dependable integrations, and
            maintainable implementation.
          </p>
        </header>

        <div className="variant-borrowed-tickets">
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              className="borrowed-ticket"
              onClick={() => setSelectedProject(project)}
            >
              <span className="borrowed-stub">
                REF
                <br />
                {index + 1}
              </span>
              <div className="borrowed-copy">
                <small>{project.type}</small>
                <h3>{project.title}</h3>
                <p>{project.role}</p>
                <i>{project.date}</i>
              </div>
              <img src={project.image} alt="" />
              <span className="borrowed-mark">
                FZN
                <br />
                ARCHIVE
              </span>
            </button>
          ))}
        </div>
      </div>
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Portfolio;
