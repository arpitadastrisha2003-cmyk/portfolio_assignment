import React from 'react';

function Resume() {
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Arpita_Das_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="container resume-section">
      <h2>Resume</h2>
      <div className="resume-content">
        <div className="resume-preview">
          <div className="resume-box">
            <h3>Professional Summary</h3>
            <p>
              Experienced Graphic Designer and Web Developer with a passion for creating 
              beautiful, responsive, and user-friendly digital experiences. Skilled in UI/UX 
              design, web development, and visual communication.
            </p>
          </div>

          <div className="resume-box">
            <h3>Experience</h3>
            <div className="experience-item">
              <h4>Graphic Designer & Web Developer</h4>
              <p className="date">2022 - Present</p>
              <p>Creating stunning visual designs and responsive websites for clients.</p>
            </div>
            <div className="experience-item">
              <h4>Junior Designer</h4>
              <p className="date">2021 - 2022</p>
              <p>Assisted in design projects and web development tasks.</p>
            </div>
          </div>

          <div className="resume-box">
            <h3>Education</h3>
            <div className="education-item">
              <h4>BSC Engineering</h4>
              <p className="date">Department of Computer Science & Engineering — Metropolitan University</p>
              <p>Graduated: Year of Completion</p>
            </div>
          </div>

          <div className="resume-box">
            <h3>Skills Summary</h3>
            <ul className="skills-list">
              <li>UI/UX Design</li>
              <li>Web Development</li>
              <li>React.js</li>
              <li>CSS & Responsive Design</li>
              <li>Figma</li>
              <li>Adobe Creative Suite</li>
            </ul>
          </div>
        </div>

        <div className="resume-actions">
          <button onClick={downloadResume} className="btn btn-red btn-large">
            📥 Download Resume
          </button>
          <p className="resume-note">Get my complete resume in PDF format</p>
        </div>
      </div>
    </section>
  );
}

export default Resume;
