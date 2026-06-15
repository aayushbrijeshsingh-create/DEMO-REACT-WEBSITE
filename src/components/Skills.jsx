import React from 'react';

const skills = ["JavaScript (ES6+)", "React.js", "HTML5 & CSS3", "Git & GitHub", "Responsive Design", "REST APIs", "Performance Optimization"];

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2>Technical Skills</h2>
        <div className="skills-list">
          {skills.map((skill, index) => (
            <span key={index} className="skill-badge">{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;