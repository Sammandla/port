import React, { useEffect, useRef } from 'react';
import './ProjectModal.css';

export default function ProjectModal({ project, total, currentIndex, onClose, onPrev, onNext }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!project) return null;

  const formattedIndex = `${String(currentIndex + 1).padStart(3, '0')} / ${String(total).padStart(3, '0')}`;
  const isVideo = project.file.endsWith('.mp4');

  const handleFullscreenPlay = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    el.play().catch(() => {});
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project preview`}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-index">{formattedIndex}</span>
          <div className="modal-controls">
            <button
              type="button"
              className="control-btn"
              onClick={onPrev}
              aria-label="Previous project"
            >
              &lt;
            </button>
            <button
              type="button"
              className="control-btn"
              onClick={onNext}
              aria-label="Next project"
            >
              &gt;
            </button>
            <button
              type="button"
              className="control-btn close-btn"
              onClick={onClose}
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-media">
            {isVideo ? (
              <video
                ref={videoRef}
                key={project.file}
                src={project.file}
                poster={project.poster}
                autoPlay
                loop
                controls
                playsInline
                className="modal-media-element"
              />
            ) : (
              <img
                src={project.file}
                alt={project.title}
                className="modal-media-element"
              />
            )}
            <span className="media-label">FILM {project.id}</span>
          </div>

          <div className="modal-details">
            <div className="detail-section">
              <span className="detail-eyebrow">
                {project.category} · {project.year}
              </span>
              <h2 className="detail-title">{project.title}</h2>
            </div>

            <div className="detail-divider"></div>

            <div className="detail-section empty-space">
              <p className="detail-description">{project.description}</p>
            </div>

            <div className="detail-divider"></div>

            <div className="detail-section tools-section">
              <div className="tools-left">
                {isVideo && (
                  <button
                    type="button"
                    className="watch-btn"
                    onClick={handleFullscreenPlay}
                  >
                    ▶ WATCH FULLSCREEN
                  </button>
                )}
              </div>
              <div className="tools-right">
                <h3 className="tools-heading">Tools used</h3>
                <p className="tools-list">{project.tools}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
