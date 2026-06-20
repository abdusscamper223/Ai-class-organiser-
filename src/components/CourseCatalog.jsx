import React, { useState, useEffect } from 'react';
import { Search, Clock, Users, BookOpen, X } from 'lucide-react';

const COURSES = [
  {
    id: 'webdev',
    title: 'Full-Stack Web Dev',
    category: 'coding',
    shortDesc: 'Construct premium web applications incorporating animations and standard interfaces.',
    duration: '8 Weeks',
    level: 'Intermediate',
    students: '1,420 Enrolled',
    syllabus: [
      { week: 'Week 1', topic: 'Core React & Hooks Architecture' },
      { week: 'Week 2', topic: 'CSS Grids & Flexbox Responsive layouts' },
      { week: 'Week 3', topic: 'GSAP Animation Timelines & ScrollTrigger' },
      { week: 'Week 4', topic: 'Interactive Canvas & Shader logic' }
    ],
    prereq: 'Basic JavaScript knowledge'
  },
  {
    id: 'coding',
    title: 'Interactive Creative Coding',
    category: 'coding',
    shortDesc: 'Synthesize computer graphics, procedural generation, and visual dynamics using JS and WebGL.',
    duration: '10 Weeks',
    level: 'Advanced',
    students: '980 Enrolled',
    syllabus: [
      { week: 'Week 1', topic: 'Vector Mathematics & Angles' },
      { week: 'Week 2', topic: 'Three.js Camera & Lighting Rig setup' },
      { week: 'Week 3', topic: 'Custom Fragment Shaders' },
      { week: 'Week 4', topic: 'Audio Reactivity & Physics Engines' }
    ],
    prereq: 'Knowledge of geometry and variables'
  },
  {
    id: 'quantum',
    title: 'Advanced Quantum Mechanics',
    category: 'science',
    shortDesc: 'Investigate atomic structures, Schrödinger wave calculations, and entanglement theories.',
    duration: '12 Weeks',
    level: 'Advanced',
    students: '620 Enrolled',
    syllabus: [
      { week: 'Week 1', topic: 'Bra-ket Vector Notation & Hilbert Spaces' },
      { week: 'Week 2', topic: 'Wave-Particle Duality & Operators' },
      { week: 'Week 3', topic: 'Infinite Square Well Calculations' },
      { week: 'Week 4', topic: 'Quantum Dots & Superconductors' }
    ],
    prereq: 'Multivariable Calculus'
  },
  {
    id: 'cosmic',
    title: 'Cosmic Structures',
    category: 'science',
    shortDesc: 'Analyze stellar evolution, relativity mechanics, and dark energy expansions.',
    duration: '8 Weeks',
    level: 'Introductory',
    students: '2,100 Enrolled',
    syllabus: [
      { week: 'Week 1', topic: 'Keplerian Orbits & Celestial Mechanics' },
      { week: 'Week 2', topic: 'Stellar Fusion and Nucleosynthesis' },
      { week: 'Week 3', topic: 'Relativity & Event Horizons' },
      { week: 'Week 4', topic: 'Expansion of Spacetime' }
    ],
    prereq: 'Introductory Physics'
  },
  {
    id: 'lin-alg',
    title: 'Linear Algebra Foundations',
    category: 'math',
    shortDesc: 'Unlock machine learning matrices, systems of equations, eigenvalues, and vectors.',
    duration: '8 Weeks',
    level: 'Intermediate',
    students: '1,890 Enrolled',
    syllabus: [
      { week: 'Week 1', topic: 'Gaussian Elimination & Linear Independence' },
      { week: 'Week 2', topic: 'Determinants and Matrix Inverse calculations' },
      { week: 'Week 3', topic: 'Eigenvectors & Eigenvalues diagonalizations' },
      { week: 'Week 4', topic: 'Orthogonal Projection and SVD algorithms' }
    ],
    prereq: 'High school Algebra'
  },
  {
    id: 'writing',
    title: 'Creative Writing Mastery',
    category: 'literature',
    shortDesc: 'Craft compelling fictional worlds, character metrics, and dialogue structures.',
    duration: '6 Weeks',
    level: 'All Levels',
    students: '1,150 Enrolled',
    syllabus: [
      { week: 'Week 1', topic: 'Narrative Framing & Core Conflict' },
      { week: 'Week 2', topic: 'Dialogue Realism and Beat progression' },
      { week: 'Week 3', topic: 'Poetic Metre & Rhythm' },
      { week: 'Week 4', topic: 'Publishing and Editing structures' }
    ],
    prereq: 'English composition proficiency'
  }
];

export default function CourseCatalog() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Listen to events from Hero3D and AiCounselor
  useEffect(() => {
    const handleFilterChange = (e) => {
      const category = e.detail; // e.g. coding
      setFilter(category);
      setSearch('');
    };

    const handleSearchChange = (e) => {
      const query = e.detail; // e.g. "Full-Stack Web Dev"
      setSearch(query);
      setFilter('all');
    };

    window.addEventListener('setCourseFilter', handleFilterChange);
    window.addEventListener('setCourseSearch', handleSearchChange);

    return () => {
      window.removeEventListener('setCourseFilter', handleFilterChange);
      window.removeEventListener('setCourseSearch', handleSearchChange);
    };
  }, []);

  const filteredCourses = COURSES.filter((c) => {
    const matchesFilter = filter === 'all' || c.category === filter;
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || 
                          c.shortDesc.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="app-container" id="courses-catalog">
      <div className="catalog-header">
        <h2 className="glow-text">Immersive Course Catalog</h2>
        <p style={{ marginTop: '0.5rem', color: 'var(--text-dim)' }}>
          Explore premium student syllabus structures, class sizes, and modular learning objectives
        </p>

        {/* Filter controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div className="catalog-filters" style={{ margin: 0 }}>
            {['all', 'coding', 'science', 'math', 'literature'].map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => { setFilter(cat); setSearch(''); }}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div style={{ position: 'relative', minWidth: '280px', flexGrow: 1, maxWidth: '400px' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
            <input
              type="text"
              placeholder="Search subjects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '0.6rem 1rem 0.6rem 2.5rem',
                borderRadius: '25px',
                border: '1px solid var(--glass-border)',
                background: 'rgba(255,255,255,0.03)',
                color: '#fff',
                outline: 'none',
                transition: 'var(--transition-smooth)'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--neon-cyan)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
            />
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="courses-grid" style={{ marginTop: '3rem' }}>
        {filteredCourses.length > 0 ? (
          filteredCourses.map((c) => (
            <div
              key={c.id}
              className="glass-panel course-card"
              onClick={() => setSelectedCourse(c)}
            >
              <span className={`course-badge badge-${c.category}`}>
                {c.category}
              </span>
              <h3 style={{ fontSize: '1.25rem', marginTop: '0.5rem', textAlign: 'left' }}>
                {c.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginTop: '0.75rem', textAlign: 'left', minHeight: '4.5rem' }}>
                {c.shortDesc}
              </p>

              <div className="course-meta">
                <span className="course-meta-item">
                  <Clock size={14} className="glow-text" /> {c.duration}
                </span>
                <span className="course-meta-item">
                  <Users size={14} className="glow-text" /> {c.students}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', padding: '4rem', color: 'var(--text-dim)', textAlign: 'center' }}>
            No matching curriculum modules found. Try adjusting filters or searches.
          </div>
        )}
      </div>

      {/* Course Detail Modal Drawer */}
      {selectedCourse && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(6, 6, 12, 0.85)',
          backdropFilter: 'blur(8px)',
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'flex-end',
          animation: 'fadeIn 0.3s ease'
        }}
        onClick={() => setSelectedCourse(null)}
        >
          <div style={{
            width: '100%',
            maxWidth: '550px',
            height: '100%',
            background: 'var(--bg-sec)',
            borderLeft: '1px solid var(--glass-border)',
            padding: '3rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)',
            animation: 'scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            textAlign: 'left'
          }}
          onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span className={`course-badge badge-${selectedCourse.category}`}>
                  {selectedCourse.category}
                </span>
                <h2 style={{ fontSize: '1.75rem', marginTop: '0.5rem' }}>{selectedCourse.title}</h2>
              </div>
              <button
                onClick={() => setSelectedCourse(null)}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  color: '#fff',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* General Info */}
            <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
              <div>
                <div style={{ color: 'var(--text-bright)', fontWeight: 'bold' }}>{selectedCourse.duration}</div>
                <div>Course Duration</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-bright)', fontWeight: 'bold' }}>{selectedCourse.level}</div>
                <div>Skill Requirement</div>
              </div>
              <div>
                <div style={{ color: 'var(--text-bright)', fontWeight: 'bold' }}>{selectedCourse.students.split(' ')[0]}</div>
                <div>Students Active</div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Overview</h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-main)' }}>
                {selectedCourse.shortDesc} This automated academy curriculum module provides rigorous study tasks, guided laboratory assignments, and peer reviews to optimize information retention.
              </p>
            </div>

            {/* Prerequisite */}
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Pre-requisites</h3>
              <div style={{
                padding: '0.75rem 1rem',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--glass-border)',
                borderRadius: '8px',
                fontSize: '0.85rem',
                color: 'var(--text-main)'
              }}>
                {selectedCourse.prereq}
              </div>
            </div>

            {/* Syllabus */}
            <div>
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                <BookOpen size={18} className="glow-text" /> Curriculum Syllabus
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {selectedCourse.syllabus.map((s, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    gap: '1rem',
                    padding: '0.75rem',
                    background: 'rgba(6, 6, 12, 0.3)',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.02)'
                  }}>
                    <span style={{ fontFamily: 'var(--font-orbitron)', fontSize: '0.75rem', color: 'var(--neon-cyan)', fontWeight: 'bold', minWidth: '55px' }}>
                      {s.week}
                    </span>
                    <span style={{ fontSize: '0.9rem', color: '#fff' }}>
                      {s.topic}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Enroll CTA */}
            <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)' }}>
              <button
                className="btn-primary"
                style={{ width: '100%', padding: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}
                onClick={() => {
                  setSelectedCourse(null);
                  const schedulerSec = document.getElementById('courses-scheduler');
                  if (schedulerSec) {
                    schedulerSec.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Go to Schedule Builder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
