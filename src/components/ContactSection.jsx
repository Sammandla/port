import React, { useRef, useEffect, useState } from 'react';
import './ContactSection.css';



export default function ContactSection() {
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('mandlasujith@gmail.com').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  useEffect(() => {
    /* ── Guard: touch devices & reduced-motion ── */
    if (window.matchMedia('(hover: none)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const card = cardRef.current;
    const canvas = canvasRef.current;
    if (!card || !canvas) return;

    const ctx = canvas.getContext('2d');
    
    const resize = () => {
      const rect = card.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId;
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let lastSpawnX = 0, lastSpawnY = 0;
    let hasMoved = false;
    
    let particles = [];
    const MAX_PARTICLES = 220;
    const colors = ['#111111', '#333333', '#888888', '#ffffff'];

    const spawnParticles = (x, y) => {
      const count = Math.floor(Math.random() * 3) + 2; // 2 to 4 particles
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) {
          particles.shift();
        }
        
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 8;
        
        particles.push({
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5 - 0.5, // upward bias
          radius: 1.5 + Math.random() * 3.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1,
          decay: 0.015 + Math.random() * 0.015
        });
      }
    };

    const lerp = (start, end, factor) => start + (end - start) * factor;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (hasMoved) {
        currentX = lerp(currentX, targetX, 0.18);
        currentY = lerp(currentY, targetY, 0.18);

        const dx = currentX - lastSpawnX;
        const dy = currentY - lastSpawnY;
        const distSq = dx * dx + dy * dy;

        const tdx = targetX - currentX;
        const tdy = targetY - currentY;
        const speed = Math.sqrt(tdx * tdx + tdy * tdy);

        let dynamicThreshold = 60 - (speed * 0.5);
        dynamicThreshold = Math.max(15, Math.min(60, dynamicThreshold));
        
        if (distSq > dynamicThreshold * dynamicThreshold) {
          spawnParticles(currentX, currentY);
          lastSpawnX = currentX;
          lastSpawnY = currentY;
        }
      }

      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 2;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        p.radius = Math.max(0, p.radius - 0.05);

        if (p.life <= 0 || p.radius <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.shadowColor = 'transparent';

      rafId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;

      if (!hasMoved) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        spawnParticles(currentX, currentY);
      }
    };

    card.addEventListener('mousemove', handleMouseMove);
    rafId = requestAnimationFrame(animate);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="contact-section reveal" id="contact">
      <div className="contact-card" ref={cardRef}>
        <canvas ref={canvasRef} className="particle-canvas" />

        <div className="contact-body">
          <h2 className="contact-title">Contact Sujith Mandla</h2>
          <div className="contact-actions">
            <a href="mailto:mandlasujith@gmail.com" className="email-pill">
              mandlasujith@gmail.com
            </a>
            <button type="button" className="copy-email-btn" onClick={handleCopyEmail}>
              {copied ? 'Copied!' : 'Copy email'}
            </button>
          </div>
        </div>
      </div>
      
      {/* Footer Area */}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-left">
            <a href="mailto:mandlasujith@gmail.com" className="footer-contact-btn">Contact</a>
          </div>
          <div className="footer-right">
            <div className="footer-nav">
              <a href="#work" className="nav-link"><span className="arrow">↗</span> Work</a>
              <a href="#about" className="nav-link">About</a>
            </div>
            <div className="footer-socials">
              <a href="https://github.com/Sammandla" target="_blank" rel="noopener noreferrer" className="nav-link">GitHub</a>
              <a href="https://www.linkedin.com/in/sujith-mandla-33085a280/" target="_blank" rel="noopener noreferrer" className="nav-link">LinkedIn</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <span>MANDLA SUJITH</span>
          <span>Motion Graphics Designer · Video Editor</span>
        </div>
      </footer>
    </section>
  );
}
