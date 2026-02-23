import React from 'react';
import profile from './../assets/profile.jpg';

function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hello, my name is <span className="accent-red">Arpita Das</span></h1>
          <p className="hero-subtitle">I'm a <span className="accent-red">Graphic Designer & Web Developer</span></p>
          <p className="hero-description">
            I'm a passionate designer with extensive experience creating stunning visual designs and responsive websites. My expertise is building beautiful and engaging digital experiences.
          </p>
          <a href="#about" className="btn btn-red">More About Me</a>
        </div>
        <div className="hero-image">
          <div className="image-wrapper">
            <div className="bracket bracket-top-left"></div>
            <div className="bracket bracket-top-right"></div>
            <div className="profile-placeholder">
              <img src={profile} alt="Profile" />
            </div>
            <div className="profile-details">
              <button className="profile-badge">Department of CSE</button>
            </div>
            <div className="bracket bracket-bottom-left"></div>
            <div className="bracket bracket-bottom-right"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;