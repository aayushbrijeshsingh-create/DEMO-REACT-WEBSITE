import React from 'react';

function Resume() {
  return (
    <section id="resume" className="section bg-light">
      <div className="container">
        <h2>Resume</h2>
        <div className="resume-summary">
          <h3>Professional Experience</h3>
          <div className="resume-item">
            <h4>Frontend Developer</h4>
            <p className="date">2024 - Present</p>
            <p>Developed responsive web applications, implemented code optimizations, and integrated RESTful APIs to deliver highly fluid user experiences.</p>
          </div>
          {/* Change '#' to your actual uploaded PDF file link in public/ folder */}
          <a href="#" download className="btn btn-primary">Download Full Resume (PDF)</a>
        </div>
      </div>
    </section>
  );
}

export default Resume;