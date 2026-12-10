import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import './App.css';
import FloatingDock from './components/FloatingDock';
import Hero from './components/Hero';
import WorkStrip from './components/WorkStrip';
import CreatorSection from './components/CreatorSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import { PROJECTS } from './data/projects';

function App() {
  const [activeModalIdx, setActiveModalIdx] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;
    let rafId = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.setAttribute('data-visible', 'true');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <>
      <FloatingDock />
      <main>
        <Hero />
        <WorkStrip onSelectProject={setActiveModalIdx} />
        <CreatorSection />
        <ExperienceSection onSelectProject={setActiveModalIdx} />
        <ContactSection />
      </main>

      {activeModalIdx !== null && (
        <ProjectModal
          project={PROJECTS[activeModalIdx]}
          total={PROJECTS.length}
          currentIndex={activeModalIdx}
          onClose={() => setActiveModalIdx(null)}
          onPrev={() =>
            setActiveModalIdx((prev) => (prev > 0 ? prev - 1 : PROJECTS.length - 1))
          }
          onNext={() =>
            setActiveModalIdx((prev) => (prev < PROJECTS.length - 1 ? prev + 1 : 0))
          }
        />
      )}
    </>
  );
}

export default App;
