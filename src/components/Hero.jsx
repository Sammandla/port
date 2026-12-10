import React from 'react';
import './Hero.css';

export default function Hero() {
  const scrollToWork = () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero reveal" id="home">
      <div className="hero-content">
        <div className="hero-profile-pic">
          <img src="/chatgpt_profile.png" alt="Sujith Mandla" width="140" height="180" loading="eager" />
        </div>

        <h2 className="hero-name">MANDLA SUJITH</h2>

        <p className="hero-subtitle">
          Available for freelance &amp; studio collaborations
        </p>

        <h1 className="hero-display">
          Motion Graphics Designer and<br />Video Editor
        </h1>

        <div className="hero-bio">
          <p>I love turning messy footage into something people actually want to watch.</p>
        </div>

        <div className="hero-buttons">
          <button type="button" className="btn-view-work" onClick={scrollToWork}>View work</button>
          <button type="button" className="btn-contact" onClick={scrollToContact}>Contact</button>
        </div>
      </div>
    </section>
  );
}
