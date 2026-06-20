import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Terminal, Cpu, Sparkles, BookOpen, Layers, ArrowUpRight } from 'lucide-react';

import Hero3D from './components/Hero3D';
import AiCounselor from './components/AiCounselor';
import CourseCatalog from './components/CourseCatalog';
import TimetableBuilder from './components/TimetableBuilder';
import QuizHub from './components/QuizHub';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const cursorRef = useRef(null);

  // Custom Cursor mouse listener & Metallic text tracker
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });

      // Update CSS variables for interactive metal reflection
      const heading = document.querySelector('.hero-text h1');
      if (heading) {
        const rect = heading.getBoundingClientRect();
        const relX = ((e.clientX - rect.left) / rect.width) * 100;
        const relY = ((e.clientY - rect.top) / rect.height) * 100;
        heading.style.setProperty('--mouse-x', `${relX}%`);
        heading.style.setProperty('--mouse-y', `${relY}%`);
      }
    };

    const handleMouseOver = (e) => {
      // Check if target is interactive
      const tagName = e.target.tagName.toLowerCase();
      const isButton = tagName === 'button' || tagName === 'a' || e.target.closest('.course-card') || e.target.closest('.schedule-item-toggle') || e.target.closest('.quiz-btn') || e.target.closest('.metal-word');
      setIsHovering(!!isButton);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // GSAP scroll animations
  useEffect(() => {
    // Reveal section animations
    const sections = document.querySelectorAll('.animate-section');
    sections.forEach((sec) => {
      gsap.fromTo(
        sec,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Sub-title typing reveal text triggers
    gsap.fromTo(
      '.hero-text h1',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'back.out(1.7)', delay: 0.2 }
    );
    gsap.fromTo(
      '.hero-text p',
      { opacity: 0 },
      { opacity: 1, duration: 1.5, delay: 0.6 }
    );
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Custom Pointer Circle */}
      <div
        ref={cursorRef}
        className={`custom-cursor ${isHovering ? 'hovering' : ''}`}
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />

      {/* Header Navigation */}
      <header className="site-header">
        <div className="app-container header-nav">
          <div className="logo" onClick={() => scrollToSection('hero-section')}>
            <Cpu className="logo-icon" />
            <span>NOVA<span style={{ color: 'var(--neon-purple)' }}>ACADEMY</span></span>
          </div>

          <nav>
            <ul className="nav-links">
              <li><a className="nav-link" onClick={() => scrollToSection('hero-section')}>3D Hub</a></li>
              <li><a className="nav-link" onClick={() => scrollToSection('counselor-section')}>AI Advisor</a></li>
              <li><a className="nav-link" onClick={() => scrollToSection('catalog-section')}>Catalog</a></li>
              <li><a className="nav-link" onClick={() => scrollToSection('scheduler-section')}>Scheduler</a></li>
              <li><a className="nav-link" onClick={() => scrollToSection('quiz-section')}>Diagnostics</a></li>
            </ul>
          </nav>

          <button className="nav-btn" onClick={() => scrollToSection('counselor-section')}>
            Launch Advisor
          </button>
        </div>
      </header>

      {/* Hero Section with Background Canvas */}
      <section id="hero-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Full-width Absolute 3D Canvas Background */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'auto' }}>
          <Hero3D />
        </div>

        {/* Hero Content Overlay */}
        <div className="app-container hero-wrapper" style={{ position: 'relative', zIndex: 10, width: '100%' }}>
          <div className="hero-text">
            <span className="hero-tagline">Automated Interactive Learning</span>
            <h1>
              <span className="metal-word">Unlock</span>&nbsp;
              <span className="metal-word">Cognitive</span><br/>
              <span className="glow-text metal-word">Mastery</span>
            </h1>
            <p className="hero-desc">
              Experience a high-fidelity learning architecture. Build automated study roadmaps, calibrate class calendars, and assess competencies through gamified mechanics.
            </p>
            <div className="hero-cta-group">
              <button className="btn-primary" onClick={() => scrollToSection('counselor-section')}>
                Get AI Roadmap
              </button>
              <button className="btn-secondary" onClick={() => scrollToSection('catalog-section')}>
                Browse Syllabus
              </button>
            </div>
          </div>
          {/* Transparent right-hand spacer to let 3D background shine through and receive cursor hover */}
          <div style={{ minHeight: '500px', pointerEvents: 'none' }}></div>
        </div>
      </section>

      {/* AI Counselor Section */}
      <section id="counselor-section" className="animate-section">
        <AiCounselor />
      </section>

      {/* Course Catalog Section */}
      <section id="catalog-section" className="animate-section">
        <CourseCatalog />
      </section>

      {/* Class Scheduler Section */}
      <section id="scheduler-section" className="animate-section" id="courses-scheduler">
        <TimetableBuilder />
      </section>

      {/* Diagnostic Quiz Section */}
      <section id="quiz-section" className="animate-section">
        <QuizHub />
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="app-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo" style={{ cursor: 'default' }}>
                <Cpu className="logo-icon" />
                <span>NOVA<span style={{ color: 'var(--neon-purple)' }}>ACADEMY</span></span>
              </div>
              <p className="footer-desc">
                Nova Academy is a next-generation smart syllabus platform where students interact, diagnostic matrices run in real-time, and schedules resolve automatically.
              </p>
              <div className="footer-socials">
                <a className="social-icon" href="https://github.com" target="_blank" rel="noreferrer" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-orbitron)', fontWeight: 'bold' }}>GH</a>
                <a className="social-icon" href="https://twitter.com" target="_blank" rel="noreferrer" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-orbitron)', fontWeight: 'bold' }}>X</a>
                <a className="social-icon" href="https://youtube.com" target="_blank" rel="noreferrer" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-orbitron)', fontWeight: 'bold' }}>YT</a>
              </div>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Academic core</h4>
              <ul className="footer-links">
                <li className="footer-link"><a onClick={() => scrollToSection('hero-section')}>3D Canvas Core</a></li>
                <li className="footer-link"><a onClick={() => scrollToSection('catalog-section')}>Curriculum Modules</a></li>
                <li className="footer-link"><a onClick={() => scrollToSection('scheduler-section')}>Class Rosters</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Cybernetics</h4>
              <ul className="footer-links">
                <li className="footer-link"><a onClick={() => scrollToSection('counselor-section')}>AI Counselor chat</a></li>
                <li className="footer-link"><a onClick={() => scrollToSection('quiz-section')}>Cognitive Diagnostics</a></li>
                <li className="footer-link"><a onClick={() => scrollToSection('hero-section')}>Interactive Nodes</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Documentation</h4>
              <ul className="footer-links">
                <li className="footer-link"><a href="https://react.dev" target="_blank" rel="noreferrer">React 19 <ArrowUpRight size={12} style={{ display: 'inline' }} /></a></li>
                <li className="footer-link"><a href="https://gsap.com" target="_blank" rel="noreferrer">GreenSock <ArrowUpRight size={12} style={{ display: 'inline' }} /></a></li>
                <li className="footer-link"><a href="https://threejs.org" target="_blank" rel="noreferrer">WebGL <ArrowUpRight size={12} style={{ display: 'inline' }} /></a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div>© {new Date().getFullYear()} Nova Academy Inc. All rights reserved.</div>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Matrix</a>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
