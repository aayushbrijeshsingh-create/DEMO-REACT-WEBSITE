import React from 'react';

const projectData = [
  {
    id: 1,
    title: "E-Commerce Platform",
    desc: "A fully functional shopping experience built with React, Redux, and modern CSS frameworks.",
    link: "#",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 2,
    title: "Task Management App",
    desc: "A sleek productivity dashboard featuring drag-and-drop state management and analytics.",
    link: "#",
    img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&auto=format&fit=crop&q=60"
  }
];

function Projects() {
  return (
    <section id="projects" className="section bg-light">
      <div className="container">
        <h2>Featured Projects</h2>
        <div className="project-grid">
          {projectData.map(project => (
            <div key={project.id} className="project-card">
              {/* Performance Optimization: loading="lazy" for offscreen images */}
              <img src={project.img} alt={project.title} loading="lazy" />
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <a href={project.link} className="btn">View Project</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;