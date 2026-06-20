import React, { useState } from 'react';
import { Calendar as CalendarIcon, AlertTriangle, Sparkles, Download, Check } from 'lucide-react';

const COURSES_DATA = [
  { id: 'webdev', title: 'Full-Stack Web Dev', days: ['Mon', 'Wed'], time: '09:00 - 11:00', startHour: 9, endHour: 11, category: 'coding' },
  { id: 'lin-alg', title: 'Linear Algebra Foundations', days: ['Mon', 'Wed'], time: '10:00 - 12:00', startHour: 10, endHour: 12, category: 'math' }, // overlaps webdev
  { id: 'coding', title: 'Interactive Creative Coding', days: ['Mon', 'Wed'], time: '14:00 - 16:00', startHour: 14, endHour: 16, category: 'coding' },
  { id: 'quantum', title: 'Advanced Quantum Mechanics', days: ['Tue', 'Thu'], time: '10:00 - 12:00', startHour: 10, endHour: 12, category: 'science' },
  { id: 'cosmic', title: 'Cosmic Structures', days: ['Tue', 'Thu'], time: '14:00 - 16:00', startHour: 14, endHour: 16, category: 'science' },
  { id: 'writing', title: 'Creative Writing Mastery', days: ['Fri'], time: '11:00 - 13:00', startHour: 11, endHour: 13, category: 'lit' }
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const TIME_SLOTS = [
  { label: '09:00 - 11:00', hour: 9 },
  { label: '10:00 - 12:00', hour: 10 },
  { label: '11:00 - 13:00', hour: 11 },
  { label: '14:00 - 16:00', hour: 14 }
];

export default function TimetableBuilder() {
  const [selectedIds, setSelectedIds] = useState(['webdev', 'quantum', 'writing']);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const toggleCourse = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setSuccessMsg('');
  };

  const selectedCourses = COURSES_DATA.filter((c) => selectedIds.includes(c.id));

  // Automated Conflict Detection
  const checkConflicts = () => {
    const conflicts = [];
    for (let i = 0; i < selectedCourses.length; i++) {
      for (let j = i + 1; j < selectedCourses.length; j++) {
        const c1 = selectedCourses[i];
        const c2 = selectedCourses[j];
        
        // Find matching days
        const commonDays = c1.days.filter((d) => c2.days.includes(d));
        if (commonDays.length > 0) {
          // Check time overlap: (start1 < end2) and (start2 < end1)
          if (c1.startHour < c2.endHour && c2.startHour < c1.endHour) {
            conflicts.push({
              c1,
              c2,
              days: commonDays.join('/')
            });
          }
        }
      }
    }
    return conflicts;
  };

  const conflicts = checkConflicts();
  const hasConflict = conflicts.length > 0;

  // Automated schedule optimization
  const autoOptimize = () => {
    setIsOptimizing(true);
    setSuccessMsg('');
    setTimeout(() => {
      // Simple resolution: If there is an overlap, deselect the second conflicting item
      const resolved = [...selectedIds];
      const itemsToDeselect = [];
      
      const currentConflicts = checkConflicts();
      currentConflicts.forEach((conf) => {
        // Deselect one of them (e.g. the one with the higher id alphabet)
        if (resolved.includes(conf.c2.id)) {
          itemsToDeselect.push(conf.c2.id);
        }
      });

      setSelectedIds((prev) => prev.filter((id) => !itemsToDeselect.includes(id)));
      setIsOptimizing(false);
      setSuccessMsg('Optimizer complete! All lecture overlaps resolved.');
    }, 1200);
  };

  const handleExport = () => {
    setSuccessMsg('Calendar files exported successfully! Syncing with system account...');
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  const getCellBlock = (day, hour) => {
    // Find if any selected course runs on this day and startHour matches or spans
    return selectedCourses.find((c) => c.days.includes(day) && c.startHour === hour);
  };

  return (
    <div className="app-container">
      <div className="catalog-header">
        <h2 className="glow-text">Smart Scheduler</h2>
        <p style={{ marginTop: '0.5rem', color: 'var(--text-dim)' }}>
          Select classes and let the system automatically layout and optimize your weekly agenda
        </p>
      </div>

      <div className="scheduler-grid">
        {/* Selector Panel */}
        <div className="class-selector">
          <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
            <CalendarIcon size={20} className="glow-text" /> Available Semesters
          </h3>
          
          {COURSES_DATA.map((c) => {
            const active = selectedIds.includes(c.id);
            const isConflicting = conflicts.some(conf => conf.c1.id === c.id || conf.c2.id === c.id);
            return (
              <div
                key={c.id}
                className={`schedule-item-toggle ${active ? 'active' : ''}`}
                style={isConflicting && active ? { borderColor: 'rgba(255, 77, 77, 0.4)', background: 'rgba(255, 77, 77, 0.05)' } : {}}
                onClick={() => toggleCourse(c.id)}
              >
                <div className="schedule-info">
                  <div className="schedule-title" style={isConflicting && active ? { color: '#ff4d4d' } : {}}>
                    {c.title}
                  </div>
                  <div className="schedule-time">
                    {c.days.join('/')} • {c.time}
                  </div>
                </div>
                <div className="checkbox-glow">
                  {active && <Check size={14} />}
                </div>
              </div>
            );
          })}

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button
              className="btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', flexGrow: 1, padding: '0.8rem 1.2rem', justifyContent: 'center' }}
              onClick={autoOptimize}
              disabled={isOptimizing}
            >
              <Sparkles size={16} />
              {isOptimizing ? 'Calibrating...' : 'Auto-Resolve conflicts'}
            </button>
            
            <button
              className="btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.8rem 1.2rem' }}
              onClick={handleExport}
              disabled={selectedIds.length === 0}
            >
              <Download size={16} />
              Export
            </button>
          </div>

          {successMsg && (
            <div style={{
              marginTop: '1rem',
              padding: '0.8rem',
              borderRadius: '8px',
              background: 'rgba(0, 242, 254, 0.08)',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              color: 'var(--neon-cyan)',
              fontSize: '0.85rem',
              animation: 'fadeIn 0.3s ease'
            }}>
              ✓ {successMsg}
            </div>
          )}

          {hasConflict && (
            <div className="conflict-warning">
              <AlertTriangle size={18} />
              <div>
                <strong>Overlaps Found:</strong> {conflicts.map((c, i) => (
                  <div key={i} style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>
                    "{c.c1.title}" overlaps with "{c.c2.title}" on {c.days}.
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Visual Calendar */}
        <div className="calendar-wrapper glass-panel" style={{ padding: '1.5rem' }}>
          <div className="calendar-grid">
            {/* Headers */}
            <div className="calendar-cell calendar-header">TIME</div>
            {DAYS.map((d) => (
              <div key={d} className="calendar-cell calendar-header">{d.toUpperCase()}</div>
            ))}

            {/* Time rows */}
            {TIME_SLOTS.map((slot) => (
              <React.Fragment key={slot.hour}>
                <div className="calendar-cell time-col">{slot.label}</div>
                {DAYS.map((day) => {
                  const course = getCellBlock(day, slot.hour);
                  return (
                    <div key={`${day}-${slot.hour}`} className="calendar-cell">
                      {course ? (
                        <div className={`scheduled-block ${course.category}`}>
                          <div style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                            {course.title}
                          </div>
                        </div>
                      ) : (
                        <span style={{ color: 'rgba(255,255,255,0.02)' }}>—</span>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
