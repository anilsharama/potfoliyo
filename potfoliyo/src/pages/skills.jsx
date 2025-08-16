import "./Skills.css";

function Skills() {
  const skills = [
    { name: "HTML5", level: "Expert", color: "#E44D26" },
    { name: "CSS3", level: "Expert", color: "#264de4" },
    { name: "JavaScript", level: "Advanced", color: "#f7df1e" },
    { name: "React.js", level: "Advanced", color: "#61DBFB" },
    { name: "Node.js", level: "Intermediate", color: "#3C873A" },
    { name: "MongoDB", level: "Intermediate", color: "#4DB33D" },
    { name: "Bootstrap 5", level: "Expert", color: "#7952B3" },
    { name: "Git & GitHub", level: "Advanced", color: "#171515" },
    { name: "C++", level: "Expert", color: "#11aef1ff" },
    { name: "JAVA", level: "Expert", color: "#2c18ddff" },
    { name: "PYTHON", level: "Intermediate", color: "#dd18afff" },
  ];

  return (
    <section id="skills" className="skills-section py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-5 text-white">💡 My Skills</h2>
        <div className="row g-4">
          {skills.map((skill, index) => (
            <div key={index} className="col-6 col-md-4 col-lg-3">
              <div
                className="skill-card shadow-sm"
                style={{ borderTop: `4px solid ${skill.color}` }}
              >
                <div
                  className="skill-icon"
                  style={{ backgroundColor: skill.color }}
                >
                  {skill.name.charAt(0)}
                </div>
                <h5 className="mt-3 mb-1 text-white">{skill.name}</h5>
                <small className="text-light">{skill.level}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
