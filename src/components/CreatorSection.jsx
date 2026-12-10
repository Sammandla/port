import React from 'react';
import './CreatorSection.css';

const roles = ['Video Editor', 'Motion Designer', 'Currently somewhere with good light'];
const languages = ['Telugu', 'Hindi', 'English'];

export default function CreatorSection() {
  return (
    <section className="creator-section reveal" id="about">
      <div className="creator-inner">
        <div className="creator-headline">
          <h2 className="creator-title">
            Then understand <em>the creator behind it.</em>
          </h2>
          <p className="creator-sub">Sujith Mandla</p>
        </div>

        <div className="creator-tags">
          {roles.map((r) => (
            <span className="creator-tag" key={r}>{r}</span>
          ))}
        </div>

        <div className="creator-langs">
          {languages.map((l) => (
            <span className="creator-lang" key={l}>{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
