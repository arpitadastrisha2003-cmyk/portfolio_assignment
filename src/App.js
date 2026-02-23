
import './App.css';
import Header from './components/Header';
import React from 'react';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Resume from './components/Resume';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-logo">Arpita Das</span>
          <span className="brand-corner"></span>
        </div>
        <nav>
          <ul className="nav-list">
            <li><a href="#home"><span className="nav-icon">🏠</span> Home</a></li>
            <li><a href="#about"><span className="nav-icon">👤</span> About</a></li>
            <li><a href="#skills"><span className="nav-icon">🛠️</span> Skills</a></li>
            <li><a href="#projects"><span className="nav-icon">💼</span> Projects</a></li>
            <li><a href="#resume"><span className="nav-icon">📄</span> Resume</a></li>
            <li><a href="#contact"><span className="nav-icon">💬</span> Contact</a></li>
          </ul>
        </nav>
      </aside>
      

      <main className="main-content">
        <Home />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Testimonials />
        <Resume />
        <Contact />
      </main>
    </div>
  );
}

export default App;

<link rel="stylesheet" href="PUBLIC_URL%/responsive.css"></link>
