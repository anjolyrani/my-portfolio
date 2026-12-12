function Projects() {
  const projects = [
    {
      number: "01",
      title: "Personal Portfolio Website",
      description:
        "A responsive personal portfolio website designed to showcase my skills, education, projects and professional profile.",
      technologies: ["React", "HTML", "CSS"],
    },
    {
      number: "02",
      title: "Student Record Manager",
      description:
        "A simple application for managing student information, academic records and related data efficiently.",
      technologies: ["Java", "OOP"],
    },
    {
      number: "03",
      title: "Bank Management System",
      description:
        "A basic management system for handling customer information, account details and banking operations.",
      technologies: ["C++", "Database"],
    },
  ];

  return (
    <section id="projects" className="projects">
      <p className="section-title">MY PROJECTS</p>

      <h2>Some Things I've Built</h2>

      <div className="project-container">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;