import React from 'react';

function Projects() {
  return (
    <section id="projects" className="container">
      <h2>Projects</h2>
      <div className="projects-grid">
        <div className="project">
          <img src="/images/project1.jpg" alt="Project 1" className="project-image" onError={(e) => e.target.style.display = 'none'} />
          <h3>Project 1</h3>
          <p>E-commerce Website UI/UX Design – Designed a modern and user-friendly online shopping interface with intuitive navigation and attractive layouts.</p>
          <a href="#" className="btn btn-red">View Project</a>
        </div>
        <div className="project">
          <img src="/images/project2.jpg" alt="Project 2" className="project-image" onError={(e) => e.target.style.display = 'none'} />
          <h3>Project 2</h3>
          <p>Modern Portfolio Website Development -
Designing and developing responsive, user-friendly portfolio websites that showcase creativity and technical skills. Focused on modern UI/UX for an engaging digital experience.</p>
          <a href="#" className="btn btn-red">View Project</a>
        </div>
        <div className="project">
          <img src="/images/project3.jpg" alt="Project 3" className="project-image" onError={(e) => e.target.style.display = 'none'} />
          <h3>Project 3</h3>
          <p>Creative Brand Identity Design
Designing unique logos, business cards, and complete brand guidelines to give businesses a strong and memorable visual identity.</p>
          <a href="#" className="btn btn-red">View Project</a>
        </div>
      </div>
    </section>
  );
}

export default Projects;