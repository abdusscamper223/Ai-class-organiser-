import React, { useState, useEffect, useRef } from 'react';
import { Bot, User, Award, BookOpen, Clock, Calendar } from 'lucide-react';

const CHAT_STEPS = {
  START: 'START',
  GRADE: 'GRADE',
  FOCUS: 'FOCUS',
  HOURS: 'HOURS',
  COMPLETE: 'COMPLETE',
};

const ROADMAPS = {
  'Software Engineering': {
    title: 'Advanced Web & 3D Engineering',
    hours: '12-15 hrs/week',
    duration: '8 Weeks',
    phases: [
      { phase: 'Phase 1', title: 'Interactive Foundations (W1-2)', desc: 'Master component-driven development, custom states, and styling architectures.' },
      { phase: 'Phase 2', title: 'GSAP Animation Systems (W3-4)', desc: 'Integrate scroll-triggers, timeline sequencing, and complex tween effects.' },
      { phase: 'Phase 3', title: 'Three.js & Canvas Logic (W5-6)', desc: 'Deploy 3D particle nebulas, orbit cameras, mesh shadows, and shaders.' },
      { phase: 'Phase 4', title: 'Production App Scaling (W7-8)', desc: 'Build interactive dashboards, optimize bundle assets, and deploy.' }
    ],
    classes: ['Full-Stack Web Dev', 'Interactive Creative Coding']
  },
  'Pure Sciences & Biotech': {
    title: 'Astrophysics & Molecular Systems',
    hours: '10-12 hrs/week',
    duration: '6 Weeks',
    phases: [
      { phase: 'Phase 1', title: 'Particle Kinematics (W1-2)', desc: 'Study quantum dynamics, nuclear decay, and thermodynamics.' },
      { phase: 'Phase 2', title: 'Biomolecular Structures (W3-4)', desc: 'Analyze structural biology, DNA sequencing models, and cellular biology.' },
      { phase: 'Phase 3', title: 'Simulation Labs (W5-6)', desc: 'Execute automated virtual laboratory experiments and model data.' }
    ],
    classes: ['Advanced Quantum Mechanics', 'Cosmic Structures']
  },
  'Advanced Math & Physics': {
    title: 'Modern Analysis & Vector Calculus',
    hours: '15-18 hrs/week',
    duration: '8 Weeks',
    phases: [
      { phase: 'Phase 1', title: 'Multivariable Calculus (W1-2)', desc: 'Extend differentiation and integration concepts to multiple dimensions.' },
      { phase: 'Phase 2', title: 'Linear Systems (W3-4)', desc: 'Solve multi-equation matrix calculations, eigenspaces, and vector spaces.' },
      { phase: 'Phase 3', title: 'Differential Geometry (W5-6)', desc: 'Apply mathematical calculus concepts to curved space-time manifolds.' },
      { phase: 'Phase 4', title: 'Spectral Theory (W7-8)', desc: 'Explore Hilbert spaces, operators, and infinite dimensions.' }
    ],
    classes: ['Linear Algebra Foundations']
  },
  'Literature & Humanities': {
    title: 'Classical Philosophy & Prose',
    hours: '8-10 hrs/week',
    duration: '6 Weeks',
    phases: [
      { phase: 'Phase 1', title: 'Classical Rhetoric (W1-2)', desc: 'Analyze historical argumentative writing styles and dialogue structure.' },
      { phase: 'Phase 2', title: 'Creative Writing (W3-4)', desc: 'Perform script analysis, character arcs, and poetry structures.' },
      { phase: 'Phase 3', title: 'Modern Literary Criticism (W5-6)', desc: 'Evaluate postmodern theory, existentialism, and structures.' }
    ],
    classes: ['Creative Writing Mastery']
  }
};

export default function AiCounselor() {
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState(CHAT_STEPS.START);
  const [userData, setUserData] = useState({ grade: '', focus: '', hours: '' });
  const messagesEndRef = useRef(null);

  const addMessage = (text, sender) => {
    setMessages((prev) => [...prev, { text, sender, id: Date.now() }]);
  };

  // Auto Scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initial welcome message
  useEffect(() => {
    if (messages.length === 0) {
      addMessage("Greetings student! I am Nova AI, your automated course coordinator. Let's design your customized study roadmap. What is your current academic grade level?", 'ai');
      setCurrentStep(CHAT_STEPS.GRADE);
    }
  }, []);

  const handleOptionClick = (option, field) => {
    // Save user choice
    setUserData((prev) => ({ ...prev, [field]: option }));
    addMessage(option, 'user');

    // Determine next step
    if (field === 'grade') {
      setTimeout(() => {
        addMessage(`Excellent! High potential identified. Next, what is your primary interest or career focus area?`, 'ai');
        setCurrentStep(CHAT_STEPS.FOCUS);
      }, 500);
    } else if (field === 'focus') {
      setTimeout(() => {
        addMessage(`Inspiring choice. To calibrate your syllabus, how many hours per week can you dedicate to class lectures and study labs?`, 'ai');
        setCurrentStep(CHAT_STEPS.HOURS);
      }, 500);
    } else if (field === 'hours') {
      setTimeout(() => {
        addMessage("Calculating optimal pathways... Calibrating modules...", 'ai');
        setTimeout(() => {
          addMessage(`Calibration complete! I have compiled your customized ${option} schedule roadmap based on your focus in ${userData.focus}. Check the dashboard to the right!`, 'ai');
          setCurrentStep(CHAT_STEPS.COMPLETE);
        }, 1000);
      }, 500);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setCurrentStep(CHAT_STEPS.START);
    setUserData({ grade: '', focus: '', hours: '' });
    setTimeout(() => {
      addMessage("Nova AI rebooted. Let's design your custom study roadmap. What is your grade level?", 'ai');
      setCurrentStep(CHAT_STEPS.GRADE);
    }, 300);
  };

  const activeRoadmap = userData.focus ? ROADMAPS[userData.focus] : null;

  return (
    <div className="app-container">
      <div className="catalog-header" style={{ marginBottom: '3rem' }}>
        <h2 className="glow-text">Nova AI <span className="glow-text">Planner</span></h2>
        <p style={{ marginTop: '0.5rem', color: 'var(--text-dim)' }}>
          Automated course coordinator mapping out your custom learning trajectory
        </p>
      </div>

      <div className="counselor-container">
        {/* Chat Side */}
        <div className="chat-window">
          <div className="chat-header">
            <div className="assistant-avatar">
              <Bot size={18} />
            </div>
            <div>
              <div style={{ color: 'var(--text-bright)', fontWeight: 'bold', fontSize: '0.9rem', textAlign: 'left' }}>Nova AI Advisor</div>
              <div style={{ color: 'var(--neon-cyan)', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '3px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--neon-cyan)', display: 'inline-block' }}></span>
                ONLINE • DECISION MATRIX ACTIVE
              </div>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map((m) => (
              <div key={m.id} className={`chat-bubble ${m.sender}`}>
                {m.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-options">
            {currentStep === CHAT_STEPS.GRADE && (
              <>
                <button className="option-btn" onClick={() => handleOptionClick('High School (9-10)', 'grade')}>High School (9-10)</button>
                <button className="option-btn" onClick={() => handleOptionClick('Pre-College (11-12)', 'grade')}>Pre-College (11-12)</button>
                <button className="option-btn" onClick={() => handleOptionClick('Undergrad / Degree', 'grade')}>Undergraduate</button>
              </>
            )}

            {currentStep === CHAT_STEPS.FOCUS && (
              <>
                <button className="option-btn" onClick={() => handleOptionClick('Software Engineering', 'focus')}>Software Eng.</button>
                <button className="option-btn" onClick={() => handleOptionClick('Pure Sciences & Biotech', 'focus')}>Biotech & Physics</button>
                <button className="option-btn" onClick={() => handleOptionClick('Advanced Math & Physics', 'focus')}>Mathematics</button>
                <button className="option-btn" onClick={() => handleOptionClick('Literature & Humanities', 'focus')}>Literature & Arts</button>
              </>
            )}

            {currentStep === CHAT_STEPS.HOURS && (
              <>
                <button className="option-btn" onClick={() => handleOptionClick('Light (5-10 hrs)', 'hours')}>Light (5-10 hrs/wk)</button>
                <button className="option-btn" onClick={() => handleOptionClick('Standard (10-20 hrs)', 'hours')}>Standard (10-20 hrs/wk)</button>
                <button className="option-btn" onClick={() => handleOptionClick('Intensive (20+ hrs)', 'hours')}>Intensive (20+ hrs/wk)</button>
              </>
            )}

            {currentStep === CHAT_STEPS.COMPLETE && (
              <button className="option-btn" style={{ borderColor: 'var(--neon-purple)', color: '#fff', background: 'rgba(157, 78, 221, 0.2)' }} onClick={handleReset}>
                Generate New Roadmap
              </button>
            )}
          </div>
        </div>

        {/* Roadmap Display Side */}
        <div className="counselor-roadmap glass-panel">
          {!activeRoadmap ? (
            <div className="roadmap-placeholder">
              <BookOpen size={48} style={{ color: 'var(--text-dim)', marginBottom: '1rem', opacity: 0.6 }} />
              <h3>Syllabus Configurator</h3>
              <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
                Answer the counselor questions to compile your customized curriculum roadmaps.
              </p>
            </div>
          ) : (
            <div className="roadmap-active">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem' }}>{activeRoadmap.title}</h3>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} className="glow-text" /> {activeRoadmap.hours}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} className="glow-text" /> {activeRoadmap.duration}</span>
                  </div>
                </div>
                <div style={{ background: 'rgba(0, 242, 254, 0.1)', color: 'var(--neon-cyan)', padding: '0.3rem 0.8rem', borderRadius: '4px', fontSize: '0.75rem', fontFamily: 'var(--font-orbitron)', fontWeight: 'bold' }}>
                  {userData.grade ? userData.grade.split(' ')[0] : 'ACAD'} LEVEL
                </div>
              </div>

              <div className="roadmap-timeline">
                {activeRoadmap.phases.map((p, i) => (
                  <div className="timeline-item" key={i}>
                    <div className="timeline-phase">{p.phase}</div>
                    <div className="timeline-title">{p.title}</div>
                    <div className="timeline-desc">{p.desc}</div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontFamily: 'var(--font-orbitron)', letterSpacing: '1px', marginBottom: '0.75rem' }}>
                  Recommended Academy Courses
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {activeRoadmap.classes.map((cls, idx) => (
                    <button
                      key={idx}
                      className="option-btn"
                      style={{
                        background: 'rgba(157, 78, 221, 0.1)',
                        borderColor: 'rgba(157, 78, 221, 0.3)',
                        color: '#c084fc',
                        fontWeight: '600'
                      }}
                      onClick={() => {
                        const target = document.getElementById('courses-catalog');
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth' });
                        }
                        // Dispatch custom event to trigger search or filter
                        const filterEvent = new CustomEvent('setCourseSearch', { detail: cls });
                        window.dispatchEvent(filterEvent);
                      }}
                    >
                      {cls} →
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
