import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import ProjectGlyph from "./ProjectGlyph";

export default function ProjectDrawer({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="drawer-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
          >
            <button ref={closeRef} className="drawer-close" onClick={onClose} aria-label="Close project details">
              <FiX />
            </button>
            <div className="drawer-visual">
              <ProjectGlyph type={project.glyph} seed={project.id} />
            </div>
            <div className="drawer-meta">
              <span>{project.categories.join(" · ")}</span>
              <span>{project.year}</span>
            </div>
            <h3 id="drawer-title">{project.title}</h3>
            <p className="drawer-tagline">{project.tagline}</p>
            <div className="drawer-metric">
              <strong>{project.metric.value}</strong>
              <span>{project.metric.label}</span>
            </div>
            <p className="drawer-summary">{project.summary}</p>
            <h4>What I built</h4>
            <ul className="drawer-list">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <h4>Stack</h4>
            <div className="chips">
              {project.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            {(project.links.code || project.links.paper) && (
              <div className="drawer-links">
                {project.links.code && (
                  <a className="button button-primary" href={project.links.code} target="_blank" rel="noreferrer">
                    View code on GitHub <FiArrowUpRight />
                  </a>
                )}
                {project.links.paper && (
                  <a className={`button ${project.links.code ? "button-ghost" : "button-primary"}`} href={project.links.paper} target="_blank" rel="noreferrer">
                    Read the paper <FiArrowUpRight />
                  </a>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
