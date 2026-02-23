import React from 'react';

const services = [
  {
    title: 'Web Development',
    items: [
      { icon: '/images/web-dev.svg', label: 'Full-Stack Development' },
      { icon: '/images/responsive.svg', label: 'Responsive Websites' },
      { icon: '/images/ecommerce.svg', label: 'E-Commerce Solutions' },
      { icon: '/images/custom-app.svg', label: 'Custom Web Applications' }
    ]
  },
  {
    title: 'Graphic Design',
    items: [
      { icon: '/images/branding.svg', label: 'Branding & Visual Identity' },
      { icon: '/images/illustration.svg', label: 'Illustrations & Digital Artwork' },
      { icon: '/images/social-graphics.svg', label: 'Social Media Graphics' },
      { icon: '/images/collateral.svg', label: 'Marketing Collateral' }
    ]
  },
  {
    title: 'Animation & Motion',
    items: [
      { icon: '/images/animation.svg', label: '2D & 3D Animations' },
      { icon: '/images/logo-animation.svg', label: 'Logo Animations' },
      { icon: '/images/microinteractions.svg', label: 'UI/UX Microinteractions' },
      { icon: '/images/explainer.svg', label: 'Explainer Videos' }
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="container services-section">
      <h2>Services</h2>
      <div className="services-grid">
        {services.map((group, gi) => (
          <div className="service-group" key={gi}>
            <h3 className="service-group-title">{group.title}</h3>
            <ul className="service-list">
              {group.items.map((it, i) => (
                <li className="service-card" key={i}>
                  <div className="service-icon-wrap">
                    <img src={it.icon} alt={it.label} className="service-icon" />
                  </div>
                  <div className="service-desc">
                    <strong>{it.label}</strong>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
