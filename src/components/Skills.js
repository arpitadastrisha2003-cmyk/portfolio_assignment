import React from 'react';

function Skills() {
  return (
    <section id="skills" className="container">
      <h2>Skills</h2>
      <div className="skills-grid">
        <div className="skill">
          <img src="/images/html-icon.svg" alt="HTML" className="skill-icon" onError={(e) => e.target.style.display = 'none'} />
          <h3>HTML</h3>
          <p>Proficient in semantic HTML5.</p>
        </div>
        <div className="skill">
          <img src="/images/css-icon.svg" alt="CSS" className="skill-icon" onError={(e) => e.target.style.display = 'none'} />
          <h3>CSS</h3>
          <p>Expert in responsive design and animations.</p>
        </div>
        <div className="skill">
          <img src="/images/js-icon.svg" alt="JavaScript" className="skill-icon" onError={(e) => e.target.style.display = 'none'} />
          <h3>JavaScript</h3>
          <p>Strong in ES6+ and frameworks like React.</p>
        </div>
        <div className="skill">
          <img src="/images/react-icon.svg" alt="React" className="skill-icon" onError={(e) => e.target.style.display = 'none'} />
          <h3>React</h3>
          <p>Building dynamic user interfaces.</p>
        </div>
      </div>
    </section>
  );
}

export default Skills;