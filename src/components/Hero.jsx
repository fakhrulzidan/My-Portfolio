import profileImg from "../assets/images/profile.jpg";

const Hero = () => (
  <section id="home" className="hero">
    <div className="section-wrap hero-grid">
      <div>
        <p className="hero-role">Software Developer & Quality Assurance</p>
        <h1>Fakhrul Zidan Nurrohman</h1>
        <p className="hero-lead">
          Saya mengembangkan aplikasi web dan mobile dengan fokus pada kualitas
          kode dan pengalaman pengguna.
        </p>
        <div className="hero-actions">
          <a
            href="/cv/CV FAKHRUL ZIDAN.pdf"
            download
            className="primary-action"
          >
            Download CV
          </a>
          <a href="#portfolio" className="secondary-action">
            View selected work
          </a>
        </div>
      </div>
      <div className="hero-portrait">
        <img src={profileImg} alt="Fakhrul Zidan Nurrohman" />
      </div>
    </div>
  </section>
);

export default Hero;
