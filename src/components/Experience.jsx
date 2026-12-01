import experiences from "../data/Experience";

const Experience = () => (
  <section id="experience" className="content-section">
    <div className="section-wrap">
      <header className="section-head">
        <h2>Experience in product delivery and quality.</h2>
        <p>
          Hands-on work across mobile development and quality assurance for HRIS
          products used by real teams.
        </p>
      </header>
      <div className="timeline">
        {experiences.map((experience) => (
          <article className="timeline-item" key={experience.id}>
            <span className="timeline-dot" />
            <div className="timeline-meta">
              <p className="timeline-period">{experience.period}</p>
              <h3 className="timeline-role">{experience.role}</h3>
              <p className="timeline-company">{experience.company}</p>
              <p className="timeline-type">
                {experience.type} · {experience.focus}
              </p>
            </div>
            <ul className="timeline-notes">
              {experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
