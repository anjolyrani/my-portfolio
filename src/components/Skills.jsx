function Skills() {
  const skillGroups = [
    {
      title: "Programming",
      skills: ["C", "C++", "Python", "Java"],
    },
    {
      title: "Web Development",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js"],
    },
    {
      title: "Database",
      skills: ["MySQL"],
    },
    {
      title: "Tools & Others",
      skills: ["Git & GitHub", "Microsoft Excel"],
    },
  ];

  return (
    <section id="skills" className="skills">
      <p className="section-title">MY SKILLS</p>

      <h2>Technologies I Work With</h2>

      <div className="skills-list">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-items">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;