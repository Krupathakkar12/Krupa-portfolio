import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SKILLS_BUBBLES, SKILL_LEGEND } from '../data/portfolioData.js';

export function SkillsPhysics({ motionEnabled = true }) {
  const stageRef = useRef(null);
  const bubbleEls = useRef([]);
  const bodiesRef = useRef([]);
  const dragRef = useRef({ index: -1, offsetX: 0, offsetY: 0, lastX: 0, lastY: 0, vx: 0, vy: 0 });
  const rafRef = useRef(0);
  const [dropKey, setDropKey] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const getDims = () => ({
      w: Math.max(stage.clientWidth, 320),
      h: Math.max(stage.clientHeight, 360),
    });

    const initBodies = () => {
      const { w, h } = getDims();
      const scale = w < 640 ? 0.72 : w < 960 ? 0.88 : 1;
      const count = SKILLS_BUBBLES.length;
      const cols = Math.min(count, Math.max(5, Math.round(w / (112 * scale))));
      const padX = Math.max(48, w * 0.06);
      const usableW = Math.max(w - padX * 2, 220);
      const spacingX = usableW / cols;
      bodiesRef.current = SKILLS_BUBBLES.map((s, idx) => {
        const r = Math.round((s.size * scale) / 2);
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const itemsInRow = Math.min(cols, count - row * cols);
        const rowOffset = ((cols - itemsInRow) * spacingX) / 2;
        const x = padX + rowOffset + col * spacingX + spacingX / 2 + (row % 2 ? 8 : -8);
        const y = motionEnabled ? -70 - row * 94 - Math.random() * 45 : h - r - 24 - row * (r * 2 + 8);
        return {
          x: Math.min(Math.max(x, r + 12), w - r - 12),
          y,
          vx: (Math.random() - 0.5) * 0.9,
          vy: motionEnabled ? Math.random() * 1.1 : 0,
          r,
        };
      });
    };

    let lastW = getDims().w;
    initBodies();

    const applyTransforms = () => {
      const bodies = bodiesRef.current;
      for (let i = 0; i < bodies.length; i++) {
        const el = bubbleEls.current[i];
        const b = bodies[i];
        if (!el || !b) continue;
        el.style.width = `${b.r * 2}px`;
        el.style.height = `${b.r * 2}px`;
        el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
      }
    };

    let active = true;
    const gravity = 0.42;
    const bounce = 0.45;
    const friction = 0.985;

    const tick = () => {
      if (!active) return;
      const { w, h } = getDims();
      const bodies = bodiesRef.current;
      const dragIdx = dragRef.current.index;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (i === dragIdx) continue;
        b.vy += gravity;
        b.vx *= friction;
        b.x += b.vx;
        b.y += b.vy;

        if (b.x - b.r < 12) {
          b.x = 12 + b.r;
          b.vx = Math.abs(b.vx) * bounce;
        } else if (b.x + b.r > w - 12) {
          b.x = w - 12 - b.r;
          b.vx = -Math.abs(b.vx) * bounce;
        }

        if (b.y + b.r > h - 18) {
          b.y = h - 18 - b.r;
          b.vy = -b.vy * bounce;
          b.vx *= 0.94;
          if (Math.abs(b.vy) < 0.35) b.vy = 0;
        }
      }

      // Circle-circle collision resolution (2 passes for stable stacking)
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const distSq = dx * dx + dy * dy;
            const minDist = a.r + b.r + 3;
            if (distSq < minDist * minDist && distSq > 0.0001) {
              const dist = Math.sqrt(distSq);
              const overlap = (minDist - dist) * 0.52;
              const nx = dx / dist;
              const ny = dy / dist;

              if (i !== dragIdx) {
                a.x -= nx * overlap;
                a.y -= ny * overlap;
              }
              if (j !== dragIdx) {
                b.x += nx * overlap;
                b.y += ny * overlap;
              }

              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;
              if (velAlongNormal < 0) {
                const impulse = -(1 + 0.38) * velAlongNormal * 0.5;
                if (i !== dragIdx) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                }
                if (j !== dragIdx) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                }
              }
            }
          }
        }
      }

      applyTransforms();
      rafRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafRef.current);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(stage);

    const onResize = () => {
      const { w, h } = getDims();
      if (Math.abs(w - lastW) > 60 && lastW > 0) {
        const ratio = w / lastW;
        bodiesRef.current.forEach((b) => {
          b.x = Math.min(Math.max(b.x * ratio, b.r + 14), w - b.r - 14);
          b.y = Math.min(b.y, h - b.r - 18);
          b.vx = 0;
        });
        lastW = w;
      } else {
        bodiesRef.current.forEach((b) => {
          b.x = Math.min(Math.max(b.x, b.r + 14), w - b.r - 14);
          b.y = Math.min(b.y, h - b.r - 18);
        });
      }
      applyTransforms();
    };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    ro?.observe(stage);
    window.addEventListener('resize', onResize);

    return () => {
      active = false;
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [dropKey, motionEnabled]);

  const handlePointerDown = (e, idx) => {
    const stage = stageRef.current;
    const b = bodiesRef.current[idx];
    if (!stage || !b) return;
    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    dragRef.current = {
      index: idx,
      offsetX: b.x - px,
      offsetY: b.y - py,
      lastX: px,
      lastY: py,
      vx: 0,
      vy: 0,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    e.currentTarget.classList.add('is-dragging');
  };

  const handlePointerMove = (e, idx) => {
    if (dragRef.current.index !== idx) return;
    const stage = stageRef.current;
    const b = bodiesRef.current[idx];
    if (!stage || !b) return;
    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    dragRef.current.vx = (px - dragRef.current.lastX) * 0.65;
    dragRef.current.vy = (py - dragRef.current.lastY) * 0.65;
    dragRef.current.lastX = px;
    dragRef.current.lastY = py;
    b.x = Math.min(Math.max(px + dragRef.current.offsetX, b.r + 12), rect.width - b.r - 12);
    b.y = Math.min(Math.max(py + dragRef.current.offsetY, b.r + 8), rect.height - b.r - 18);
    b.vx = dragRef.current.vx;
    b.vy = dragRef.current.vy;
  };

  const handlePointerUp = (e, idx) => {
    if (dragRef.current.index !== idx) return;
    const b = bodiesRef.current[idx];
    if (b) {
      b.vx = Math.max(-18, Math.min(18, dragRef.current.vx));
      b.vy = Math.max(-18, Math.min(18, dragRef.current.vy));
    }
    dragRef.current.index = -1;
    e.currentTarget.classList.remove('is-dragging');
  };

  return (
    <section id="skills" className="skills-section">
      <div className="container skills-header">
        <div>
          <span className="eyebrow dark">• SKILLS</span>
          <h2 className="editorial-heading dark">
            The stack, <em>in your hands</em>
          </h2>
          <p className="skills-hint">Drag, toss, or drop the stack — powered by real 2D physics.</p>
        </div>
        <div className="skills-controls">
          <div className="skills-legend">
            {SKILL_LEGEND.map((item) => (
              <span key={item.key} className="legend-item">
                <i
                  style={{
                    background: item.color,
                    border: item.border ? '1px solid #94a3b8' : 'none',
                  }}
                />
                {item.label}
              </span>
            ))}
          </div>
          <button
            type="button"
            className="btn-reset-bubbles"
            onClick={() => setDropKey((k) => k + 1)}
          >
            <RotateCcw size={14} /> Drop again
          </button>
        </div>
      </div>

      <div ref={stageRef} className="skills-stage" aria-label="Interactive physics skills bubbles">
        {SKILLS_BUBBLES.map((skill, idx) => (
          <button
            key={`${dropKey}-${skill.label}`}
            ref={(el) => {
              bubbleEls.current[idx] = el;
            }}
            type="button"
            className={`skill-bubble tone-${skill.tone}`}
            onPointerDown={(e) => handlePointerDown(e, idx)}
            onPointerMove={(e) => handlePointerMove(e, idx)}
            onPointerUp={(e) => handlePointerUp(e, idx)}
            onPointerCancel={(e) => handlePointerUp(e, idx)}
          >
            <span>{skill.label}</span>
          </button>
        ))}
      </div>

      {/* Sweeping sky-blue wave curve transitioning into Journey Dial (video 00:17) */}
      <div className="skills-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
          <path
            d="M0,130 C320,20 720,-20 1120,75 C1280,115 1380,120 1440,105 L1440,160 L0,160 Z"
            fill="#8ec0ee"
          />
          <path
            d="M0,145 C360,60 760,30 1160,105 C1310,132 1390,138 1440,128 L1440,160 L0,160 Z"
            fill="#dceaf7"
          />
        </svg>
      </div>
    </section>
  );
}
