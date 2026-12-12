function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">

        <div className="profile-wrapper">
          <img
            src="/profile.jpg"
            alt="Anjoly"
            className="profile-image"
          />
        </div>

        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hello, I'm <span>Anjoly</span>
        </h1>

        <h2>CSE Student & Aspiring Software Developer</h2>

        <p className="home-text">
          I am a Computer Science and Engineering student passionate about
          programming, web development, and building useful software solutions.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="btn primary-btn">
            View My Projects
          </a>

          <a href="#contact" className="btn secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a href="#" target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="#" target="_blank" rel="noreferrer">
            LinkedIn
          </a>

          <a href="#contact">
            Email
          </a>
        </div>

      </div>
    </section>
  );
}

export default Home;