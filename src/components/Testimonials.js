import React from 'react';

const testimonials = [
  {
    name: 'Sophia Martinez',
    title: 'Creative Director',
    company: 'Lumina Studios',
    feedback:
      'Working with Arpita was a game-changer. The website design exceeded our expectations and brought our brand to life visually.'
  },
  {
    name: 'Rajiv Kapoor',
    title: 'Product Manager',
    company: 'TechNova Solutions',
    feedback:
      'The interactive dashboards Arpita built are intuitive and visually stunning. A true professional!'
  },
  {
    name: 'Elena Petrova',
    title: 'Marketing Head',
    company: 'Vortex Media',
    feedback:
      'The branding and graphics were beyond our imagination. Every visual told our story perfectly.'
  },
  {
    name: "Liam O’Connor",
    title: 'CEO',
    company: 'PixelForge',
    feedback:
      'Arpita’s designs are elegant, functional, and highly innovative. Our website traffic improved immediately after launch.'
  },
  {
    name: 'Maya Chen',
    title: 'UX Lead',
    company: 'NextWave Tech',
    feedback:
      'Amazing work on the UI/UX design. Smooth, responsive, and visually engaging.'
  }
];

function Testimonials() {
  return (
    <section id="testimonials" className="container testimonials-section">
      <h2>Client Feedback</h2>
      <div className="testimonials-grid">
        {testimonials.map((t, i) => (
          <blockquote key={i} className="testimonial-card">
            <p className="testimonial-quote">“{t.feedback}”</p>
            <div className="testimonial-meta">
              <strong className="testimonial-name">{t.name}</strong>
              <span className="testimonial-role">{t.title} — {t.company}</span>
            </div>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
