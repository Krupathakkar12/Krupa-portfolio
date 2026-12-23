import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, CheckCircle2 } from 'lucide-react';
import { ProjectVisual } from './ProjectMockups.jsx';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            className="modal-sheet"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-top">
              <div>
                <span className="eyebrow">
                  {project.index} · {project.badge}
                </span>
                <h3 id="modal-project-title" className="modal-title">
                  {project.title} — <em>{project.subtitle}</em>
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-visual">
              <ProjectVisual type={project.mockupType} image={project.image} alt={project.title} />
            </div>

            <div className="modal-columns">
              <div>
                <span className="modal-label">THE PROBLEM</span>
                <p>{project.problem}</p>
              </div>
              <div>
                <span className="modal-label">THE SOLUTION</span>
                <p>{project.solution}</p>
              </div>
            </div>

            <div className="modal-impact">
              <span className="modal-label">KEY HIGHLIGHTS &amp; OUTCOMES</span>
              <ul>
                {project.impact.map((line) => (
                  <li key={line}>
                    <CheckCircle2 size={15} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-tags">
              {project.tags.map((t) => (
                <span key={t} className="pill-tag">
                  {t}
                </span>
              ))}
            </div>

            <div className="modal-footer">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary-light"
                >
                  <Github size={16} /> View Source on GitHub <ArrowUpRight size={15} />
                </a>
              ) : (
                <span className="modal-private-note">
                  Included in submitted project portfolio archive ({project.year})
                </span>
              )}
              <button type="button" className="btn-ghost-dark" onClick={onClose}>
                Close Preview
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
