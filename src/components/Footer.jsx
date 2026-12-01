const Footer = () => (
  <footer id="contact" className="site-footer">
    <div className="section-wrap">
      <div className="footer-grid">
        <div>
          <h2>Let&apos;s build something useful.</h2>
          <a className="primary-action" href="mailto:fakhrulzidan.n@gmail.com">
            Send an email
          </a>
        </div>
        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/fakhrulzidan"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href="mailto:fakhrulzidan.n@gmail.com">fakhrulzidan.n@gmail.com</a>
        </div>
      </div>
      <p className="copyright">
        © {new Date().getFullYear()} Fakhrul Zidan Nurrohman
      </p>
    </div>
  </footer>
);

export default Footer;
