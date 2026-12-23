import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNEY_MILESTONES } from '../data/portfolioData.js';

const RADIUS = 152;
const CENTER = 210;

export function JourneyDial() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = JOURNEY_MILESTONES[activeIdx];
  const total = JOURNEY_MILESTONES.length;

  const step = (delta) => {
    setActiveIdx((prev) => (prev + delta + total) % total);
  };

  // Angle in degrees where 0deg = 3 o'clock (right side pointing toward details panel)
  const nodeAngle = (idx) => (idx * 360) / total;
  const activeAngle = nodeAngle(activeIdx);

  return (
    <section id="journey" className="journey-section">
      <div className="container journey-grid">
        {/* Left: Circular Compass / Radial Timeline Dial (video 00:18) */}
        <div className="dial-column">
          <div className="dial-wrap" role="tablist" aria-label="Journey timeline dial">
            <svg viewBox="0 0 420 420" className="dial-svg">
              <defs>
                <radialGradient id="dialGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
                  <stop offset="70%" stopColor="rgba(220,234,247,0.3)" />
                  <stop offset="100%" stopColor="rgba(220,234,247,0)" />
                </radialGradient>
              </defs>
              <circle cx={CENTER} cy={CENTER} r="196" fill="url(#dialGlow)" />
              <circle
                cx={CENTER}
                cy={CENTER}
                r={RADIUS + 26}
                fill="none"
                stroke="rgba(15,23,42,0.08)"
                strokeDasharray="2 6"
              />
              <circle
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
                fill="none"
                stroke="rgba(15,23,42,0.14)"
                strokeWidth="1.2"
              />
              <circle
                cx={CENTER}
                cy={CENTER}
                r={RADIUS - 42}
                fill="none"
                stroke="rgba(15,23,42,0.07)"
              />

              {/* Rotating outer-ring pointer (keeps center year unobstructed) */}
              <g
                style={{
                  transform: `rotate(${activeAngle}deg)`,
                  transformOrigin: `${CENTER}px ${CENTER}px`,
                  transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <line
                  x1={CENTER + 104}
                  y1={CENTER}
                  x2={CENTER + RADIUS}
                  y2={CENTER}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx={CENTER + 104} cy={CENTER} r="2.8" fill="#5f9ee2" />
                <circle cx={CENTER + RADIUS} cy={CENTER} r="6.5" fill="#0f172a" />
              </g>

              {/* Year tick labels around perimeter */}
              {JOURNEY_MILESTONES.map((item, idx) => {
                const deg = nodeAngle(idx);
                const rad = (deg * Math.PI) / 180;
                const tx = CENTER + (RADIUS + 48) * Math.cos(rad);
                const ty = CENTER + (RADIUS + 48) * Math.sin(rad);
                const nx = CENTER + RADIUS * Math.cos(rad);
                const ny = CENTER + RADIUS * Math.sin(rad);
                const isActive = idx === activeIdx;
                return (
                  <g
                    key={item.id}
                    className="dial-node"
                    onClick={() => setActiveIdx(idx)}
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIdx(idx);
                      }
                    }}
                  >
                    <circle
                      cx={nx}
                      cy={ny}
                      r={isActive ? 9 : 4.5}
                      fill={isActive ? '#0f172a' : '#7ba6d4'}
                      stroke={isActive ? 'rgba(95,158,226,0.45)' : 'none'}
                      strokeWidth="6"
                    />
                    <text
                      x={tx}
                      y={ty}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className={`dial-year-label ${isActive ? 'is-active' : ''}`}
                    >
                      {item.dialLabel || item.year}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Huge serif year readout centered on dial */}
            <div className="dial-center-readout">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                >
                  <span className="dial-big-year">{current.displayYear}</span>
                  <span className="dial-counter">
                    {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right: Education & Experience details */}
        <div className="journey-details">
          <span className="eyebrow dark">• JOURNEY</span>
          <h2 className="editorial-heading dark">Education and experience</h2>

          <div className="journey-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="journey-meta-row">
                  <span className="journey-tag">{current.tag}</span>
                  <span className="journey-period">{current.period}</span>
                </div>
                <h3 className="journey-title">{current.title}</h3>
                <div className="journey-org">{current.org}</div>
                <p className="journey-summary">{current.summary}</p>
                <ul className="journey-list">
                  {current.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="journey-controls">
              <div className="journey-dots">
                {JOURNEY_MILESTONES.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-label={`View ${m.title}`}
                    className={`j-dot ${idx === activeIdx ? 'is-active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  />
                ))}
              </div>
              <div className="journey-arrows">
                <button
                  type="button"
                  className="circle-arrow-btn dark-outline"
                  onClick={() => step(-1)}
                  aria-label="Previous milestone"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="circle-arrow-btn dark-outline"
                  onClick={() => step(1)}
                  aria-label="Next milestone"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
