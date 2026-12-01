import { useState } from "react";
import certifications from "../data/Certification";
import PdfModal from "./PdfModal";

const Certification = () => {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certification" className="content-section">
      <div className="section-wrap">
        <header className="section-head">
          <h2>Credentials that support the work.</h2>
          <p>
            Training and assessments across Android development, software
            quality, and English proficiency.
          </p>
        </header>
        <div className="cert-list">
          {certifications.map((cert, index) => (
            <button
              className="cert-button"
              type="button"
              key={cert.file}
              onClick={() => setActiveCert(cert)}
            >
              <span className="cert-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
              </span>
              <span>Open certificate ↗</span>
            </button>
          ))}
        </div>
      </div>
      <PdfModal
        open={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
        file={activeCert?.file}
        title={activeCert?.title}
      />
    </section>
  );
};

export default Certification;
