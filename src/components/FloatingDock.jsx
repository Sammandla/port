import React from 'react';
import './FloatingDock.css';

export default function FloatingDock() {
  return (
    <div className="floating-dock-container">
      <div className="floating-dock">
        <span className="dock-logo">S</span>
        <button 
          className="dock-link"
          onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Work
        </button>
        <button 
          className="dock-link dock-contact"
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Contact
        </button>
      </div>
    </div>
  );
}
