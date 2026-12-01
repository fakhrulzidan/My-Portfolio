import techStack from "../data/techStack";
import TechMarqueeRow from "./TechMarqueeRow";

const About = () => (
  <section id="about" className="content-section">
    <div className="section-wrap">
      <header className="section-head">
        <h2>Building useful software with care.</h2>
        <p>
          Informatics student focused on web and mobile development, with
          experience turning real requirements into clear, maintainable
          products.
        </p>
      </header>
      <p className="about-copy about-copy-wide">
        Mahasiswa Informatika dengan minat pada pengembangan perangkat lunak,
        khususnya aplikasi web dan mobile. Terbiasa mengerjakan proyek berbasis
        kebutuhan nyata dengan pendekatan problem solving dan clean code.
        Pengalaman organisasi melatih kemampuan komunikasi, kerja sama tim, dan
        tanggung jawab dalam lingkungan kolaboratif.
      </p>
    </div>
    <div className="tech-marquee-panel">
      <div className="tech-marquee-heading">Tools I use to build and ship.</div>
      <TechMarqueeRow items={techStack} direction="left" />
      <TechMarqueeRow items={techStack} direction="right" />
    </div>
  </section>
);

export default About;
