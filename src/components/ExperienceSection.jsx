import React from 'react';
import './ExperienceSection.css';
import { PROJECTS } from '../data/projects';
import LazyVideo from './LazyVideo';

export default function ExperienceSection({ onSelectProject }) {
  return (
    <section className="exp-section reveal" id="experience">
      <div className="exp-container">
        <div className="exp-header">
          <span className="exp-eyebrow">EXPERIENCE</span>
          <h2 className="exp-title">Recent roles</h2>
        </div>

        <div className="roles-grid">
          <div className="role-card dark-card">
            <div className="role-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
                <path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/>
              </svg>
            </div>
            <div className="role-content">
              <h3 className="role-title">Motion Graphics Designer</h3>
              <p className="role-meta">Kinetic typography, brand promos, and 2D/3D motion systems built in After Effects.</p>
            </div>
          </div>

          <div className="role-card light-card">
            <div className="role-icon">→</div>
            <div className="role-content">
              <h3 className="role-title">Freelance Video Editor</h3>
              <p className="role-meta">Commercials, automotive reels, and college event recaps · 2024 – Present</p>
            </div>
          </div>
        </div>

        <div className="tools-header">
          <h2 className="tools-title">Tools behind <span className="italic-serif">the work</span></h2>
          <p className="tools-sub">A quiet logo wall for workflow context.</p>
        </div>

        <div className="tools-pill-container">
          <div className="tool-logo pr">Pr</div>
          <div className="tool-logo ae">Ae</div>
        </div>

        {PROJECTS.map((project, idx) => (
          <div className="featured-block" key={project.id}>
            <div className="featured-header featured-header-row">
              <div>
                <h3 className="featured-title">{project.title}</h3>
                <p className="featured-meta">
                  {project.category} · {project.year}
                </p>
                <p className="featured-desc">{project.description}</p>
              </div>
              <button
                type="button"
                className="featured-watch-btn"
                onClick={() => onSelectProject && onSelectProject(idx)}
              >
                ▶ Watch with sound
              </button>
            </div>
            <div
              className="featured-image-wrapper featured-clickable"
              role="button"
              tabIndex={0}
              aria-label={`Open ${project.title} video player`}
              onClick={() => onSelectProject && onSelectProject(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (onSelectProject) onSelectProject(idx);
                }
              }}
            >
              <LazyVideo
                src={project.file}
                poster={project.poster}
                className="featured-image"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
