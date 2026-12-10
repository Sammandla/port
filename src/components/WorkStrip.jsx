import React, { useRef, useEffect } from 'react';
import './WorkStrip.css';
import { PROJECTS } from '../data/projects';
import LazyVideo from './LazyVideo';

export default function WorkStrip({ onSelectProject }) {
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 1.1;

    const animate = () => {
      if (!pausedRef.current) {
        posRef.current -= speed;
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0 && Math.abs(posRef.current) >= halfWidth) {
          posRef.current += halfWidth;
        }
        track.style.transform = `translate3d(${posRef.current}px, 0, 0)`;
      }
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const handleOpen = (idx) => {
    if (onSelectProject) onSelectProject(idx);
  };

  return (
    <section className="work-strip-section reveal" id="work">
      <div className="work-strip-header">
        <span className="ws-eyebrow">SELECTED WORK</span>
        <h2 className="ws-title">Start with the work.</h2>
      </div>

      <div
        className="work-strip-viewport"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
        onTouchStart={() => (pausedRef.current = true)}
        onTouchEnd={() => (pausedRef.current = false)}
      >
        <div className="work-strip-track" ref={trackRef}>
          {[...PROJECTS, ...PROJECTS].map((p, i) => {
            const realIdx = i % PROJECTS.length;
            return (
              <div
                className="ws-card"
                key={`${p.id}-${i}`}
                role="button"
                tabIndex={0}
                aria-label={`Watch ${p.title} with sound`}
                onClick={() => handleOpen(realIdx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpen(realIdx);
                  }
                }}
              >
                <div className="ws-card-img-wrap">
                  <LazyVideo src={p.file} poster={p.poster} className="ws-card-img" />
                  <div className="ws-card-overlay">
                    <span className="ws-card-label">{p.title}</span>
                    <span className="ws-card-play">▶ Watch</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
