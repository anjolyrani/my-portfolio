function About() {
  return (
    <section id="about" className="about">
      <p className="section-title">ABOUT ME</p>

      <h2>Who I Am</h2>

      <div className="about-content">
        <div className="about-text">
          <p>
            I am a Computer Science and Engineering student at Metropolitan
            University with a strong interest in software development, web
            technologies, and programming.
          </p>

          <p>
            I enjoy learning new technologies and working on practical
            projects that help me improve my programming and problem-solving
            skills.
          </p>

          <p>
            My goal is to become a skilled software developer and create
            useful, user-friendly, and modern applications.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">💻</div>

          <h3>My Focus</h3>

          <div className="focus-item">
            <span>01</span>
            <p>Web Development</p>
          </div>

          <div className="focus-item">
            <span>02</span>
            <p>Software Development</p>
          </div>

          <div className="focus-item">
            <span>03</span>
            <p>Programming</p>
          </div>

          <div className="focus-item">
            <span>04</span>
            <p>Problem Solving</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;