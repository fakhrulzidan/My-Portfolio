const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;
  const hasValidGithub = (url) =>
    typeof url === "string" && /^https?:\/\//.test(url);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <h3 id="project-title">{project.title}</h3>
          <button
            className="close-button"
            type="button"
            aria-label="Close project details"
            onClick={onClose}
          >
            ×
          </button>
        </header>
        <div className="modal-body modal-project">
          <img src={project.image} alt={project.title} />
          <div>
            <p className="modal-label">{project.category}</p>
            <h4>Project details</h4>
            <p>
              <strong>Type:</strong> {project.type}
            </p>
            <p>
              <strong>Role:</strong> {project.role}
            </p>
            <p>
              <strong>Date:</strong> {project.date}
            </p>
            <h4>Tech stack</h4>
            <div className="tag-list">
              {project.tech.map((tech) => (
                <span className="tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
            <h4>Key contributions</h4>
            <ul>
              {project.highlights?.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="hero-actions">
              {Array.isArray(project.github)
                ? project.github
                    .filter((repo) => hasValidGithub(repo.url))
                    .map((repo) => (
                      <a
                        className="secondary-action"
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {repo.label}
                      </a>
                    ))
                : hasValidGithub(project.github) && (
                    <a
                      className="secondary-action"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View on GitHub
                    </a>
                  )}
              {hasValidGithub(project.demo) && (
                <a
                  className="primary-action"
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  View live demo
                </a>
              )}
            </div>
          </div>
          <p className="modal-description">{project.description}</p>
        </div>
      </section>
    </div>
  );
};

export default ProjectModal;
