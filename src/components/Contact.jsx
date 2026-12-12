function Contact() {
  return (
    <section id="contact" className="contact">
      <p className="section-title">CONTACT</p>

      <h2>Let's Work Together</h2>

      <p className="contact-text">
        If you have a project, opportunity, or simply want to connect,
        feel free to contact me.
      </p>

      <div className="contact-info">
        <div className="contact-card">
          <h3>Email</h3>
          <p>
            <a href="mailto:anjoliauw02@gmail.com">
              anjoliauw02@gmail.com
            </a>
          </p>
        </div>

        <div className="contact-card">
          <h3>GitHub</h3>
          <p>
            <a
              href="https://github.com/anjolyrani"
              target="_blank"
              rel="noreferrer"
            >
              github.com/anjolyrani
            </a>
          </p>
        </div>

        <div className="contact-card">
          <h3>LinkedIn</h3>
          <p>
            <a
              href="www.linkedin.com/in/anjoly-rani-bhowmik-168123335"
              target="_blank"
              rel="noreferrer"
            >
              My LinkedIn Profile
            </a>
          </p>
        </div>
      </div>

      <a href="mailto:anjoliauw02@gmail.com" className="btn primary-btn">
        Send Me an Email
      </a>
    </section>
  );
}

export default Contact;