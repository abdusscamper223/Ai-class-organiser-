import React, { useState } from 'react';
import { Award, Code, Compass, Zap, RotateCcw, ArrowRight } from 'lucide-react';

const QUIZ_SUBJECTS = {
  coding: {
    title: 'Coding & Creative Tech',
    icon: <Code size={24} style={{ color: 'var(--neon-cyan)' }} />,
    color: 'var(--neon-cyan)',
    questions: [
      {
        q: 'Which GSAP plugin is specifically designed to link animations directly to page scroll positions?',
        options: ['ScrollTrigger', 'MotionPath', 'SplitText', 'Draggable'],
        correct: 0,
        skillGroup: 'animation'
      },
      {
        q: 'In React Three Fiber, which component wraps the entire 3D rendering context?',
        options: ['<gl>', '<scene>', '<Canvas>', '<ThreeCanvas>'],
        correct: 2,
        skillGroup: 'threejs'
      },
      {
        q: 'Which CSS property is crucial to create glassmorphism blur effects?',
        options: ['filter: blur()', 'backdrop-filter: blur()', 'background: rgba()', 'box-shadow'],
        correct: 1,
        skillGroup: 'styling'
      }
    ],
    recommends: {
      high: ['Interactive Creative Coding'],
      low: ['Full-Stack Web Dev', 'Interactive Creative Coding']
    }
  },
  math: {
    title: 'Advanced Mathematics',
    icon: <Compass size={24} style={{ color: 'var(--neon-amber)' }} />,
    color: 'var(--neon-amber)',
    questions: [
      {
        q: 'What represents the scaling factor of eigenvectors under matrix multiplication?',
        options: ['Determinants', 'Eigenvalues', 'Dot product', 'Linear transformation'],
        correct: 1,
        skillGroup: 'vectors'
      },
      {
        q: 'Which theorem connects line integrals of vector fields around closed loops to surface integrals?',
        options: ['Stoke\'s Theorem', 'Green\'s Theorem', 'Divergence Theorem', 'Taylor\'s Theorem'],
        correct: 0,
        skillGroup: 'calculus'
      },
      {
        q: 'If a matrix has a determinant of 0, what does it signify about the matrix?',
        options: ['It is identity', 'It is symmetric', 'It has no inverse (singular)', 'It is orthogonal'],
        correct: 2,
        skillGroup: 'algebra'
      }
    ],
    recommends: {
      high: ['Advanced Quantum Mechanics'],
      low: ['Linear Algebra Foundations']
    }
  }
};

export default function QuizHub() {
  const [activeSubject, setActiveSubject] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizFinished, setQuizFinished] = useState(false);

  const startQuiz = (subjKey) => {
    setActiveSubject(subjKey);
    setQIndex(0);
    setAnswers({});
    setQuizFinished(false);
  };

  const handleAnswerSelect = (optionIdx) => {
    setAnswers((prev) => ({ ...prev, [qIndex]: optionIdx }));
    
    const subjectData = QUIZ_SUBJECTS[activeSubject];
    if (qIndex < subjectData.questions.length - 1) {
      setQIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const calculateResults = () => {
    const subjectData = QUIZ_SUBJECTS[activeSubject];
    let correctCount = 0;
    const skillScores = {
      primary: 0,
      secondary: 0,
      tertiary: 0
    };

    subjectData.questions.forEach((q, idx) => {
      const isCorrect = answers[idx] === q.correct;
      if (isCorrect) correctCount++;
      
      // Map question to sub-skills
      if (idx === 0) skillScores.primary = isCorrect ? 100 : 33;
      if (idx === 1) skillScores.secondary = isCorrect ? 100 : 33;
      if (idx === 2) skillScores.tertiary = isCorrect ? 100 : 33;
    });

    const percent = Math.round((correctCount / subjectData.questions.length) * 100);
    const recommendedClasses = percent >= 70 ? subjectData.recommends.high : subjectData.recommends.low;

    return { percent, correctCount, skillScores, recommendedClasses };
  };

  const handleReset = () => {
    setActiveSubject(null);
    setQuizFinished(false);
    setQIndex(0);
  };

  if (!activeSubject) {
    return (
      <div className="app-container">
        <div className="catalog-header">
          <h2 className="glow-text">Diagnostic Hub</h2>
          <p style={{ marginTop: '0.5rem', color: 'var(--text-dim)' }}>
            Take an automated diagnostic test to analyze your strengths and map course options
          </p>
        </div>

        <div className="quiz-wrapper glass-panel" style={{ padding: '3rem' }}>
          <div className="quiz-landing">
            <Zap size={44} style={{ color: 'var(--neon-purple)', filter: 'drop-shadow(0 0 10px var(--neon-purple))' }} />
            <h3>Initiate Diagnostic Screening</h3>
            <p style={{ maxWidth: '500px', fontSize: '0.95rem', color: 'var(--text-dim)' }}>
              Evaluate your cognitive mastery in specific disciplines. Nova AI will automatically parse your responses, build a skill index, and isolate suitable classes.
            </p>
            
            <div className="quiz-subject-btns">
              <button className="quiz-btn coding" onClick={() => startQuiz('coding')}>
                {QUIZ_SUBJECTS.coding.icon}
                <div style={{ color: 'var(--text-bright)', fontWeight: 'bold' }}>{QUIZ_SUBJECTS.coding.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>3 Questions • JS, CSS, WebGL</div>
              </button>
              <button className="quiz-btn math" onClick={() => startQuiz('math')}>
                {QUIZ_SUBJECTS.math.icon}
                <div style={{ color: 'var(--text-bright)', fontWeight: 'bold' }}>{QUIZ_SUBJECTS.math.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>3 Questions • Algebra, Calculus</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const subjectData = QUIZ_SUBJECTS[activeSubject];
  const totalQuestions = subjectData.questions.length;
  const currentQuestion = subjectData.questions[qIndex];
  const progressPercent = Math.round(((qIndex + 1) / totalQuestions) * 100);

  if (quizFinished) {
    const { percent, correctCount, skillScores, recommendedClasses } = calculateResults();
    return (
      <div className="app-container">
        <div className="catalog-header">
          <h2 className="glow-text">Diagnostics Completed</h2>
          <p style={{ marginTop: '0.5rem', color: 'var(--text-dim)' }}>
            System screening analysis ready for review
          </p>
        </div>

        <div className="quiz-wrapper glass-panel">
          <div className="quiz-results">
            {/* Score Ring */}
            <div>
              <div className="score-circle">
                <svg width="180" height="180" viewBox="0 0 180 180" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="90" cy="90" r="75" stroke="rgba(255,255,255,0.03)" strokeWidth="8" fill="transparent" />
                  <circle
                    cx="90"
                    cy="90"
                    r="75"
                    stroke={subjectData.color}
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 75}
                    strokeDashoffset={(2 * Math.PI * 75) * (1 - percent / 100)}
                    style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                  />
                </svg>
                <div className="score-value">
                  <div className="score-num" style={{ color: subjectData.color }}>{percent}%</div>
                  <div className="score-lbl">{correctCount} of {totalQuestions} Correct</div>
                </div>
              </div>
            </div>

            {/* Analysis details */}
            <div className="results-analysis">
              <h3>Competence Matrix</h3>
              
              <div className="analysis-bar">
                <div className="analysis-label">
                  <span>Logic & Architecture</span>
                  <span style={{ color: 'var(--text-bright)' }}>{skillScores.primary}%</span>
                </div>
                <div className="analysis-bar-outer">
                  <div className="analysis-bar-inner" style={{ width: `${skillScores.primary}%`, background: subjectData.color }}></div>
                </div>
              </div>

              <div className="analysis-bar">
                <div className="analysis-label">
                  <span>Structural Calculations</span>
                  <span style={{ color: 'var(--text-bright)' }}>{skillScores.secondary}%</span>
                </div>
                <div className="analysis-bar-outer">
                  <div className="analysis-bar-inner" style={{ width: `${skillScores.secondary}%`, background: 'var(--neon-purple)' }}></div>
                </div>
              </div>

              <div className="analysis-bar">
                <div className="analysis-label">
                  <span>Interface Aesthetics</span>
                  <span style={{ color: 'var(--text-bright)' }}>{skillScores.tertiary}%</span>
                </div>
                <div className="analysis-bar-outer">
                  <div className="analysis-bar-inner" style={{ width: `${skillScores.tertiary}%`, background: 'var(--neon-pink)' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--glass-border)', padding: '1.5rem 0', marginTop: '2.5rem', textAlign: 'left' }}>
            <h4 style={{ fontSize: '1rem', textTransform: 'uppercase', marginBottom: '0.75rem', color: 'var(--text-dim)' }}>
              Auto-Matched Academy Courses
            </h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {recommendedClasses.map((cls, idx) => (
                  <button
                    key={idx}
                    className="option-btn"
                    style={{ background: 'rgba(0, 242, 254, 0.1)', borderColor: 'rgba(0, 242, 254, 0.3)', color: 'var(--neon-cyan)', fontWeight: 'bold' }}
                    onClick={() => {
                      const target = document.getElementById('courses-catalog');
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                      }
                      // Dispatch search filter
                      const filterEvent = new CustomEvent('setCourseSearch', { detail: cls });
                      window.dispatchEvent(filterEvent);
                    }}
                  >
                    {cls} <ArrowRight size={14} style={{ display: 'inline', marginLeft: '4px' }} />
                  </button>
                ))}
              </div>

              <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }} onClick={handleReset}>
                <RotateCcw size={14} /> Retake Screen
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="catalog-header">
        <h2 className="glow-text">{subjectData.title}</h2>
        <p style={{ marginTop: '0.5rem', color: 'var(--text-dim)' }}>
          Question {qIndex + 1} of {totalQuestions}
        </p>
      </div>

      <div className="quiz-wrapper glass-panel">
        <div className="quiz-container">
          {/* Progress Bar */}
          <div className="quiz-bar-outer">
            <div className="quiz-bar-inner" style={{ width: `${progressPercent}%`, background: subjectData.color }}></div>
          </div>

          {/* Question */}
          <div className="quiz-question-box">
            <div className="quiz-question-text">{currentQuestion.q}</div>
            
            <div className="quiz-answers-list">
              {currentQuestion.options.map((opt, i) => (
                <button
                  key={i}
                  className="quiz-answer-opt"
                  onClick={() => handleAnswerSelect(i)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
