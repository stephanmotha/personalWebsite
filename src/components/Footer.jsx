function Footer() {
  return (
    <section className="footer">
      <section className="contact">
        <a
          href="https://www.linkedin.com/in/stephanmotha/"
          target="_blank"
          rel="noreferrer"
        >
          <i
            className="fa fa-linkedin-square"
            aria-hidden="true"
            id="linked"
          />
        </a>
        <a
          href="https://github.com/stephanmotha"
          target="_blank"
          rel="noreferrer"
        >
          <i className="fa fa-github-square" aria-hidden="true" id="git-footer" />
        </a>
        <a href="mailto:stephan.motha@outlook.com">
          <i className="fa fa-envelope-square" aria-hidden="true" id="email" />
        </a>
      </section>
      <p>Stephan Motha ©2027</p>
    </section>
  );
}

export default Footer;
